// Wave analysis, scene choreography and color profiles for Animated Lyrics.
// Uses real audio segments (when provided by the player) and falls back to LRC energy, tempo and structure.
import { LANG } from "./texts.js";

export const WAVE_COLORS = {
  sunset: {
    a: "#ff6e40",
    b: "#ffd166",
    c: "#e4b3c8",
    bg: "#16081a",
    fg: "#fff7ef",
    on: "#1f0908",
    t: ["#ff6e40", "#ffd166", "#ff4d94", "#ff9f43", "#c77dff", "#ff5964"],
  },
  ocean: {
    a: "#00e5ff",
    b: "#5ef2b6",
    c: "#9cc7e8",
    bg: "#041122",
    fg: "#f0fbff",
    on: "#041824",
    t: ["#00e5ff", "#5ef2b6", "#3b82f6", "#7df9ff", "#64ffda", "#82b1ff"],
  },
  cyber: {
    a: "#ff2bd6",
    b: "#00f5ff",
    c: "#a9b7ff",
    bg: "#070419",
    fg: "#ffffff",
    on: "#0a0414",
    t: ["#ff2bd6", "#00f5ff", "#ffe600", "#8b5cf6", "#ff5f1f", "#00ff9c"],
  },
};

const SHAPES = {
  calm: {
    name: { en: "Gentle wave", de: "Sanfte Welle" },
    pool: ["3d-book", "starry-sky", "wave-ribbon", "cinema", "turntable", "vinyl-fly", "ride", "marker"],
    profile: {
      a: "#7ec8ff",
      b: "#ffd97d",
      c: "#9fb5d9",
      bg: "#070f21",
      fg: "#f5f7fc",
      on: "#091426",
      ton: "#0b1322",
      t: ["#7ec8ff", "#ffd97d", "#80edda", "#c3a6ff", "#ffb5a7", "#64b5f6"],
      many: false,
    },
  },
  groove: {
    name: { en: "Groove wave", de: "Groove-Welle" },
    pool: ["turntable", "vinyl-fly", "3d-cassette", "3d-carousel", "3d-drum", "3d-globe", "orbit", "bubbles", "accordion", "focus", "magazine", "old-pc", "kinetic-ui"],
    profile: {
      a: "#ff6e40",
      b: "#ffd166",
      c: "#d8b4cc",
      bg: "#150918",
      fg: "#fff8f0",
      on: "#1b0907",
      ton: "#160a0d",
      t: ["#ff6e40", "#ffd166", "#ff4d94", "#3de0b8", "#b388ff", "#ff9e40"],
      many: true,
    },
  },
  build: {
    name: { en: "Rising wave", de: "Steigende Welle" },
    pool: ["3d-helix", "3d-crawl", "3d-domino", "3d-split-flap", "email-inbox", "vinyl-fly", "flaps", "slope", "frames", "poster", "search-box"],
    profile: {
      a: "#2ef2b8",
      b: "#00d4ff",
      c: "#9ccbe0",
      bg: "#05141c",
      fg: "#f2fffb",
      on: "#041914",
      ton: "#04161a",
      t: ["#2ef2b8", "#00d4ff", "#a3ff12", "#66b2ff", "#c084fc", "#ffe066"],
      many: true,
    },
  },
  peak: {
    name: { en: "Peak wave", de: "Spitzen-Welle" },
    pool: ["3d-tunnel", "3d-flight", "3d-block", "3d-cube", "3d-shatter", "fireworks", "prism-split", "speed", "comic-strip", "arcade", "neon-sign", "kick"],
    profile: {
      a: "#ff2bd6",
      b: "#00f5ff",
      c: "#bcb4ff",
      bg: "#090418",
      fg: "#ffffff",
      on: "#0b0416",
      ton: "#0b0416",
      t: ["#ff2bd6", "#00f5ff", "#ffe600", "#ff5e1a", "#39ff14", "#8b5cf6"],
      many: true,
    },
  },
  punch: {
    name: { en: "Punch wave", de: "Stakkato-Welle" },
    pool: ["3d-fold", "3d-room", "3d-cassette", "comic-strip", "arcade", "stamp", "sticker", "tiles", "bend", "outlines", "relief", "twist"],
    profile: {
      a: "#ffbe0b",
      b: "#ff006e",
      c: "#b8c0ff",
      bg: "#12061c",
      fg: "#fffdf7",
      on: "#140804",
      ton: "#120710",
      t: ["#ffbe0b", "#ff006e", "#3a86ff", "#06d6a0", "#fb5607", "#c77dff"],
      many: true,
    },
  },
  story: {
    name: { en: "Story wave", de: "Szenen-Welle" },
    pool: ["old-pc", "kinetic-ui", "email-inbox", "cinema", "magazine", "3d-book", "newspaper", "title-cards", "marker"],
    profile: {
      a: "#ffb703",
      b: "#fb8500",
      c: "#c8b6a6",
      bg: "#130d16",
      fg: "#faf4ea",
      on: "#1c0e04",
      ton: "#140c08",
      t: ["#ffb703", "#ff5d8f", "#2ec4b6", "#8ecae6", "#c77dff", "#fb8500"],
      many: false,
    },
  },
};

const CALM_HINTS = /\b(night|moon|sleep|soft|quiet|slow|rain|snow|dream|blue|nacht|mond|regen|schnee|traum|ruhig|leise|still|schlaf|himmel)\b/i;
const PEAK_HINTS = /\b(fire|burn|dance|party|run|jump|electric|power|star|stars|scream|shout|boom|go|feuer|brennt|tanzen|tanz|rennen|lauf|licht|kraft|sterne|laut|bang|wild)\b/i;

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const normText = (s) => (s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const syllables = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüàâéèêëïîôûùаеёиоуыэюя]+/g) || []).length);

function shapeName(key) {
  const entry = SHAPES[key]?.name;
  return (entry && (entry[LANG] ?? entry.en)) || key;
}

function classifyShape({ energy, tempo, flux, trend, isChorus, gapBefore, calmHit, peakHit, idx }) {
  if (flux > 0.56 || (tempo > 0.72 && energy > 0.62)) return "punch";
  if (energy > 0.7 || (isChorus && energy > 0.58) || (peakHit && energy > 0.52)) return "peak";
  if (trend > 0.14 && energy > 0.36) return "build";
  if (gapBefore >= 2.4 && energy < 0.56) return "story";
  if (energy < 0.36 || (calmHit && energy < 0.5)) return "calm";
  if (idx > 0 && idx % 5 === 4 && flux < 0.42) return "story";
  return "groove";
}

function analyzeAudio(audio, lines, totalDur) {
  const segs = audio?.segments;
  if (!Array.isArray(segs) || !segs.length) return null;
  const louds = segs.map((s) => (typeof s.loudness_max === "number" ? s.loudness_max : -24));
  const lo = Math.min(...louds);
  const hi = Math.max(lo + 6, ...louds);
  const norm = (v) => clamp01((v - lo) / (hi - lo));

  const binCount = 48;
  const bins = Array.from({ length: binCount }, (_, b) => {
    const t0 = (b / binCount) * totalDur;
    const t1 = ((b + 1) / binCount) * totalDur;
    let sum = 0, flux = 0, n = 0, prev = null;
    for (const s of segs) {
      const st = s.start || 0;
      if (st < t0 || st >= t1) continue;
      const e = norm(typeof s.loudness_max === "number" ? s.loudness_max : lo);
      sum += e;
      if (prev !== null) flux += Math.abs(e - prev);
      prev = e;
      n++;
    }
    const e = n ? sum / n : 0.25;
    return { e, flux: n > 1 ? clamp01((flux / (n - 1)) * 2.4) : 0 };
  });

  const sections = Array.isArray(audio.sections) ? audio.sections.map((s) => s.start || 0) : [];
  const lineMetrics = lines.map((line) => {
    const t0 = line.t, t1 = Math.max(t0 + 0.3, line.end);
    let sum = 0, flux = 0, n = 0, prev = null;
    for (const s of segs) {
      const st = s.start || 0;
      if (st < t0 || st > t1) continue;
      const e = norm(typeof s.loudness_max === "number" ? s.loudness_max : lo);
      sum += e;
      if (prev !== null) flux += Math.abs(e - prev);
      prev = e;
      n++;
    }
    return {
      energy: n ? sum / n : null,
      flux: n > 1 ? clamp01((flux / (n - 1)) * 2.4) : null,
    };
  });
  return { bins, lineMetrics, sections, bpm: audio.track?.tempo || 0 };
}

/**
 * Analyses the song's energy wave and builds a coherent sequence of scenes and color profiles.
 */
export function createDirector({ lines = [], duration = 0, styles = [], audio = null, songParts = null } = {}) {
  const byId = new Map(styles.map((s) => [s.id, s]));
  const totalDur = Math.max(duration || 0, lines.at(-1)?.end || 1, 1);
  const real = analyzeAudio(audio, lines, totalDur);
  const source = real ? "audio" : songParts?.length ? "parts" : "lyrics";
  const partOf = (t) => (Array.isArray(songParts) ? songParts.find((p) => t >= p.time - 0.3 && t < p.time + Math.max(0.5, p.duration || 8)) : null);
  const partShape = (name) => {
    const n = (name || "").toLowerCase();
    if (!n) return null;
    if (/intro|outro/.test(n)) return "calm";
    if (/pre.?chorus|build|rise/.test(n)) return "build";
    if (/chorus|hook|drop|refrain/.test(n)) return "peak";
    if (/bridge|break/.test(n)) return "story";
    if (/verse|strophe/.test(n)) return "groove";
    return null;
  };

  // Count repeated lines to spot choruses/hooks
  const repeats = new Map();
  for (const l of lines) {
    const k = normText(l.text);
    if (k.length > 3) repeats.set(k, (repeats.get(k) || 0) + 1);
  }

  // Per-line raw tempo (syllables / second)
  const rawTempo = lines.map((l) => {
    const dur = Math.max(0.4, l.end - l.t);
    const syl = l.words.reduce((a, w) => a + syllables(w.text), 0);
    return syl / dur;
  });
  const maxTempo = Math.max(1.5, ...rawTempo);

  const lineInfo = lines.map((l, i) => {
    const prev = lines[i - 1];
    const gapBefore = prev ? Math.max(0, l.t - prev.end) : 0;
    const tempo = clamp01(rawTempo[i] / maxTempo);
    const isChorus = (repeats.get(normText(l.text)) || 0) >= 2;
    const bang = /[!?]/.test(l.text);
    const avgLen = l.words.reduce((a, w) => a + w.text.length, 0) / Math.max(1, l.words.length);
    const staccato = clamp01((l.words.length <= 4 ? 0.35 : 0) + (bang ? 0.45 : 0) + (avgLen < 4.5 ? 0.25 : 0));
    const calmHit = CALM_HINTS.test(l.text);
    const peakHit = PEAK_HINTS.test(l.text);

    // Lyric-based wave energy when real audio data is unavailable
    const lyricEnergy = clamp01(
      0.22 +
      tempo * 0.38 +
      (isChorus ? 0.22 : 0) +
      (bang ? 0.16 : 0) +
      (peakHit ? 0.14 : 0) -
      (calmHit ? 0.16 : 0) -
      (gapBefore >= 2.2 ? 0.08 : 0)
    );
    const r = real?.lineMetrics[i];
    const energy = r?.energy !== null && r?.energy !== undefined ? clamp01(r.energy * 0.8 + lyricEnergy * 0.2) : lyricEnergy;
    const flux = r?.flux !== null && r?.flux !== undefined ? clamp01(r.flux * 0.75 + staccato * 0.25) : staccato;
    return { t: l.t, end: l.end, energy, tempo, flux, isChorus, gapBefore, calmHit, peakHit, bang };
  });

  // Compute energy trend and shape per line
  lineInfo.forEach((info, i) => {
    const prevE = i > 0 ? lineInfo[i - 1].energy : info.energy;
    info.trend = info.energy - prevE;
    const part = partOf(info.t);
    info.partName = part?.name || "";
    info.shape = partShape(info.partName) || classifyShape({ ...info, idx: i });
  });

  // Group lines into musical acts
  const acts = [];
  let start = 0;
  const hitSection = (t0, t1) => real?.sections.some((s) => s > t0 + 0.3 && s <= t1 + 0.2);
  const hitPart = (p0, p1) => p0?.partName !== p1?.partName && (p0?.partName || p1?.partName);
  for (let i = 1; i <= lines.length; i++) {
    const prev = lineInfo[i - 1];
    const cur = lineInfo[i];
    const len = i - start;
    const cut =
      i === lines.length ||
      len >= 5 ||
      (len >= 2 && cur.shape !== prev.shape && Math.abs(cur.energy - prev.energy) >= 0.18) ||
      cur.gapBefore >= 2.4 ||
      cur.isChorus !== prev.isChorus ||
      hitPart(prev, cur) ||
      hitSection(prev.t, cur.t);
    if (!cut) continue;

    // Dominant wave shape of the act
    const counts = {};
    let eSum = 0;
    for (let j = start; j < i; j++) {
      counts[lineInfo[j].shape] = (counts[lineInfo[j].shape] || 0) + 1;
      eSum += lineInfo[j].energy;
    }
    const shape = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "groove";
    acts.push({ from: start, to: i - 1, shape, energy: eSum / Math.max(1, i - start) });
    start = i;
  }

  // Pick a cohesive, non-repeating sequence of styles matching each act's wave shape
  const used = new Set();
  let lastGroup = "";
  const pickStyle = (shapeKey, actIdx, allowedIds = null) => {
    const allow = allowedIds ? new Set(allowedIds) : null;
    const pool = (SHAPES[shapeKey]?.pool || [])
      .filter((id) => byId.has(id) && (!allow || allow.has(id)))
      .map((id) => byId.get(id));
    const fallback = styles.filter((s) => !allow || allow.has(s.id));
    const candidates = pool.length ? pool : fallback;
    if (!candidates.length) return styles[0];
    const fresh = candidates.filter((s) => !used.has(s.id));
    const base = fresh.length ? fresh : candidates;
    const varied = base.filter((s) => !lastGroup || s.group !== lastGroup);
    const list = varied.length ? varied : base;
    const chosen = list[(actIdx * 3 + Math.floor(Math.random() * list.length)) % list.length];
    used.add(chosen.id);
    if (used.size >= styles.length) used.clear();
    lastGroup = chosen.group || "";
    return chosen;
  };

  // Annotate each act with its scene, label and color profile
  acts.forEach((act, idx) => {
    const def = SHAPES[act.shape] || SHAPES.groove;
    act.index = idx;
    act.label = shapeName(act.shape);
    act.profile = def.profile;
    act.color = def.profile.a;
    act.style = pickStyle(act.shape, idx);
  });

  // Build 48 normalized waveform bins for the HUD bar
  const binCount = 48;
  const bins = Array.from({ length: binCount }, (_, b) => {
    const t = ((b + 0.5) / binCount) * totalDur;
    const li = Math.max(0, lines.findIndex((l) => t >= l.t && t <= l.end));
    const act = acts.find((a) => li >= a.from && li <= a.to) || acts[0];
    const baseE = real?.bins[b]?.e ?? lineInfo[li]?.energy ?? 0.35;
    const waveMod = 0.88 + 0.12 * Math.sin(b * 0.72 + baseE * 5);
    return {
      e: clamp01(0.16 + baseE * 0.84 * waveMod),
      shape: act?.shape || "groove",
      color: act?.color || WAVE_COLORS.ocean.a,
    };
  });

  const groupCache = new Map();
  const findAct = (lineIdx) => {
    if (!acts.length) {
      const def = SHAPES.groove;
      return { index: 0, from: 0, to: 0, shape: "groove", label: shapeName("groove"), energy: 0.5, profile: def.profile, color: def.profile.a, style: styles[0] };
    }
    return acts.find((a) => lineIdx >= a.from && lineIdx <= a.to) || acts[Math.min(acts.length - 1, Math.max(0, lineIdx < 0 ? 0 : acts.length - 1))];
  };

  return {
    source,
    bins,
    acts,
    bpm: real?.bpm || 0,
    at(lineIdx) {
      const act = findAct(lineIdx);
      return { ...act, totalActs: Math.max(1, acts.length) };
    },
    pickFor(lineIdx, allowedIds) {
      const act = findAct(lineIdx);
      const key = `${act.index}:${allowedIds.join(",")}`;
      if (!groupCache.has(key)) groupCache.set(key, pickStyle(act.shape, act.index, allowedIds));
      return { ...act, style: groupCache.get(key), totalActs: Math.max(1, acts.length) };
    },
  };
}
