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
const CREDIT_RE = /^(?:edition|published by|performed by|lyrics by|composed by|written by|producer|mixing|mastering|arranged by|vocals by|guitar|bass|drums|keyboards)\b|^(?:作词|作曲|编曲|制作人|混音|母带|录音|监制|出品|词\s*[:：]|曲\s*[:：])|musikverlag|gema|copyright/i;

const normText = (s) => (s || "")
  .toLowerCase()
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[’'`]/g, "")
  .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
  .replace(/[^\p{L}\p{N}\s]+/gu, " ")
  .replace(/\s+/g, " ")
  .trim();

const tokenSet = (s) => new Set(normText(s).split(" ").filter(Boolean));
function wordOverlap(a, b) {
  const sa = a instanceof Set ? a : tokenSet(a);
  const sb = b instanceof Set ? b : tokenSet(b);
  if (!sa.size || !sb.size) return 0;
  let hits = 0;
  for (const w of sa) if (sb.has(w)) hits++;
  return hits / Math.min(sa.size, sb.size);
}
function parseLrcSimple(lrc) {
  const out = [];
  for (const row of (lrc || "").split("\n")) {
    const m = row.match(/^\s*\[(\d+):(\d+(?:[.:]\d+)?)\]\s*(.*)$/);
    if (!m) continue;
    const text = m[3].replace(/<\d+:\d+(?:[.:]\d+)?>/g, "").replace(/[♪♫]/g, " ").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const t = +m[1] * 60 + parseFloat(m[2].replace(":", "."));
    const norm = normText(text);
    if (norm) out.push({ t, text, norm, tokens: new Set(norm.split(" ").filter(Boolean)) });
  }
  out.sort((a, b) => a.t - b.t);
  return out;
}
function formatLrcTag(sec) {
  const clamped = Math.max(0, sec);
  return `[${String(Math.floor(clamped / 60)).padStart(2, "0")}:${(clamped % 60).toFixed(2).padStart(5, "0")}]`;
}
function median(values) {
  if (!values.length) return 0;
  const s = values.slice().sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}
function isCredit(text, timeMs, durMs, songTitle = "") {
  const trimmed = (text || "").trim();
  if (!trimmed) return true;
  if (timeMs < 1500 && durMs <= 50) return true;
  if (CREDIT_RE.test(trimmed)) return true;
  if (timeMs < 20000) {
    const slashCount = (trimmed.match(/\//g) || []).length;
    if (slashCount >= 2 && !/\b(ich|du|we|you|and|und|the|is|are|was|will|can|dont|don't|im|i'm)\b/i.test(trimmed)) return true;
    if (timeMs < 3000 && songTitle) {
      const nt = normText(trimmed);
      const st = normText(short(songTitle));
      if (st.length >= 3 && (nt === st || nt.startsWith(`${st} `) || nt.includes(st))) return true;
    }
  }
  return false;
}
function alignWordLinesToRef(bini, refLrc, songDuration = 0) {
  if (!bini?.wordLines?.length || !refLrc) return null;
  const refLines = parseLrcSimple(refLrc);
  const lpLines = bini.wordLines;
  if (refLines.length < 4 || lpLines.length < 4) return null;
  const diffs = [];
  for (const lp of lpLines) {
    const lpTokens = tokenSet(lp.text);
    if (!lpTokens.size) continue;
    let bestDiff = null, bestScore = 0;
    for (const ref of refLines) {
      const dt = ref.t - lp.t;
      if (Math.abs(dt) > 12) continue;
      const ov = wordOverlap(lpTokens, ref.tokens);
      if (ov >= 0.55) {
        const score = ov - Math.abs(dt) * 0.01;
        if (score > bestScore) { bestScore = score; bestDiff = dt; }
      }
    }
    if (bestDiff != null) diffs.push(bestDiff);
  }
  if (diffs.length < Math.max(4, Math.floor(Math.min(refLines.length, lpLines.length) * 0.35))) return null;
  const delta = median(diffs);
  const mad = median(diffs.map((d) => Math.abs(d - delta)));
  if (mad > 0.45 || Math.abs(delta) > 8.0) return null;
  if (songDuration > 30 && ((lpLines.at(-1).end || lpLines.at(-1).t) + delta) > songDuration + 10) return null;
  const shift = Math.abs(delta) > 0.08 ? delta : 0;
  const shiftedWordLines = lpLines.map((row) => {
    const t = Math.max(0, row.t + shift);
    const end = Math.max(t + 0.25, row.end + shift);
    let prevT = t;
    const words = (row.words || []).map((w) => {
      const wt = Math.max(prevT, w.t + shift);
      prevT = wt;
      return { text: w.text, t: wt, end: Math.max(wt + 0.06, w.end + shift) };
    });
    return { t, end, text: row.text, words };
  });
  return {
    ...bini,
    synced: shiftedWordLines.map((r) => `${formatLrcTag(r.t)}${r.text}`).join("\n"),
    wordLines: shiftedWordLines,
    songParts: bini.songParts ? bini.songParts.map((p) => ({ ...p, time: Math.max(0, p.time + shift) })) : null,
  };
}
function isDurationPlausible(bini, songDuration = 0) {
  if (!bini?.wordLines?.length && !bini?.synced) return false;
  if (!songDuration || songDuration <= 30) return true;
  if (bini.duration > 30 && Math.abs(bini.duration - songDuration) > 6) return false;
  const last = bini.wordLines?.at(-1);
  return !last || (last.end || last.t) <= songDuration + 8;
}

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

function parseBinimum(data, songObj = {}) {
  const rows = Array.isArray(data?.lyrics) ? data.lyrics : [];
  if (!rows.length) return null;
  const wordLines = [];
  const lrcRows = [];
  for (const l of rows) {
    const text = (l.text || "").trim();
    const time = Number(l.time || 0);
    const duration = Number(l.duration || 0);
    if (isCredit(text, time, duration, songObj?.title || "")) continue;
    const t = Math.max(0, time / 1000);
    const end = Math.max(t + 0.4, (time + Math.max(400, duration)) / 1000);
    if (Array.isArray(l.syllabus) && l.syllabus.length) {
      const words = [];
      let buf = "", wStart = 0, wEnd = 0, newWord = true, prevEnd = t;
      for (const s of l.syllabus) {
        const raw = s.text || "";
        const piece = raw.trim();
        const rawTime = s.time;
        let st = rawTime == null || (Number(rawTime) === 0 && time > 1000) ? prevEnd : Number(rawTime) / 1000;
        if (st < t - 0.5 || st > end + 1.5) st = prevEnd;
        st = Math.max(t, st);
        const en = Math.max(st + 0.06, st + Math.max(80, Number(s.duration || 120)) / 1000);
        const startsSpace = /^\s/.test(raw);
        const endsSpace = /\s$/.test(raw);
        if (startsSpace && buf) { words.push({ text: buf, t: wStart, end: wEnd }); buf = ""; newWord = true; }
        if (!piece) { if (buf) { words.push({ text: buf, t: wStart, end: wEnd }); buf = ""; } newWord = true; continue; }
        if (newWord) { if (buf) words.push({ text: buf, t: wStart, end: wEnd }); buf = piece; wStart = st; wEnd = en; }
        else { buf += piece; wEnd = Math.max(wEnd, en); }
        prevEnd = Math.max(prevEnd, en);
        newWord = endsSpace;
      }
      if (buf) words.push({ text: buf, t: wStart, end: wEnd });
      if (words.length) {
        let lastT = t;
        for (const w of words) { if (w.t < lastT) w.t = lastT; if (w.end < w.t + 0.06) w.end = w.t + 0.06; lastT = w.t; }
        wordLines.push({ t, end: Math.max(end, words.at(-1).end), text, words });
      }
    }
    lrcRows.push({ t, row: `${formatLrcTag(t)}${text}` });
  }
  lrcRows.sort((a, b) => a.t - b.t);
  wordLines.sort((a, b) => a.t - b.t);
  if (lrcRows.length < 4) return null;
  const songParts = (data.metadata?.songParts || [])
    .filter((p) => p?.name)
    .map((p) => ({ name: p.name, time: Math.max(0, (p.time || 0) / 1000), duration: (p.duration || 0) / 1000 }));
  const rawDur = Number(data.metadata?.duration || 0);
  return {
    plain: wordLines.length ? wordLines.map((l) => l.text).join("\n") : rows.map((l) => l.text).filter(Boolean).join("\n"),
    synced: lrcRows.map((x) => x.row).join("\n"),
    wordLines: wordLines.length >= 4 ? wordLines : null,
    songParts: songParts.length ? songParts : null,
    duration: rawDur > 1000 ? rawDur / 1000 : rawDur,
  };
}

async function fetchBinimum(s, ms) {
  const q = new URLSearchParams({ title: short(s.title), artist: leadOf(s.lead), ...(s.duration ? { duration: String(Math.round(s.duration)) } : {}) });
  return parseBinimum(await fetchJson(`https://lyricsplus.binimum.org/v2/lyrics/get?${q}`, ms), s);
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
  if (bini?.synced && kara?.synced) {
    const aligned = alignWordLinesToRef(bini, kara.synced, s.duration);
    if (aligned) return aligned;
    return kara;
  }
  if (bini?.synced && isDurationPlausible(bini, s.duration)) return bini;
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
