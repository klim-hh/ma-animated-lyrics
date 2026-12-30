"""The plugin behind the lyrics page: it serves the page and tells it what is playing."""

from __future__ import annotations

import asyncio
import json
import re
from contextlib import suppress
from typing import TYPE_CHECKING, Any, Final

from aiohttp import web
from music_assistant_models.auth import Scope
from music_assistant_models.enums import EventType, PlaybackState
from music_assistant_models.errors import MusicAssistantError
from music_assistant_models.media_items import Track

from music_assistant.controllers.webserver.helpers.auth_middleware import get_current_user
from music_assistant.models.plugin import PluginProvider

from .cast import CastManager
from .page import build_page

if TYPE_CHECKING:
    from collections.abc import Sequence

    from music_assistant_models.media_items import MediaItemImage
    from music_assistant_models.player_queue import PlayerQueue
    from music_assistant_models.queue_item import QueueItem

EVENTS: Final = (
    EventType.QUEUE_ADDED,
    EventType.QUEUE_UPDATED,
    EventType.QUEUE_TIME_UPDATED,
    EventType.PLAYER_ADDED,
    EventType.PLAYER_REMOVED,
)
# a sign of life at least this often, so that proxies keep the connection
KEEPALIVE: Final = 15
# the page counts the position on by itself; it only hears of a larger difference
MAX_DRIFT: Final = 0.25
COVER_SIZE: Final = 512
PREFS_KEY: Final = "prefs"
PREFS_LIFETIME: Final = 5 * 365 * 86400
MAX_OFFSET: Final = 30
MAX_PREFS_BYTES: Final = 1024
NAME: Final = re.compile(r"[a-z0-9-]{1,40}")


class AnimatedLyricsProvider(PluginProvider):
    """Shows the lyrics of the playing song, word by word, on a page of its own."""

    _page: bytes
    _cast: CastManager
    _tv_addresses: dict[str, str]
    _prefs_watchers: dict[str, set[asyncio.Event]]

    async def handle_async_init(self) -> None:
        """Build the self-contained lyrics page."""
        self._page = await asyncio.to_thread(build_page)
        self._cast = CastManager(self.mass)
        self._tv_addresses = {}
        self._prefs_watchers = {}

    async def unload(self, is_removed: bool = False) -> None:
        """Tear down active cast sessions."""
        await self._cast.unload()

    async def handle_page_request(self, request: web.Request, path: str) -> web.StreamResponse:
        """
        Serve the lyrics page and what it asks for.

        :param request: The request; the server already checked the user and the scope.
        :param path: The part of the address after the root of the page.
        """
        if path == "prefs":
            return await self._prefs(request)
        if path == "cast":
            return await self._handle_cast_info(request)
        if path == "cast/start" and request.method == "POST":
            return await self._handle_cast_start(request)
        if path == "cast/stop" and request.method == "POST":
            return await self._handle_cast_stop(request)
        if request.method != "GET":
            return web.Response(status=405)
        if path in ("", "index.html"):
            return web.Response(body=self._page, content_type="text/html", charset="utf-8")
        if path == "events":
            return await self._events(request)
        if path in ("song", "cover"):
            item = self._playing_item(request.query.get("queue"), request.query.get("item"))
            if item:
                return await (self._song(item) if path == "song" else self._cover(item))
        return web.Response(status=404)

    async def _handle_cast_info(self, request: web.Request) -> web.Response:
        """Return available Cast devices and current user TV URL."""
        user = get_current_user()
        user_id = user.user_id if user else "default"
        tv_path = self._tv_addresses.get(user_id)
        if not tv_path:
            tv_path = self.mass.webserver.provider_pages.create_address(
                user.user_id if user else "", self, Scope.QUEUES_READ
            )
            self._tv_addresses[user_id] = tv_path
        base = getattr(self.mass.webserver, "base_url", "")
        tv_url = f"{base}/{tv_path}?tv=1"
        return web.json_response({
            "devices": self._cast.list_devices(),
            "url": tv_url,
        })

    async def _handle_cast_start(self, request: web.Request) -> web.Response:
        """Start DashCast on the requested device."""
        try:
            body = await request.json()
            dev_id = str(body.get("device_id") or "")
            if not dev_id:
                return web.Response(status=400, text="device_id required")
            user = get_current_user()
            user_id = user.user_id if user else "default"
            tv_path = self._tv_addresses.get(user_id)
            if not tv_path:
                tv_path = self.mass.webserver.provider_pages.create_address(
                    user.user_id if user else "", self, Scope.QUEUES_READ
                )
                self._tv_addresses[user_id] = tv_path
            base = getattr(self.mass.webserver, "base_url", "")
            tv_url = f"{base}/{tv_path}?tv=1"
            await self._cast.start(dev_id, tv_url)
            return web.json_response({"ok": True, "device_id": dev_id, "url": tv_url})
        except Exception as err:
            return web.json_response({"error": str(err)}, status=500)

    async def _handle_cast_stop(self, request: web.Request) -> web.Response:
        """Stop DashCast on the requested device."""
        try:
            body = await request.json()
            dev_id = str(body.get("device_id") or "")
            if dev_id:
                await self._cast.stop(dev_id)
            return web.Response(status=204)
        except Exception as err:
            return web.json_response({"error": str(err)}, status=500)

    async def _events(self, request: web.Request) -> web.StreamResponse:
        """Stream what is playing, again at every change, until the page is closed."""
        response = web.StreamResponse(headers={"X-Accel-Buffering": "no"})
        response.content_type = "text/event-stream"
        await response.prepare(request)
        wanted = request.query.get("queue")
        changed = asyncio.Event()
        user = get_current_user()
        user_id = user.user_id if user else ""
        if user_id not in self._prefs_watchers:
            self._prefs_watchers[user_id] = set()
        self._prefs_watchers[user_id].add(changed)

        unsubscribe = self.mass.subscribe(lambda _event: changed.set(), EVENTS)
        shown: str | None = None
        sent: dict[str, Any] | None = None
        sent_at = 0.0
        try:
            while True:
                changed.clear()
                # asked as the user of the page, so it only holds the players they may use
                queues = self.mass.player_queues.all_queues()
                queue = _choose(queues, wanted, shown)
                shown = queue.queue_id if queue else None
                state = _state(queues, queue)
                # Attach latest user preferences for remote sync
                key = f"{PREFS_KEY}.{user_id}"
                current_prefs = await self.mass.cache.get(key, provider=self.instance_id)
                if isinstance(current_prefs, dict):
                    state["prefs"] = current_prefs
                now = self.mass.loop.time()
                if sent is None or _differs(sent, state, now - sent_at):
                    await response.write(f"data: {json.dumps(state)}\n\n".encode())
                    sent, sent_at = state, now
                try:
                    await asyncio.wait_for(changed.wait(), KEEPALIVE)
                except TimeoutError:
                    await response.write(b": still here\n\n")
                # one change often comes as several events
                await asyncio.sleep(0.05)
        except ConnectionError:
            return response
        finally:
            unsubscribe()
            self._prefs_watchers[user_id].discard(changed)

    def _playing_item(self, queue_id: str | None, item_id: str | None) -> QueueItem | None:
        """Return the playing item of a queue the user may see, None when it moved on."""
        for queue in self.mass.player_queues.all_queues():
            item = queue.current_item
            if queue.queue_id == queue_id and item and item.queue_item_id == item_id:
                return item
        return None

    async def _song(self, item: QueueItem) -> web.Response:
        """Return the lyrics of an item and the colors of its cover."""
        plain: str | None = None
        synced: str | None = None
        if isinstance(item.media_item, Track):
            try:
                plain, synced = await self.mass.metadata.get_track_lyrics(item.media_item)
            except MusicAssistantError as err:
                self.logger.warning("No lyrics for %s: %s", item.name, err)
        palette = None
        if image := _image(item):
            with suppress(MusicAssistantError):
                palette = await self.mass.metadata.get_image_palette(
                    self.mass.metadata.compute_image_id(image.provider, image.path)
                )
        return web.json_response(
            {"plain": plain, "synced": synced, "palette": palette.to_dict() if palette else None}
        )

    async def _cover(self, item: QueueItem) -> web.Response:
        """Return the cover of an item."""
        if (image := _image(item)) is None:
            return web.Response(status=404)
        try:
            data = await self.mass.metadata.get_thumbnail(
                image.path, image.provider, size=COVER_SIZE, image_format="jpeg"
            )
        except MusicAssistantError:
            return web.Response(status=404)
        assert isinstance(data, bytes)
        return web.Response(body=data, content_type="image/jpeg")

    async def _prefs(self, request: web.Request) -> web.Response:
        """Return or keep the settings the user chose on the page."""
        # the page runs sandboxed and can not keep them in the browser
        user = get_current_user()
        key = f"{PREFS_KEY}.{user.user_id if user else ''}"
        if request.method != "POST":
            prefs = await self.mass.cache.get(key, provider=self.instance_id)
            return web.json_response(prefs if isinstance(prefs, dict) else {})
        if (request.content_length or MAX_PREFS_BYTES + 1) > MAX_PREFS_BYTES:
            return web.Response(status=413)
        try:
            prefs = _clean_prefs(json.loads(await request.read()))
        except ValueError:
            return web.Response(status=400)
        await self.mass.cache.set(
            key,
            prefs,
            expiration=PREFS_LIFETIME,
            provider=self.instance_id,
            persistent=True,
        )
        for ev in list(self._prefs_watchers.get(user.user_id if user else "", ())):
            ev.set()
        return web.Response(status=204)


def _image(item: QueueItem) -> MediaItemImage | None:
    """Return the cover of an item."""
    return item.image or (item.media_item.image if item.media_item else None)


def _choose(
    queues: Sequence[PlayerQueue], wanted: str | None, shown: str | None
) -> PlayerQueue | None:
    """
    Return the queue to show the lyrics of.

    :param queues: The queues the user may see.
    :param wanted: The queue picked on the page, None for the one that is playing.
    :param shown: The queue shown so far, which stays while it plays.
    """
    if wanted:
        return next((queue for queue in queues if queue.queue_id == wanted), None)
    busy = [queue for queue in queues if queue.current_item]
    playing = [queue for queue in busy if queue.state == PlaybackState.PLAYING]
    # a paused song stays on the page until something else plays
    paused = [queue for queue in busy if queue.state == PlaybackState.PAUSED]
    return next(
        (queue for queue in playing or paused if queue.queue_id == shown),
        next(iter(playing or paused), None),
    )


def _state(queues: Sequence[PlayerQueue], queue: PlayerQueue | None) -> dict[str, Any]:
    """Return what the page shows: the players to pick from and the song of the chosen one."""
    state: dict[str, Any] = {
        "players": sorted(
            (
                {"id": other.queue_id, "name": other.display_name}
                for other in queues
                if other.available
            ),
            key=lambda player: player["name"].casefold(),
        ),
        "song": None,
    }
    if queue is None or (item := queue.current_item) is None:
        return state
    media = item.media_item
    state["song"] = {
        "queue": queue.queue_id,
        "item": item.queue_item_id,
        "title": media.name if media else item.name,
        "artist": ", ".join(artist.name for artist in getattr(media, "artists", None) or ()),
        "duration": item.duration or 0,
        "cover": _image(item) is not None,
    }
    state["playing"] = queue.state == PlaybackState.PLAYING and not queue.extra_attributes.get(
        "announcement_in_progress"
    )
    state["speed"] = queue.playback_speed
    state["position"] = round(queue.corrected_elapsed_time, 3)
    return state


def _differs(sent: dict[str, Any], state: dict[str, Any], passed: float) -> bool:
    """Return whether the page has to hear of a state, given what it was sent some time ago."""
    if {**sent, "position": 0} != {**state, "position": 0}:
        return True
    if state["song"] is None:
        return False
    expected = sent["position"] + (passed * sent["speed"] if sent["playing"] else 0)
    return bool(abs(state["position"] - expected) > MAX_DRIFT)


def _clean_prefs(data: Any) -> dict[str, Any]:
    """
    Return the settings of a page that are safe to keep.

    :param data: What the page sent.
    :raises ValueError: It is not a set of settings.
    """
    if not isinstance(data, dict):
        msg = "not a set of settings"
        raise ValueError(msg)  # noqa: TRY004 - one error for whatever is wrong with it
    prefs: dict[str, Any] = {}
    for key in ("style", "color", "font"):
        if isinstance(value := data.get(key), str) and NAME.fullmatch(value):
            prefs[key] = value
    offset = data.get("offset")
    if isinstance(offset, int | float) and abs(offset) <= MAX_OFFSET:
        prefs["offset"] = offset
    if isinstance(player := data.get("player"), str) and len(player) <= 255:
        prefs["player"] = player
    return prefs
