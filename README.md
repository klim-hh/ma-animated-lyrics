# Animated Lyrics for Music Assistant

A plugin for [Music Assistant](https://www.music-assistant.io/) that shows the lyrics of the playing song full screen, animated word by word.

![Preview](docs/preview.jpg)

There is also a version for Spotify: [Animated Lyrics for Spicetify](spicetify/README.md).

- 44 effects in four groups, 12 of them in 3D, and a mix that changes every few lines
- Colors taken from the album cover, or vivid, neon, orange and paper
- Eight fonts, or another one for every line
- Follows whatever is playing, or always the player you pick
- The text can be shown earlier or later when it is out of step
- For desktop and phone, in English and German

## What you need

- Music Assistant 2.11 or newer (tested with 2.11.3)
- A source of lyrics with timestamps, such as **LRCLIB** in the settings of Music Assistant

## Use

1. Add **Animated Lyrics** in the Marketplace of Music Assistant, under the community catalog.
2. Open **Animated Lyrics** in the main menu. It opens in a tab of its own.
3. Play a song.

| To | do this |
| --- | --- |
| change the effect | pick a group at the bottom, then an effect, or use the left and right arrow keys |
| show the text earlier or later | press **+** or **−** |
| change the colors or the font | press **Colors** or **Font** |
| stay with one player | pick it in the list at the top |

Your choices are kept for your Music Assistant user.

## Good to know

- Lyrics only come with a time for each line. The words are spread over the line by their syllables, so not every word lands exactly.
- Music Assistant gives the page an address that expires. When it says so, open the page from the menu again.
- The plugin only talks to your Music Assistant. It looks up lyrics through the sources you set up there, only for the song that is playing and only while the page is open.

## Development

`animated_lyrics/provider.py` serves the page and tells it what is playing. The page itself is in `animated_lyrics/www`: `app.js` keeps time, the `styles` files hold the animations and `main.js` connects it to Music Assistant.

After a change there, pack the version for Spicetify again: `python3 spicetify/build.py`. It puts the same files and `spicetify/spotify.js` into one.

Run the tests in the image of the server:

```sh
docker run --rm -v "$PWD:/work" -w /work --entrypoint sh ghcr.io/music-assistant/server:2.11.2 -c \
  "/app/venv/bin/uv pip install -q --python /app/venv/bin/python pytest pytest-aiohttp pytest-timeout && /app/venv/bin/python -m pytest"
```

## Credits

The idea comes from [VoxelVerse](https://voxelwall.app/verse). The code was written from scratch, with the help of Claude Code, and holds no files from there. This project is not affiliated with VoxelWall or Music Assistant.

The fonts Outfit, Archivo, Bodoni Moda and Space Grotesk are under the SIL Open Font License, see `animated_lyrics/www/fonts/licenses`. The icons are [Material Design Icons](https://pictogrammers.com/library/mdi/) under the Apache License 2.0.
