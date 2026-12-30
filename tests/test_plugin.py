"""Tests of the plugin, loaded by a real Music Assistant server."""

import asyncio
import json
import re
import subprocess
import sys
import time
from pathlib import Path

import aiohttp
import pytest
from music_assistant_models.auth import Scope, UserRole
from music_assistant_models.enums import EventType, PlaybackState, ProviderTier
from music_assistant_models.media_items import ProviderMapping, Track
from music_assistant_models.player_queue import PlayerQueue
from music_assistant_models.queue_item import QueueItem

DOMAIN = "animated_lyrics"
ROOT = Path(__file__).parents[1]
FOLDER = ROOT / DOMAIN
LRC = "[00:01.00]Hello night\n[00:05.00]Goodbye day"


def _queue(queue_id="kitchen", state=PlaybackState.PLAYING, item_id="item1", position=3.0):
    track = Track(
        item_id="1",
        provider="test",
        name="Song",
        provider_mappings={
            ProviderMapping(item_id="1", provider_domain="test", provider_instance="test")
        },
    )
    track.metadata.lrc_lyrics = LRC
    item = QueueItem(
        queue_id=queue_id, queue_item_id=item_id, name="Song", duration=60, media_item=track
    )
    return PlayerQueue(
        queue_id=queue_id,
        active=True,
        display_name=queue_id.title(),
        available=True,
        items=1,
        state=state,
        current_item=item,
        elapsed_time=position,
        elapsed_time_last_updated=time.time(),
    )


@pytest.fixture
async def page(mass):
    """Give the plugin, the queues it sees and the address of its page."""
    step = await mass.config.setup_provider(DOMAIN)
    provider = mass.get_provider(step.result["instance_id"])
    queues = [_queue()]
    mass.player_queues.all_queues = lambda: tuple(queues)
    user = await mass.webserver.auth.create_user("tester", role=UserRole.USER)
    path = mass.webserver.provider_pages.create_address(user.user_id, provider, Scope.QUEUES_READ)
    port = mass.webserver.publish_port
    async with aiohttp.ClientSession(f"http://127.0.0.1:{port}/{path}") as session:
        yield mass, queues, session


async def _next(response):
    async with asyncio.timeout(5):
        async for line in response.content:
            if line.startswith(b"data: "):
                return json.loads(line[6:])
    return None


async def test_files(page):
    """The page is served self-contained with inline CSS, fonts, and JS."""
    mass, _, session = page
    assert mass.get_provider_manifest(DOMAIN).tier == ProviderTier.COMMUNITY
    html = ""
    for path in ("", "index.html"):
        async with session.get(path) as response:
            assert response.status == 200, path
            assert response.content_type == "text/html"
            assert response.headers["Access-Control-Allow-Origin"] == "*"
            html = await response.text()
    assert html.count("data:font/woff2;base64,") == 5
    assert 'rel="stylesheet"' not in html
    assert not re.search(r"<script\b[^>]*\bsrc=", html, re.I)
    assert "./fonts/" not in html
    assert html.lower().count("</script>") == 1
    assert "EventSource" not in html
    for path in (
        "nothing",
        "..%2Fmanifest.json",
        "provider.py",
        "page.py",
        "main.js",
        "style.css",
        "fonts/licenses/outfit-OFL.txt",
    ):
        async with session.get(path) as response:
            assert response.status == 404, path


async def test_events_and_song(page):
    """The page hears of the song, of a seek and of the end, and gets the lyrics."""
    mass, queues, session = page
    async with session.get("events") as response:
        assert response.content_type == "text/event-stream"
        assert response.headers["Cache-Control"] == "no-store"
        state = await _next(response)
        assert state["players"] == [{"id": "kitchen", "name": "Kitchen"}]
        assert (state["song"]["title"], state["playing"]) == ("Song", True)
        assert state["position"] == pytest.approx(3, abs=1)

        async with session.get("song?queue=kitchen&item=item1") as song:
            assert (await song.json())["synced"].splitlines()[0].endswith("Hello night")

        # the position moving on by itself is no news, a seek is
        mass.signal_event(EventType.QUEUE_TIME_UPDATED, "kitchen", 3)
        await asyncio.sleep(0.2)
        queues[0] = _queue(position=40)
        mass.signal_event(EventType.QUEUE_TIME_UPDATED, "kitchen", 40)
        assert (await _next(response))["position"] == pytest.approx(40, abs=1)

        queues.clear()
        mass.signal_event(EventType.QUEUE_UPDATED, "kitchen")
        assert (await _next(response))["song"] is None


async def test_picks_the_playing_player(page):
    """Without a picked player the page follows what plays, and stays with it."""
    mass, queues, session = page
    queues[:] = [_queue("attic", PlaybackState.PAUSED), _queue("kitchen")]
    async with session.get("events") as response:
        assert (await _next(response))["song"]["queue"] == "kitchen"
        queues[:] = [_queue("attic"), _queue("kitchen", position=20)]
        mass.signal_event(EventType.QUEUE_UPDATED, "attic")
        assert (await _next(response))["song"]["queue"] == "kitchen"
    async with session.get("events?queue=attic") as response:
        assert (await _next(response))["song"]["queue"] == "attic"
    async with session.get("events?queue=secret") as response:
        assert (await _next(response))["song"] is None


async def test_only_the_playing_song(page):
    """Lyrics are only looked up for the song that plays on a player the user may use."""
    _, _, session = page
    for query in ("queue=kitchen&item=other", "queue=secret&item=item1", "item=item1", ""):
        for path in ("song", "cover"):
            async with session.get(f"{path}?{query}") as response:
                assert response.status == 404


async def test_prefs(page):
    """Settings are kept; anything else a page sends is dropped."""
    _, _, session = page
    good = {"style": "auto-3d", "color": "paper", "font": "retro", "offset": -0.3, "player": "kitchen"}
    async with session.post("prefs", json={**good, "more": 1}) as response:
        assert response.status == 204
    async with session.get("prefs") as response:
        assert await response.json() == good
    for body, status in (("[]", 400), ("{", 400), ("x" * 5000, 413)):
        async with session.post("prefs", data=body) as response:
            assert response.status == status
    async with session.post("prefs", json={"style": "wave", "color": "sunset"}) as response:
        assert response.status == 204
    async with session.get("prefs") as response:
        assert await response.json() == {"style": "wave", "color": "sunset"}
    async with session.post("prefs", json={"style": "<b>", "offset": 1e9, "player": 5}) as response:
        assert response.status == 204
    async with session.get("prefs") as response:
        assert await response.json() == {}


def test_manifest():
    """The parts of the manifest the catalog checks."""
    manifest = json.loads((FOLDER / "manifest.json").read_text())
    assert manifest["domain"] == DOMAIN
    styles = "".join(path.read_text() for path in (FOLDER / "www").glob("styles*.js"))
    count = len(re.findall(r'\{ id: "', styles))
    assert f"{count} styles" in manifest["description"]
    assert (FOLDER / "icon.svg").stat().st_size <= 5 * 1024


def test_spicetify():
    """The extension for Spicetify was packed from the present files and is complete."""
    build = [sys.executable, ROOT / "spicetify" / "build.py", "--check"]
    assert subprocess.run(build, check=False).returncode == 0  # noqa: S603
    manifest = json.loads((ROOT / "manifest.json").read_text())
    for key in ("main", "preview", "readme"):
        assert (ROOT / manifest[key]).is_file()
