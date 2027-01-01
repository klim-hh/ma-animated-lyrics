# Animated Lyrics for Music Assistant

A plugin for [Music Assistant](https://www.music-assistant.io/) that shows the lyrics of the playing song full screen, animated word by word.

![Preview](docs/preview.jpg)

There is also a version for Spotify: [Animated Lyrics for Spicetify](spicetify/README.md).

- 60 effects in four groups, 16 of them in 3D (16-bit pixel art), plus Kinetic UI, a retro desktop and the Wave Director
- Cast to Chromecast / Google Cast devices and Smart TVs via QR code or second screen link
- Live remote control: style, color, font and timing changes on your device sync to the TV in real time
- Wave analysis that picks fitting effects and color profiles for each section of the song
- Colors taken from the album cover, or vivid, neon, orange, paper, wave, sunset, ocean and cyber
- Eight fonts, or another one for every line
- Works inside the Music Assistant 2.12 app view and in a tab of its own
- Follows whatever is playing, or always the player you pick
- The text can be shown earlier or later when it is out of step
- For desktop and phone, in English and German

## What you need

- Music Assistant 2.11 or newer (tested with 2.11.2 and 2.12 beta)
- A source of lyrics with timestamps, such as **LRCLIB** in the settings of Music Assistant

## Use

1. Add **Animated Lyrics** in the Marketplace of Music Assistant, under the community catalog.
2. Open **Animated Lyrics** in the main menu. On Music Assistant 2.12 it runs directly inside the app; on 2.11 (or via **Open in its own window**) it opens in a tab of its own.
3. Play a song.

| To | do this |
| --- | --- |
| change the effect | pick a group at the bottom, then an effect, or use the left and right arrow keys |
| cast to Chromecast or TV | press **Cast**, pick your Chromecast or scan the QR code |
| follow the song's energy wave | pick **Wave Director** at the bottom right |
| show the text earlier or later | press **+** or **−** |
| change the colors or the font | press **Colors** or **Font** |
| stay with one player | pick it in the list at the top |

Your choices are kept for your Music Assistant user.

## Good to know

- Lyrics from Music Assistant only come with a time for each line. The words are spread over the line by their syllables, so not every word lands exactly.
- When opened in a tab of its own, Music Assistant gives the page an address that expires. When it says so, open the page from the menu again.
- The plugin only talks to your Music Assistant. It looks up lyrics through the sources you set up there, only for the song that is playing and only while the page is open.

## Development

`animated_lyrics/provider.py` serves the page and streams what is playing via server-sent events. `animated_lyrics/page.py` builds a single self-contained HTML document with inline CSS, base64-encoded WOFF2 fonts and packed JavaScript so it works inside Music Assistant 2.12's sandboxed app view as well as in its own browser tab.

The page itself is in `animated_lyrics/www`: `app.js` keeps time, `choreo.js` runs the Wave Director, the `styles` files hold the animations and `main.js` connects it to Music Assistant using streaming `fetch` (instead of `EventSource`).

After a change there, pack the version for Spicetify again: `python3 spicetify/build.py`. It puts the same files and `spicetify/spotify.js` into one.

Run the tests in the image of the server:

```sh
docker run --rm -v "$PWD:/work" -w /work --entrypoint sh ghcr.io/music-assistant/server:2.11.2 -c \
  "/app/venv/bin/uv pip install -q --python /app/venv/bin/python pytest pytest-aiohttp pytest-timeout && /app/venv/bin/python -m pytest"
```

## Credits

The idea comes from [VoxelVerse](https://voxelwall.app/verse). The code was written from scratch, with the help of Claude Code and Antigravity, and holds no files from there. This project is not affiliated with VoxelWall or Music Assistant.

The fonts Outfit, Archivo, Bodoni Moda and Space Grotesk are under the SIL Open Font License, see `animated_lyrics/www/fonts/licenses`. The icons are [Material Design Icons](https://pictogrammers.com/library/mdi/) under the Apache License 2.0.
