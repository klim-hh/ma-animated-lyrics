# Animierte Lyrics für Music Assistant

Zeigt die Lyrics des laufenden Songs im Vollbild, Wort für Wort animiert, direkt in der Oberfläche von [Music Assistant](https://www.music-assistant.io/).

![Vorschau](docs/preview.jpg)

- 31 Animationsstile, dazu **Auto** (wechselt alle paar Zeilen)
- Farben vom Albumcover, Orange auf Schwarz oder hell
- Zeitversatz einstellbar, falls der Text zu früh oder zu spät kommt
- Läuft auf Desktop und Handy

## Voraussetzungen

- Music Assistant 2.11 (getestet mit 2.11.2) als Container oder Home-Assistant-Add-on
- Eine Quelle für Lyrics mit Zeitangaben, zum Beispiel der Anbieter **LRCLIB** in Music Assistant

## Installation

Auf dem Rechner, auf dem der Container läuft:

```sh
./install.sh
```

Findet das Skript den Container nicht, den Namen angeben: `./install.sh <container>`.
Danach Music Assistant im Browser neu laden.

Bei einem Update von Music Assistant wird der Container neu erstellt und die Ansicht verschwindet. Dann `./install.sh` noch einmal ausführen. Genauso wird man sie wieder los: Container neu erstellen, nicht neu installieren.

## Bedienung

| Aktion | So geht es |
| --- | --- |
| Öffnen | Knopf **Lyrics** unten rechts oder **Animiert** im Vollbild-Player |
| Stil wechseln | Leiste unten oder Pfeiltasten links/rechts |
| Text früher/später | **+** / **−** |
| Schließen | **✕** oder Escape |

## Grenzen

- Lyrics haben nur Zeiten pro Zeile. Die Wörter werden nach Silben verteilt, deshalb sitzt nicht jedes Wort exakt.
- Die Ansicht nutzt interne Teile der Music-Assistant-Oberfläche. Ein größeres Update kann sie brechen.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `src/lyrics.js` | Knöpfe, lädt die Ansicht beim ersten Öffnen |
| `src/verse.js` | Songdaten, Zeitsteuerung, Bedienung, Farben |
| `src/verse-styles.js` | die 31 Stile |
| `src/verse.css` | Aussehen |

Nach Änderungen die Versionsnummern `?v=1` in den Importen erhöhen, damit Browser die neuen Dateien laden.

## Herkunft

Die Idee und die Namen der Stile stammen von [VoxelVerse](https://voxelwall.app/verse). Der Code ist eigenständig geschrieben und enthält keine Dateien von dort. Das Projekt gehört nicht zu VoxelWall oder Music Assistant.

Die Schriften Outfit, Archivo und Bodoni Moda stehen unter der SIL Open Font License, siehe `src/fonts/licenses`.
