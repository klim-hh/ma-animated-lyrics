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
    if (r.status !== 429 && r.status !== 503) return { ok: r.ok, status: r.status, data: r.ok ? await r.json() : null };
    // busy: wait as long as it asks for, then try once more
    await sleep(Math.min(20, +r.headers.get("Retry-After") || 2) * 1000 + Math.random() * 500);
  }
  return { ok: false, status: 503, data: null };
}

// "Song - Remastered 2011" and "Song (feat. Someone)" are listed as "Song"
const short = (title) => title
  .replace(/\s+-\s+(remaster|radio|single|edit|version|live|acoustic|bonus|deluxe|mono|stereo|mix|\d{4}).*$/i, "")
  .replace(/\s*[([](feat|ft|with|mit|remaster|live|radio|deluxe|bonus|version|edit|explicit|clean|\d{4})[^)\]]*[)\]]/gi, "")
  .replace(/\s+-\s+.*$/, "")
  .trim() || title;
const leadOf = (a) => (a || "").split(/\s*(?:,|&|\bfeat\.?|\bft\.?|×|\/)\s*/i)[0].trim() || a;
const CREDIT_RE = /^(edition|published by|performed by|lyrics by|composed by|written by|producer|mixing|mastering|arranged by|vocals by|guitar|bass|drums|keyboards)\b|musikverlag|gema|copyright/i;

async function fetchJson(url, ms, headers = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(url, { signal: ctrl.signal, headers });
    return r.ok ? await r.json() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function parseBinimum(data) {
  const rows = Array.isArray(data?.lyrics) ? data.lyrics : [];
  if (!rows.length) return null;
  const wordLines = [];
  const lrcRows = [];
  for (const l of rows) {
    const text = (l.text || "").trim();
    const time = l.time || 0;
    const duration = l.duration || 0;
    if (!text) continue;
    if ((time < 1500 && duration <= 50) || CREDIT_RE.test(text)) continue;
    const t = time / 1000;
    const end = (time + Math.max(400, duration)) / 1000;
    const mm = String(Math.floor(t / 60)).padStart(2, "0");
    const ss = (t % 60).toFixed(2).padStart(5, "0");
    lrcRows.push(`[${mm}:${ss}]${text}`);
    if (Array.isArray(l.syllabus) && l.syllabus.length) {
      const words = [];
      let buf = "", wStart = 0, wEnd = 0, newWord = true;
      for (const s of l.syllabus) {
        const raw = s.text || "";
        const piece = raw.trim();
        const st = (s.time ?? time) / 1000;
        const en = ((s.time ?? time) + Math.max(80, s.duration || 120)) / 1000;
        if (!piece) { newWord = true; continue; }
        if (newWord) {
          if (buf) words.push({ text: buf, t: wStart, end: wEnd });
          buf = piece; wStart = st; wEnd = en;
        } else {
          buf += piece; wEnd = Math.max(wEnd, en);
        }
        newWord = /\s$/.test(raw);
      }
      if (buf) words.push({ text: buf, t: wStart, end: wEnd });
      if (words.length) wordLines.push({ t, end, text, words });
    }
  }
  if (lrcRows.length < 4) return null;
  const songParts = (data.metadata?.songParts || [])
    .filter((p) => p?.name)
    .map((p) => ({ name: p.name, time: (p.time || 0) / 1000, duration: (p.duration || 0) / 1000 }));
  return {
    plain: rows.map((l) => l.text).filter(Boolean).join("\n"),
    synced: lrcRows.join("\n"),
    wordLines: wordLines.length >= 4 ? wordLines : null,
    songParts: songParts.length ? songParts : null,
  };
}

async function fetchBinimum(s, ms) {
  const q = new URLSearchParams({ title: short(s.title), artist: leadOf(s.lead), ...(s.duration ? { duration: String(Math.round(s.duration)) } : {}) });
  return parseBinimum(await fetchJson(`https://lyricsplus.binimum.org/v2/lyrics/get?${q}`, ms));
}

async function fetchKaralyr(s, ms) {
  const q = new URLSearchParams({ q: `${short(s.title)} ${leadOf(s.lead)}`.trim() });
  const hits = await fetchJson(`https://www.karalyr.com/api/search?${q}`, ms);
  if (!Array.isArray(hits) || !hits.length) return null;
  const near = (x) => Math.abs((x.duration || 0) - s.duration);
  const ok = hits.filter((x) => !s.duration || !x.duration || near(x) <= 4).sort((a, b) => near(a) - near(b));
  const hit = ok.find((x) => x.syncedLyrics) || ok.find((x) => x.plainLyrics);
  return hit ? { plain: hit.plainLyrics || "", synced: hit.syncedLyrics || "", wordLines: null, songParts: null } : null;
}

async function fetchOvh(s, ms) {
  const url = `https://api.lyrics.ovh/v1/${encodeURIComponent(leadOf(s.lead))}/${encodeURIComponent(short(s.title))}`;
  const d = await fetchJson(url, ms);
  return d?.lyrics ? { plain: d.lyrics.trim(), synced: "", wordLines: null, songParts: null } : null;
}

async function find(s) {
  const exactRes = await ask("get", { track_name: s.title, artist_name: leadOf(s.lead), ...(s.album && { album_name: s.album }), duration: Math.round(s.duration) });
  const exact = exactRes.data;
  if (exact?.syncedLyrics || exact?.instrumental) return { plain: exact.plainLyrics || "", synced: exact.syncedLyrics || "", wordLines: null, songParts: null };
  const near = (x) => Math.abs((x.duration || 0) - s.duration);
  const searchRes = await ask("search", { track_name: short(s.title), artist_name: leadOf(s.lead) });
  const hits = (Array.isArray(searchRes.data) ? searchRes.data : []).filter((x) => near(x) <= 4).sort((a, b) => near(a) - near(b));
  const lrclibHit = hits.find((x) => x.syncedLyrics) || exact || hits.find((x) => x.plainLyrics);
  if (lrclibHit?.syncedLyrics) return { plain: lrclibHit.plainLyrics || "", synced: lrclibHit.syncedLyrics, wordLines: null, songParts: null };

  // Fallback to extra CORS-enabled lyrics sources (word-synced LyricsPlus, Karalyr, lyrics.ovh)
  const hasPlain = !!lrclibHit?.plainLyrics;
  const down = exactRes.status >= 500 || searchRes.status >= 500;
  const ms = hasPlain || down ? 450 : 3500;
  const [bini, kara, ovh] = await Promise.all([
    fetchBinimum(s, ms),
    fetchKaralyr(s, ms),
    hasPlain || down ? Promise.resolve(null) : fetchOvh(s, ms),
  ]);
  if (bini?.synced) return bini;
  if (kara?.synced) return kara;
  if (hasPlain) return { plain: lrclibHit.plainLyrics, synced: "", wordLines: null, songParts: null };
  if (kara?.plain) return kara;
  return ovh || {};
}

const kept = new Map(); // the last songs, so that going back does not ask again
async function lyrics(s) {
  if (!s.title || !/^spotify:(track|local):/.test(s.id)) return {}; // podcasts and ads
  if (!kept.has(s.id)) {
    const hit = await find(s);
    kept.set(s.id, { plain: hit?.plain || "", synced: hit?.synced || "", wordLines: hit?.wordLines || null, songParts: hit?.songParts || null });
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
