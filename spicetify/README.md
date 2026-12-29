# Animated Lyrics for Spotify

An extension for [Spicetify](https://spicetify.app/) that shows the lyrics of the playing song full screen, animated word by word.

![Preview](https://raw.githubusercontent.com/klim-hh/ma-animated-lyrics/main/docs/spicetify.jpg)

- 44 effects in four groups, 12 of them in 3D, and a mix that changes every few lines
- Colors taken from the cover, or vivid, neon, orange and paper
- Eight fonts, or another one for every line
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

- The lyrics come from [LRCLIB](https://lrclib.net/). While the page is open, the title, artist, album and length of the playing song are sent there. Nothing else leaves Spotify.
- LRCLIB times whole lines. The words are spread over the line by their syllables, so not every word lands exactly.
- This project is not affiliated with Spotify, Spicetify or LRCLIB.
