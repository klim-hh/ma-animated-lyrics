# Animated Lyrics for Music Assistant

**Word-synchronized, full-screen lyrics for Music Assistant — with 60 visual effects, live casting, and a synchronized second-screen controller.**

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Music Assistant](https://img.shields.io/badge/Music%20Assistant-2.11%2B-2d7d46.svg)](https://www.music-assistant.io/)

<p align="center">
  <img src="docs/preview.jpg" alt="Animated Lyrics preview" width="900">
</p>

## Features

- **60 visual effects** across four effect groups
- **16 pixel-art effects** in 3D, plus Kinetic UI, a retro desktop, and the Wave Director
- **Cast to TVs and Chromecast devices** with QR-code setup or a second-screen link
- **Live remote control** for style, colors, font, and timing across connected screens
- **Wave Director** that analyzes the song and matches effects and colors to each section
- **Album-aware colors** or vivid presets: neon, orange, paper, wave, sunset, ocean, and cyber
- **Eight built-in fonts** and the option to use a different font for each line
- **Desktop and mobile support**, in English and German
- **Embedded and standalone modes** in Music Assistant 2.12; a standalone tab in Music Assistant 2.11
- **Player selection** to follow the active queue or stay with a chosen player
- **Timing controls** to move lyrics earlier or later in real time

## Requirements

- Music Assistant **2.11 or newer**
- A timestamped lyrics source, such as **LRCLIB**, enabled in Music Assistant

> Line-timed lyrics are distributed across words by syllable. Exact word-level timing depends on the source's data quality.

## Install

1. Open the **Marketplace** in Music Assistant.
2. Enable the community catalog if needed.
3. Search for **Animated Lyrics** and add the plugin.
4. Restart or reload Music Assistant if prompted.

## Open the visualizer

Open **Animated Lyrics** from the Music Assistant main menu, then play a song.

- **Music Assistant 2.12:** the plugin can run directly in the app view.
- **Music Assistant 2.11:** open the plugin in its own browser tab.
- You can also choose **Open in its own window** for a standalone view.

Standalone plugin addresses expire. If Music Assistant reports that the page has expired, open Animated Lyrics again from the main menu.

## Controls

| Action | Control |
| --- | --- |
| Change effect | Choose a group at the bottom, then select an effect |
| Next or previous effect | <kbd>←</kbd> / <kbd>→</kbd> |
| Open on Chromecast or a TV | Select **Cast**, then choose a device or scan the QR code |
| Follow song energy | Select **Wave Director** |
| Shift lyrics earlier or later | Use <kbd>+</kbd> / <kbd>−</kbd> or the timing controls |
| Change colors | Select **Colors** |
| Change font | Select **Font** |
| Stay with one player | Choose a player in the top player list |

Your style and player choices are saved for your Music Assistant user.

## Spotify / Spicetify

The same visualizer is also available as a Spicetify extension.

- [Installation and usage](spicetify/README.md)
- [Spicetify Marketplace documentation](https://spicetify.app/docs/advanced-usage/extensions/)

## Privacy

Animated Lyrics communicates with your Music Assistant instance and uses the lyrics sources configured there. It looks up lyrics for the song currently playing and only while the visualizer is open.

## Development

The plugin server and web page are written in Python and JavaScript.

- `animated_lyrics/provider.py` — serves the visualizer and streams Music Assistant playback data with server-sent events
- `animated_lyrics/page.py` — builds the self-contained HTML document
- `animated_lyrics/www/app.js` — playback timing and client behavior
- `animated_lyrics/www/choreo.js` — Wave Director choreography
- `animated_lyrics/www/styles/` — visual effect definitions
- `spicetify/build.py` — packages the web assets for the Spicetify extension

After editing the page assets, rebuild the Spicetify bundle:

```sh
python3 spicetify/build.py
```

Run the test suite inside the Music Assistant server image:

```sh
docker run --rm -v "$PWD:/work" -w /work --entrypoint sh ghcr.io/music-assistant/server:2.11.2 -c \
  "/app/venv/bin/uv pip install -q --python /app/venv/bin/python pytest pytest-aiohttp pytest-timeout && /app/venv/bin/python -m pytest"
```

## Contributing

Bug reports and feature requests are welcome through [GitHub Issues](https://github.com/klim-hh/ma-animated-lyrics/issues). Please include your Music Assistant version, browser or platform, and the song or lyric source involved when reporting a timing or lyrics issue.

## License

This project is licensed under the [Apache License 2.0](LICENSE).

## Credits

The concept was inspired by [VoxelVerse](https://voxelwall.app/verse). The implementation is original and contains no source files from VoxelVerse.

The fonts **Outfit**, **Archivo**, **Bodoni Moda**, and **Space Grotesk** are licensed under the SIL Open Font License. Font licenses are included in `animated_lyrics/www/fonts/licenses`. Icons use [Material Design Icons](https://pictogrammers.com/library/mdi/) under Apache License 2.0.

This project is not affiliated with VoxelWall, Music Assistant, Spotify, or Spicetify.
