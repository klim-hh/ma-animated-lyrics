# Animated Lyrics for Spotify

An extension for [Spicetify](https://spicetify.app/) that shows the lyrics of the playing song full screen, animated word by word.

![Preview](https://raw.githubusercontent.com/klim-hh/ma-animated-lyrics/main/docs/spicetify.jpg)

- 60 effects in four groups, 16 of them in 3D (16-bit pixel art), plus Kinetic UI, a retro desktop and the Wave Director
- Colors taken from the cover, or vivid, neon, orange, paper, wave, sunset, ocean and cyber
- Eight fonts, or another one for every line
- Multi-source lyrics with word-level timestamps and automatic offset alignment
- In English and German

## Install

From the Spicetify Marketplace: search for **Animated Lyrics** under Extensions.

By hand: put [`animated-lyrics.js`](animated-lyrics.js) into the `Extensions` folder of Spicetify (`%appdata%\spicetify\Extensions` on Windows, `~/.config/spicetify/Extensions` elsewhere), then run:

```sh
spicetify config extensions animated-lyrics.js
spicetify apply
```

## Use

Press the text button in the playbar. Left and right arrow keys change the effect, **+** and **−** shift the text in time, Esc closes the page.

## Good to know

- Lyrics are fetched from [LRCLIB](https://lrclib.net/) and fallback sources (`lyricsplus.binimum.org`, `www.karalyr.com`, `api.lyrics.ovh`). Word-timed lyrics are automatically aligned against line-timed references to stay in sync.
- While the page is open, the title, artist, album and length of the playing song are sent to those lyrics services. Nothing else leaves Spotify.
- This project is not affiliated with Spotify, Spicetify or LRCLIB.
