// Animated lyrics inside Spotify, as an extension for Spicetify.
// build.py packs this file and the shared ones into animated-lyrics.js.
import { App, prefs } from "../animated_lyrics/www/app.js";
import { icon } from "../animated_lyrics/www/icons.js";
import { T } from "../animated_lyrics/www/texts.js";
import { CSS, FONTS } from "./assets.js";

const KEY = "animated-lyrics";
const CLIENT = "animated-lyrics 1.0.0";
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

while (!globalThis.Spicetify?.Player?.addEventListener || !Spicetify.Playbar?.Button || !Spicetify.LocalStorage) await sleep(200);

/* ---------- what is playing ---------- */

const coverOf = (m) => {
  const uri = m.image_xlarge_url || m.image_large_url || m.image_url || "";
  if (uri.startsWith("spotify:image:")) return `https://i.scdn.co/image/${uri.slice(14)}`;
  return uri.startsWith("https://") ? uri : "";
};

let song = null;
function current() {
  const item = Spicetify.Player.data?.item;
  if (!item) return (song = null);
  if (song?.id === item.uri) return song;
  const m = item.metadata || {};
  const artists = Object.keys(m).filter((k) => /^artist_name(:\d+)?$/.test(k)).sort().map((k) => m[k]);
  const image = coverOf(m);
  song = {
    id: item.uri, title: m.title || item.name || "", artist: artists.join(", "), lead: artists[0] || "", album: m.album_title || "",
    duration: (+m.duration || Spicetify.Player.getDuration() || 0) / 1000, image, art: !!image, cover: "",
  };
  return song;
}

/* ---------- lyrics from LRCLIB ---------- */

async function ask(path, query) {
  for (let turn = 0; turn < 2; turn++) {
    const r = await fetch(`https://lrclib.net/api/${path}?${new URLSearchParams(query)}`, { headers: { "Lrclib-Client": CLIENT } });
    if (r.status !== 429 && r.status !== 503) return r.ok ? r.json() : null;
    // busy: wait as long as it asks for, then try once more
    await sleep(Math.min(20, +r.headers.get("Retry-After") || 2) * 1000 + Math.random() * 500);
  }
  return null;
}

// "Song - Remastered 2011" and "Song (feat. Someone)" are listed as "Song"
const short = (title) => title.replace(/\s+-\s+.*$/, "").replace(/\s*[([](feat|ft|with|mit)\b[^)\]]*[)\]]/gi, "").trim() || title;

async function find(s) {
  const exact = await ask("get", { track_name: s.title, artist_name: s.lead, ...(s.album && { album_name: s.album }), duration: Math.round(s.duration) });
  if (exact?.syncedLyrics || exact?.instrumental) return exact;
  const near = (x) => Math.abs((x.duration || 0) - s.duration);
  const hits = ((await ask("search", { track_name: short(s.title), artist_name: s.lead })) || []).filter((x) => near(x) <= 3).sort((a, b) => near(a) - near(b));
  return hits.find((x) => x.syncedLyrics) || exact || hits.find((x) => x.plainLyrics);
}

const kept = new Map(); // the last songs, so that going back does not ask again
async function lyrics(s) {
  if (!s.title || !/^spotify:(track|local):/.test(s.id)) return {}; // podcasts and ads
  if (!kept.has(s.id)) {
    const hit = await find(s);
    kept.set(s.id, { plain: hit?.plainLyrics || "", synced: hit?.syncedLyrics || "" });
    if (kept.size > 30) kept.delete(kept.keys().next().value);
  }
  return kept.get(s.id);
}

/* ---------- colors of the cover ---------- */

async function palette(url) {
  if (!url) return null;
  const img = Object.assign(new Image(), { crossOrigin: "anonymous", src: url });
  await img.decode();
  const c = Object.assign(document.createElement("canvas"), { width: 32, height: 32 });
  const g = c.getContext("2d");
  g.drawImage(img, 0, 0, 32, 32);
  const px = g.getImageData(0, 0, 32, 32).data;
  // the hues that fill the cover the most, strong colors count more
  const bins = Array.from({ length: 12 }, () => ({ n: 0, r: 0, g: 0, b: 0 }));
  for (let i = 0; i < px.length; i += 4) {
    const [r, gr, b] = px.subarray(i, i + 3);
    const mx = Math.max(r, gr, b), d = mx - Math.min(r, gr, b);
    if (d < 24) continue;
    const h = mx === r ? ((gr - b) / d + 6) % 6 : mx === gr ? (b - r) / d + 2 : (r - gr) / d + 4;
    const bin = bins[Math.round(h * 2) % 12], w = (d / mx) * (d / 255);
    bin.n += w; bin.r += r * w; bin.g += gr * w; bin.b += b * w;
  }
  const [one, two] = bins.filter((x) => x.n > 1).sort((a, b) => b.n - a.n).map((x) => [x.r / x.n, x.g / x.n, x.b / x.n]);
  return { primary: one || [128, 128, 128], accent: two };
}

/* ---------- the page over Spotify ---------- */

const player = {
  now: () => ({ song: current(), position: Spicetify.Player.getProgress() / 1000 }),
  async lyrics(s) {
    const [text, colors] = await Promise.all([lyrics(s).catch(() => ({})), palette(s.image).catch(() => null)]);
    return { ...text, palette: colors };
  },
  cover: async (s) => s.image,
  async audio() {
    try { return (await Spicetify.getAudioData?.()) || null; } catch { return null; }
  },
};

try { Object.assign(prefs, JSON.parse(Spicetify.LocalStorage.get(KEY) || "{}")); } catch {}
const save = () => Spicetify.LocalStorage.set(KEY, JSON.stringify(prefs));

// handed over as data, so that no rule of Spotify about fonts gets in the way
for (const { family, data, ...rest } of FONTS) {
  const face = new FontFace(family, Uint8Array.from(atob(data), (c) => c.charCodeAt(0)), rest);
  document.fonts.add(face);
  face.load().catch(() => {});
}

let app = null;
const sign = icon("format-text").querySelector("path").getAttribute("d");
const button = new Spicetify.Playbar.Button(T.title, `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="${sign}"/></svg>`, () => {
  if (app) return app.close();
  // in a shadow tree the styles of Spotify and its themes stay out, and these stay in
  const holder = document.createElement("div");
  const root = holder.attachShadow({ mode: "open" });
  root.append(Object.assign(document.createElement("style"), { textContent: CSS }));
  document.body.append(holder);
  app = new App({ player, save, mount: root, onClose: () => { app = null; holder.remove(); button.active = false; } });
  button.active = true;
  app.open();
});
