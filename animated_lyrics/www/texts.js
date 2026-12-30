// Everything the page says, in English and German.
const TEXTS = {
  en: {
    title: "Animated Lyrics", colors: "Colors", cover: "Cover", vivid: "Vivid", neon: "Neon", orange: "Orange", paper: "Paper", wave: "Wave", sunset: "Sunset", ocean: "Ocean", cyber: "Cyber", change: "Change colors",
    font: "Font", mixed: "Mixed", changeFont: "Change the font", all: "Mix everything", waveMode: "Wave Director", groups: "Groups of effects", styles: "Effects of the group",
    timing: "Show the text earlier or later", later: "Text later", earlier: "Text earlier", full: "Full screen", fullWindow: "Open in its own window for full screen", close: "Close",
    player: "Player", playing: "What is playing", loading: "Loading lyrics …", none: "There are no lyrics for this song.",
    idle: "Nothing is playing. Start a song and its lyrics appear here.",
    expired: "This page has expired. Open it again from Music Assistant.", point: ".",
  },
  de: {
    title: "Animierte Lyrics", colors: "Farben", cover: "Cover", vivid: "Bunt", neon: "Neon", orange: "Orange", paper: "Papier", wave: "Welle", sunset: "Abendrot", ocean: "Ozean", cyber: "Cyber", change: "Farben wechseln",
    font: "Schrift", mixed: "Gemischt", changeFont: "Schriftart wechseln", all: "Alles gemischt", waveMode: "Wellen-Regie", groups: "Effektgruppen", styles: "Effekte der Gruppe",
    timing: "Text früher oder später zeigen", later: "Text später", earlier: "Text früher", full: "Vollbild", fullWindow: "Für Vollbild im eigenen Fenster öffnen", close: "Schließen",
    player: "Player", playing: "Was gerade läuft", loading: "Lyrics werden geladen …", none: "Für diesen Song gibt es keine Lyrics.",
    idle: "Gerade läuft nichts. Starte einen Song, dann erscheinen hier die Lyrics.",
    expired: "Diese Seite ist abgelaufen. Öffne sie in Music Assistant noch einmal.", point: ",",
  },
};
export const LANG = navigator.language.startsWith("de") ? "de" : "en";
export const T = TEXTS[LANG];
