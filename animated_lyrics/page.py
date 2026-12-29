"""Build the self-contained HTML page with inline styles, fonts, and packed scripts."""

from __future__ import annotations

import base64
import re
from pathlib import Path
from typing import Final

WWW: Final = Path(__file__).parent / "www"
IMPORT: Final = re.compile(r'^import \{ ([^}]+) \} from "([^"]+)";\n', re.MULTILINE)
EXPORT: Final = re.compile(
    r"^export (?=(?:const|let|class|(?:async )?function) (\w+))", re.MULTILINE
)
FONT_URL: Final = re.compile(r"""url\((['"]?)(\./fonts/[^)'"]+)\1\)""")
STYLE_LINK: Final = re.compile(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*>')
MODULE_SCRIPT: Final = re.compile(r'<script\s+type="module"\s+src="([^"]+)"\s*></script>')
CLOSING_STYLE: Final = re.compile(r"</(style)", re.IGNORECASE)
CLOSING_SCRIPT: Final = re.compile(r"</(script)", re.IGNORECASE)
SCRIPT_SRC: Final = re.compile(r"<script\b[^>]*\bsrc=", re.IGNORECASE)


def _name(path: str) -> str:
    return "$" + re.sub(r"\W", "_", Path(path).stem)


def _inline_css(path: Path) -> str:
    """Read a stylesheet and inline any relative font files as base64 data URIs."""
    css = path.read_text(encoding="utf-8")

    def replace_font(match: re.Match[str]) -> str:
        rel = match[2]
        font_bytes = (path.parent / rel).read_bytes()
        encoded = base64.b64encode(font_bytes).decode("ascii")
        return f'url("data:font/woff2;base64,{encoded}")'

    css = FONT_URL.sub(replace_font, css)
    return CLOSING_STYLE.sub(r"<\\/\1", css)


def _pack_js(path: Path, done: dict[Path, str]) -> None:
    """Add a JS module to `done` after its dependencies, wrapping each in a closure."""
    resolved = path.resolve()
    if resolved in done:
        return
    code = resolved.read_text(encoding="utf-8")
    for _, other in IMPORT.findall(code):
        _pack_js(resolved.parent / other, done)
    code = IMPORT.sub(
        lambda m: f"const {{ {m[1].replace(' as ', ': ')} }} = {_name(m[2])};\n",
        code,
    )
    names = EXPORT.findall(code)
    code = EXPORT.sub("", code)
    left = re.search(r"^(?:import|export)\b.*", code, re.MULTILINE)
    if left:
        msg = f"{resolved.name}: cannot pack {left[0]!r}"
        raise ValueError(msg)
    if names:
        mod = _name(resolved.name)
        wrapped = f"const {mod} = (() => {{\n{code}\nreturn {{ {', '.join(names)} }};\n}})();\n"
    else:
        wrapped = f"(async () => {{\n{code}\n}})();\n"
    done[resolved] = f"/* {resolved.name} */\n{wrapped}"


def _pack_entry(entry: Path) -> str:
    """Pack an ES module entry point and all its local imports into one classic script."""
    done: dict[Path, str] = {}
    _pack_js(entry, done)
    bundle = '(() => {\n"use strict";\n' + "".join(done.values()) + "})();\n"
    return CLOSING_SCRIPT.sub(r"<\\/\1", bundle)


def build_page() -> bytes:
    """Return the complete lyrics page as UTF-8 HTML with everything inlined."""
    html = (WWW / "index.html").read_text(encoding="utf-8")
    html = STYLE_LINK.sub(lambda m: f"<style>\n{_inline_css(WWW / m[1])}\n</style>", html)
    html = MODULE_SCRIPT.sub(lambda m: f"<script>\n{_pack_entry(WWW / m[1])}\n</script>", html)
    if 'rel="stylesheet"' in html:
        msg = "External stylesheet link remained in inlined HTML"
        raise ValueError(msg)
    if SCRIPT_SRC.search(html):
        msg = "External script src remained in inlined HTML"
        raise ValueError(msg)
    if "./fonts/" in html:
        msg = "Relative font URL remained in inlined HTML"
        raise ValueError(msg)
    return html.encode("utf-8")
