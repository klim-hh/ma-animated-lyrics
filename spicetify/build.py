"""
Pack the extension for Spicetify into one file.

Spicetify loads a single script, so this puts the shared files of the page, its styles and its
fonts into animated-lyrics.js. Needs nothing but Python: `python3 spicetify/build.py`.
With --check it only tells whether the packed file is up to date.
"""

import base64
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).parent
WWW = HERE.parent / "animated_lyrics" / "www"
TARGET = HERE / "animated-lyrics.js"
IMPORT = re.compile(r'^import \{ ([^}]+) \} from "([^"]+)";\n', re.MULTILINE)
EXPORT = re.compile(r"^export (?=(?:const|let|class|(?:async )?function) (\w+))", re.MULTILINE)


def assets() -> str:
    """Return the styles and the fonts as a script."""
    fonts = []
    for rule in re.findall(r"@font-face \{([^}]*)\}", (WWW / "page.css").read_text()):
        part = dict(re.findall(r"([\w-]+):\s*([^;]+);", rule))
        path = re.search(r"url\('([^']+)'\)", part["src"])
        assert path
        font = {"family": part["font-family"].strip('"'), "display": "swap"}
        for name, key in (
            ("font-weight", "weight"),
            ("font-stretch", "stretch"),
            ("unicode-range", "unicodeRange"),
        ):
            if name in part:
                font[key] = part[name].strip()
        font["data"] = base64.b64encode((WWW / path[1]).read_bytes()).decode()
        fonts.append(font)
    css = (WWW / "style.css").read_text()
    return f"export const CSS = {json.dumps(css)};\nexport const FONTS = {json.dumps(fonts)};\n"


def pack(path: Path, done: dict[str, str]) -> None:
    """Add a file to `done`, after the files it needs; each becomes a function of its own."""
    if path.name in done:
        return
    code = assets() if path.name == "assets.js" else path.read_text()
    for _, other in IMPORT.findall(code):
        pack((path.parent / other).resolve(), done)
    code = IMPORT.sub(
        lambda m: f"const {{ {m[1].replace(' as ', ': ')} }} = {_name(m[2])};\n", code
    )
    names = EXPORT.findall(code)
    code = EXPORT.sub("", code)
    left = re.search(r"^(?:import|export)\b.*", code, re.MULTILINE)
    assert not left, f"{path.name}: can not pack {left}"
    if names:
        code = f"const {_name(path.name)} = (() => {{\n{code}\nreturn {{ {', '.join(names)} }};\n}})();\n"
    else:
        code = f"(async () => {{\n{code}}})();\n"
    done[path.name] = f"/* {path.name} */\n{code}"


def _name(path: str) -> str:
    return "$" + re.sub(r"\W", "_", Path(path).stem)


def main() -> int:
    """Write the packed file, or compare it."""
    done: dict[str, str] = {}
    pack((HERE / "spotify.js").resolve(), done)
    head = "// Animated Lyrics for Spicetify. Packed by build.py, change the files in the repository instead.\n"
    code = f"{head}(() => {{\n{''.join(done.values())}}})();\n"
    if "--check" in sys.argv:
        same = TARGET.exists() and TARGET.read_text() == code
        print("up to date" if same else "out of date, run python3 spicetify/build.py")
        return 0 if same else 1
    TARGET.write_text(code)
    print(f"{TARGET.name}: {len(code) // 1024} KB from {', '.join(done)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
