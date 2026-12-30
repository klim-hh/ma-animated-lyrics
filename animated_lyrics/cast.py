"""Chromecast DashCast integration for Animated Lyrics."""

from __future__ import annotations

import asyncio
from contextlib import suppress
import logging
from typing import TYPE_CHECKING, Any
from uuid import UUID

if TYPE_CHECKING:
    from music_assistant.mass import MusicAssistant

_LOGGER = logging.getLogger(__name__)


class CastManager:
    """Manages Chromecast discovery and DashCast launching."""

    def __init__(self, mass: MusicAssistant) -> None:
        self.mass = mass
        self._active_casts: dict[str, Any] = {}
        self._lock = asyncio.Lock()

    def list_devices(self) -> list[dict[str, Any]]:
        """Return discovered video-capable Cast devices."""
        cc_prov = self.mass.get_provider("chromecast")
        if not cc_prov or not hasattr(cc_prov, "browser") or not cc_prov.browser:
            return []
        devices = []
        for dev_uuid, info in cc_prov.browser.devices.items():
            if getattr(info, "cast_type", None) in ("audio", "group"):
                continue
            name = info.friendly_name or str(dev_uuid)
            dev_id = str(dev_uuid)
            devices.append(
                {
                    "id": dev_id,
                    "name": name,
                    "model": info.model_name or "Chromecast",
                    "manufacturer": info.manufacturer or "Google Inc.",
                    "active": dev_id in self._active_casts,
                }
            )
        return sorted(devices, key=lambda d: d["name"].casefold())

    async def start(self, device_id: str, url: str) -> None:
        """Launch DashCast on device."""
        cc_prov = self.mass.get_provider("chromecast")
        if not cc_prov or not hasattr(cc_prov, "browser") or not cc_prov.browser:
            raise ValueError("Chromecast provider not available")

        try:
            uuid_obj = UUID(device_id)
        except ValueError as err:
            raise ValueError(f"Invalid device UUID: {device_id}") from err

        if uuid_obj not in cc_prov.browser.devices:
            raise ValueError(f"Cast device not found: {device_id}")

        info = cc_prov.browser.devices[uuid_obj]

        def _connect_and_load():
            import pychromecast
            from pychromecast.controllers.dashcast import DashCastController

            cc = pychromecast.get_chromecast_from_cast_info(
                info, self.mass.discovery.aiozc.zeroconf
            )
            cc.wait(timeout=10)
            dc = DashCastController()
            cc.register_handler(dc)
            dc.load_url(url, force=True)
            return cc

        async with self._lock:
            if device_id in self._active_casts:
                await self.stop(device_id)

            cc = await self.mass.loop.run_in_executor(None, _connect_and_load)
            self._active_casts[device_id] = cc

    async def stop(self, device_id: str) -> None:
        """Stop DashCast on device."""
        async with self._lock:
            cc = self._active_casts.pop(device_id, None)
            if cc is not None:
                def _quit():
                    with suppress(Exception):
                        cc.quit_app()
                        cc.disconnect(2)
                await self.mass.loop.run_in_executor(None, _quit)

    async def unload(self) -> None:
        """Disconnect all active casts."""
        async with self._lock:
            for dev_id in list(self._active_casts):
                await self.stop(dev_id)
