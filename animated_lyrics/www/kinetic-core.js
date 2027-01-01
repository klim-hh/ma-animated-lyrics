// Kinetic UI – core helpers: hashing, palettes, font styles, shuffled archetype deck, spring camera, motion blur.

/** @typedef {{x:number,y:number,z:number}} KVec3 */
/** @typedef {{x:number,y:number,z:number,rx:number,ry:number,rz:number,s:number}} KPose */
/** @typedef {{id:string,bg:string,fg:string,accent:string,accentFg:string,muted:string,border:string,selBg:string,selFg:string}} KPalette */
/** @typedef {{id:string,family:string,weight:number,heldWeight:number,transform:string,tracking:string,style:string,outlineChance:number}} KFontStyle */
/** @typedef {{index:number,from:number,to:number,archetype:string,origin:KVec3,rot:{rx:number,ry:number,rz:number},hard:boolean,transition:string,isUiTransition:boolean,camProfile:string,camSide:number,letterAnim:string,palette:KPalette,fontStyle:KFontStyle}} KSection */

const K_DEG = Math.PI / 180;

/** FNV-1a 32 bit, returns a float in [0,1). */
export function kHash(str) {
  let h = 0x811c9dc5;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return (h >>> 0) / 4294967296;
}

export const kRand = (songId, tag, n) => kHash(`${songId}|${tag}|${n}`);

export function kNorm(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Curated high-contrast editorial & kinetic color palettes. */
export const K_PALETTES = [
  {
    id: "acid",
    bg: "#0e100f",
    fg: "#f4f6f0",
    accent: "#d4ff00",
    accentFg: "#0e100f",
    muted: "#8a9188",
    border: "#2d332f",
    selBg: "#d4ff00",
    selFg: "#0e100f",
  },
  {
    id: "swiss",
    bg: "#f4f0e8",
    fg: "#111111",
    accent: "#e62e1b",
    accentFg: "#f4f0e8",
    muted: "#6e685f",
    border: "#181818",
    selBg: "#e62e1b",
    selFg: "#f4f0e8",
  },
  {
    id: "cobalt",
    bg: "#0b1020",
    fg: "#f1f4ff",
    accent: "#3d78ff",
    accentFg: "#ffffff",
    muted: "#7f8eb8",
    border: "#253463",
    selBg: "#3d78ff",
    selFg: "#ffffff",
  },
  {
    id: "chrome",
    bg: "#131316",
    fg: "#f0f0f3",
    accent: "#ff4d00",
    accentFg: "#ffffff",
    muted: "#8c8c96",
    border: "#32323a",
    selBg: "#ff4d00",
    selFg: "#ffffff",
  },
  {
    id: "amber",
    bg: "#14110d",
    fg: "#f7f0e2",
    accent: "#ffb300",
    accentFg: "#14110d",
    muted: "#9a8c76",
    border: "#3c3123",
    selBg: "#ffb300",
    selFg: "#14110d",
  },
  {
    id: "magenta",
    bg: "#130b14",
    fg: "#faf2fb",
    accent: "#ff248c",
    accentFg: "#ffffff",
    muted: "#9b7b9f",
    border: "#3f2242",
    selBg: "#ff248c",
    selFg: "#ffffff",
  },
  {
    id: "ice",
    bg: "#e9eff5",
    fg: "#0e131a",
    accent: "#0077ff",
    accentFg: "#ffffff",
    muted: "#5f6e80",
    border: "#1a2430",
    selBg: "#0077ff",
    selFg: "#ffffff",
  },
  {
    id: "toxic",
    bg: "#090d0b",
    fg: "#ebfff2",
    accent: "#00e676",
    accentFg: "#090d0b",
    muted: "#6d967f",
    border: "#1d3828",
    selBg: "#00e676",
    selFg: "#090d0b",
  },
];

/** Five distinct typographic presets applied across editorial/spatial sections. */
export const K_FONT_STYLES = [
  {
    id: "editorial",
    family: '"KV Outfit", "Helvetica Neue", sans-serif',
    weight: 600,
    heldWeight: 900,
    transform: "none",
    tracking: "-0.02em",
    style: "normal",
    outlineChance: 0.14,
  },
  {
    id: "brutal",
    family: '"KV Archivo", "Impact", sans-serif',
    weight: 700,
    heldWeight: 900,
    transform: "uppercase",
    tracking: "0.03em",
    style: "normal",
    outlineChance: 0.22,
  },
  {
    id: "mono",
    family: 'Consolas, ui-monospace, monospace',
    weight: 500,
    heldWeight: 800,
    transform: "none",
    tracking: "-0.015em",
    style: "normal",
    outlineChance: 0.08,
  },
  {
    id: "condensed",
    family: '"KV Archivo", "Arial Narrow", sans-serif',
    weight: 600,
    heldWeight: 900,
    transform: "uppercase",
    tracking: "0.01em",
    style: "normal",
    outlineChance: 0.18,
  },
  {
    id: "italicSerif",
    family: '"KV Bodoni", Georgia, "Times New Roman", serif',
    weight: 500,
    heldWeight: 900,
    transform: "none",
    tracking: "0em",
    style: "italic",
    outlineChance: 0.1,
  },
];

/** Hero shared-window GUIs + curated print/spatial archetypes. */
const K_HERO_WINDOWS = ["gutefrage", "google", "vscode", "chatgpt", "wiki"];

const K_CREATIVE_DECK = [
  "gutefrage",
  "google",
  "vscode",
  "chatgpt",
  "wiki",
  "dm",
  "youtube",
  "terminal",
  "receipt",
  "mail",
  "blog",
  "sheet",
  "ticket",
  "popups",
  "stamp",
];

const K_REPEAT_POOL = ["popups", "gutefrage", "chatgpt", "google", "ticket", "stamp"];

const K_TRANSITIONS = ["whipPan", "diveZoom", "pullBack", "tiltSwing", "snapCut"];

export const K_UI_TRANSITIONS = ["portalFlip", "stackDrop", "irisWipe", "origamiFold", "glitchSlice"];

export const K_CAM_PROFILES = [
  "sideDepthClose",
  "lowHero",
  "highOverlook",
  "macroTrack",
  "orbitSweep",
  "establishingPush",
];

/** Reference pixel unit (1.4x hi-res scale) so 3D box placement matches fixed CSS px sizes at every resolution. */
export const K_UNIT = 67;

const K_ARCH_SIZE = {
  wiki: [1092, 518],
  gutefrage: [1036, 490],
  mail: [1036, 462],
  google: [1008, 518],
  chatgpt: [1008, 476],
  youtube: [1008, 462],
  sheet: [1008, 476],
  dm: [980, 462],
  terminal: [980, 420],
  blog: [952, 462],
  vscode: [910, 476],
  receipt: [728, 476],
};

function kArchFootprint(archetype, secLen) {
  if (K_ARCH_SIZE[archetype]) return K_ARCH_SIZE[archetype];
  return [812, Math.max(448, secLen * 189)];
}

const K_LETTER_ANIMS = [
  "frontalSlam",
  "depthPop",
  "fromLeft3d",
  "fromRight3d",
  "fromTopFront",
  "fromBottomFront",
  "flipX3d",
  "turnY3d",
  "frontalSpin",
  "helix3d",
];

const kPick = (arr, r) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];
const kSign = (r) => (r < 0.5 ? -1 : 1);

function kShuffleDeck(items, songId, round, avoidFirst) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(kRand(songId, `deck_${round}`, i) * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (avoidFirst && arr.length > 1 && arr[0] === avoidFirst) {
    const tmp = arr[0];
    arr[0] = arr[1];
    arr[1] = tmp;
  }
  return arr;
}

/**
 * Splits lyrics into sections of 4..7 lines (or at long pauses / hooks) and assigns
 * a diverse GUI/print archetype via shuffled deck, plus palette, font style, 3D pose & letter animation.
 * @returns {{sections: KSection[], lineSection: Int32Array, repeatCount: Int32Array}}
 */
export function kBuildSections(lines, songId) {
  const n = lines.length;
  const lineSection = new Int32Array(n);
  const repeatCount = new Int32Array(n);
  const seen = new Map();
  const isRepeat = new Array(n).fill(false);
  for (let j = 0; j < n; j++) {
    const key = kNorm(lines[j].text);
    const c = key ? (seen.get(key) || 0) + 1 : 0;
    if (key) seen.set(key, c);
    repeatCount[j] = c;
    isRepeat[j] = c > 1;
  }

  /** @type {{from:number,to:number}[]} */
  const ranges = [];
  let from = 0;
  let target = 4 + Math.floor(kRand(songId, "len", 0) * 4);
  for (let j = 1; j <= n; j++) {
    let cut = j === n;
    if (!cut) {
      const count = j - from;
      cut =
        count >= target ||
        lines[j].t - lines[j - 1].end > 2.5 ||
        (isRepeat[j] && !isRepeat[j - 1] && count >= 2);
    }
    if (cut) {
      ranges.push({ from, to: j - 1 });
      from = j;
      target = 4 + Math.floor(kRand(songId, "len", ranges.length) * 4);
    }
  }

  /** @type {KSection[]} */
  const sections = [];
  let origin = { x: 0, y: 0, z: 0 };
  let prevRy = 0;
  let prevRx = 0;
  let prevLetterAnim = "";
  let prevPaletteId = "";
  let prevFontId = "";
  let prevUiTrans = "";
  let prevCamProfile = "";
  let deckRound = 0;
  let animRound = 0;
  let animDeck = kShuffleDeck(K_LETTER_ANIMS, songId, animRound++, null);

  const heroFirst = kShuffleDeck(K_HERO_WINDOWS, songId, 99, null);
  const restDeck = kShuffleDeck(
    K_CREATIVE_DECK.filter((x) => !K_HERO_WINDOWS.includes(x)),
    songId,
    deckRound++,
    null,
  );
  let deck = [];
  for (let i = 0; i < Math.max(heroFirst.length, restDeck.length); i++) {
    if (i < heroFirst.length) deck.push(heroFirst[i]);
    if (i < restDeck.length) deck.push(restDeck[i]);
  }
  let repeatIdx = 0;

  const ryPool = [-32, -22, -13, -6, 0, 6, 13, 22, 32];
  const rxPool = [-16, -10, -5, 0, 5, 10, 16];
  const rzPool = [-7, -3.5, 0, 0, 3.5, 7];
  /** @type {{cx:number,cy:number,cz:number,w:number,h:number}[]} */
  const boxes = [];

  ranges.forEach((r, s) => {
    let reps = 0;
    for (let j = r.from; j <= r.to; j++) {
      if (isRepeat[j]) reps++;
    }
    const prevArch = sections[s - 1]?.archetype;

    let archetype;
    if (s >= 2 && (reps >= 2 || isRepeat[r.from]) && kRand(songId, "repuse", s) < 0.45) {
      archetype = K_REPEAT_POOL[repeatIdx % K_REPEAT_POOL.length];
      repeatIdx++;
      if (archetype === prevArch) {
        archetype = K_REPEAT_POOL[repeatIdx % K_REPEAT_POOL.length];
        repeatIdx++;
      }
    } else {
      if (!deck.length) deck = kShuffleDeck(K_CREATIVE_DECK, songId, deckRound++, prevArch);
      archetype = deck.shift();
      if (archetype === prevArch && deck.length) {
        deck.push(archetype);
        archetype = deck.shift();
      }
    }

    let palette = kPick(K_PALETTES, kRand(songId, "pal", s));
    if (palette.id === prevPaletteId) {
      palette = kPick(K_PALETTES, kRand(songId, "pal2", s + 53));
    }
    prevPaletteId = palette.id;

    let fontStyle = kPick(K_FONT_STYLES, kRand(songId, "fst", s));
    if (fontStyle.id === prevFontId) {
      fontStyle = kPick(K_FONT_STYLES, kRand(songId, "fst2", s + 67));
    }
    prevFontId = fontStyle.id;

    const canUiSwap = s > 0 && archetype !== prevArch;
    const isUiTransition = canUiSwap && kRand(songId, "uiswap", s) < 0.55;
    let transition;
    if (isUiTransition) {
      transition = kPick(K_UI_TRANSITIONS, kRand(songId, "uitrans", s));
      if (transition === prevUiTrans) {
        transition = kPick(K_UI_TRANSITIONS, kRand(songId, "uitrans2", s + 89));
      }
      prevUiTrans = transition;
    } else {
      transition =
        s === 0
          ? "whipPan"
          : reps >= 2 || isRepeat[r.from]
            ? kRand(songId, "trrep", s) < 0.55
              ? "snapCut"
              : "diveZoom"
            : kPick(K_TRANSITIONS, kRand(songId, "trans", s));
    }

    const secLen = r.to - r.from + 1;
    const [cw, ch] = kArchFootprint(archetype, secLen);
    const axisX = kRand(songId, "axis", s) < 0.5;
    const sg = kSign(kRand(songId, "sgn", s));
    const zSign = kSign(kRand(songId, "z", s));
    const zm = kRand(songId, "zm", s);
    const ox = kRand(songId, "ox", s);
    const oy = kRand(songId, "oy", s);
    let cx = 0;
    let cy = 0;
    let cz = 0;

    if (s > 0 && isUiTransition) {
      const prevBox = boxes[s - 1];
      cx = prevBox.cx + (ox - 0.5) * 70;
      cy = prevBox.cy + (oy - 0.5) * 50;
      cz = Math.max(-260, Math.min(260, prevBox.cz + zSign * (18 + zm * 24)));
    } else if (s > 0) {
      const prevBox = boxes[s - 1];
      const pw = prevBox.w;
      const ph = prevBox.h;
      const gap = 45 + kRand(songId, "gap", s) * 45;
      const effSg = prevBox.cx > 1600 ? -1 : prevBox.cx < -1600 ? 1 : sg;
      const vDir = prevBox.cy > 1200 ? -1 : prevBox.cy < -1200 ? 1 : 1;
      let dxPx = 0;
      let dyPx = 0;
      let dzPx = 0;

      if (transition === "diveZoom") {
        dxPx = axisX ? effSg * ((pw + cw) * 0.42 + gap * 0.7) : effSg * (90 + ox * 130);
        dyPx = axisX ? vDir * (55 + oy * 110) : vDir * ((ph + ch) * 0.46 + gap * 0.7);
        dzPx = zSign * (95 + 45 * zm);
      } else if (transition === "pullBack" || (!axisX && transition === "tiltSwing")) {
        dxPx = effSg * ((pw + cw) * 0.38 + gap * 0.65);
        dyPx = vDir * ((ph + ch) * 0.38 + gap * 0.65);
        dzPx = zSign * (55 + 65 * zm);
      } else if (axisX) {
        dxPx = effSg * ((pw + cw) * 0.44 + gap * 0.75);
        dyPx = vDir * (45 + oy * 120);
        dzPx = zSign * (45 + 55 * zm);
      } else {
        dxPx = effSg * (70 + ox * 150);
        dyPx = vDir * ((ph + ch) * 0.46 + gap * 0.75);
        dzPx = zSign * (45 + 50 * zm);
      }

      dxPx = Math.max(-860, Math.min(860, dxPx));
      dyPx = Math.max(-540, Math.min(540, dyPx));
      const dist = Math.hypot(dxPx, dyPx);
      if (dist > 940) {
        const k = 940 / dist;
        dxPx *= k;
        dyPx *= k;
      }
      dzPx = Math.max(-140, Math.min(140, dzPx));

      cx = prevBox.cx + dxPx;
      cy = prevBox.cy + dyPx;
      cz = Math.max(-260, Math.min(260, prevBox.cz + dzPx));
    }

    boxes.push({ cx, cy, cz, w: cw, h: ch });
    origin = {
      x: cx / K_UNIT,
      y: cy / K_UNIT,
      z: cz / K_UNIT,
    };

    let ry = s === 0 ? (kRand(songId, "ry0", 0) - 0.5) * 8 : kPick(ryPool, kRand(songId, "ry", s));
    let rx = s === 0 ? (kRand(songId, "rx0", 0) - 0.5) * 5 : kPick(rxPool, kRand(songId, "rx", s));
    if (s > 0 && transition === "tiltSwing") {
      ry = sg * (22 + kRand(songId, "tsry", s) * 12);
      rx = zSign * (10 + kRand(songId, "tsrx", s) * 6);
    } else if (s > 0 && Math.abs(ry - prevRy) < 6 && Math.abs(rx - prevRx) < 4) {
      ry = kPick(ryPool, kRand(songId, "ry2", s + 31));
      rx = kPick(rxPool, kRand(songId, "rx2", s + 47));
    }
    if (s > 0) {
      if (Math.abs(ry - prevRy) > 36) ry = prevRy + Math.sign(ry - prevRy) * 36;
      if (Math.abs(rx - prevRx) > 18) rx = prevRx + Math.sign(rx - prevRx) * 18;
    }
    const rz = s === 0 ? 0 : kPick(rzPool, kRand(songId, "rzs", s));
    const hard =
      s > 0 &&
      (transition === "snapCut" ||
        Math.abs(ry - prevRy) >= 24 ||
        Math.abs(rx - prevRx) >= 12 ||
        archetype !== prevArch);
    prevRy = ry;
    prevRx = rx;

    if (!animDeck.length) {
      animDeck = kShuffleDeck(K_LETTER_ANIMS, songId, animRound++, prevLetterAnim);
    }
    let letterAnim = animDeck.shift();
    if (letterAnim === prevLetterAnim && animDeck.length) {
      animDeck.push(letterAnim);
      letterAnim = animDeck.shift();
    }
    prevLetterAnim = letterAnim;

    let camProfile;
    if (prevCamProfile !== "sideDepthClose" && kRand(songId, "camprf_sd", s) < 0.3) {
      camProfile = "sideDepthClose";
    } else {
      const others = K_CAM_PROFILES.filter((p) => p !== "sideDepthClose" && p !== prevCamProfile);
      camProfile = kPick(others, kRand(songId, "camprf", s));
    }
    prevCamProfile = camProfile;
    const camSide = kSign(kRand(songId, "camside", s));

    for (let j = r.from; j <= r.to; j++) lineSection[j] = s;
    sections.push({
      index: s,
      from: r.from,
      to: r.to,
      archetype,
      origin: { ...origin },
      rot: { rx, ry, rz },
      hard,
      transition,
      isUiTransition,
      camProfile,
      camSide,
      letterAnim,
      palette,
      fontStyle,
    });
  });

  return { sections, lineSection, repeatCount };
}

/**
 * Rotate v by rz about Z, then rx about X, then ry about Y (degrees).
 * Matches CSS transform order: "rotateY(ry) rotateX(rx) rotateZ(rz)".
 */
export function kRotate3(v, rx = 0, ry = 0, rz = 0) {
  const cz = Math.cos(rz * K_DEG), sz = Math.sin(rz * K_DEG);
  const cx = Math.cos(rx * K_DEG), sx = Math.sin(rx * K_DEG);
  const cy = Math.cos(ry * K_DEG), sy = Math.sin(ry * K_DEG);
  const x0 = v.x * cz - v.y * sz;
  const y0 = v.x * sz + v.y * cz;
  const z0 = v.z;
  const x1 = x0;
  const y1 = y0 * cx - z0 * sx;
  const z1 = y0 * sx + z0 * cx;
  return { x: x1 * cy + z1 * sy, y: y1, z: -x1 * sy + z1 * cy };
}

/** Legacy alias for 2-axis rotation. */
export const kRotate = (v, rx, ry) => kRotate3(v, rx, ry, 0);

/**
 * Formats a 3D camera pose as a primitive transform list so Chromium's C++ GPU Compositor
 * blends each primitive (translate3d / scale3d / rotate) linearly at native display refresh rate
 * without any JavaScript rAF loop or polar matrix-decomposition swing.
 * @param {number} W
 * @param {number} H
 * @param {KPose} pose
 */
export function kPoseTransform(W, H, pose) {
  const s = Math.max(0.35, pose.s);
  return `translate3d(${(W * 0.5).toFixed(1)}px,${(H * 0.5).toFixed(1)}px,0) scale3d(${s.toFixed(4)},${s.toFixed(4)},${s.toFixed(4)}) rotateZ(${(-pose.rz).toFixed(3)}deg) rotateX(${(-pose.rx).toFixed(3)}deg) rotateY(${(-pose.ry).toFixed(3)}deg) translate3d(${(-pose.x).toFixed(2)}px,${(-pose.y).toFixed(2)}px,${(-pose.z).toFixed(2)}px)`;
}

export const K_CAM_DUR = {
  glide: 920,
  pullBack: 1080,
  tiltSwing: 1020,
  diveZoom: 980,
  uiSwap: 820,
  punch: 760,
  line: 720,
  word: 640,
};

export const K_CAM_TRANSITIONS = {
  glide: `transform ${K_CAM_DUR.glide}ms cubic-bezier(0.32, 0.08, 0.16, 1)`,
  pullBack: `transform ${K_CAM_DUR.pullBack}ms cubic-bezier(0.36, 0.04, 0.18, 1)`,
  tiltSwing: `transform ${K_CAM_DUR.tiltSwing}ms cubic-bezier(0.34, 0.06, 0.16, 1)`,
  diveZoom: `transform ${K_CAM_DUR.diveZoom}ms cubic-bezier(0.28, 0.04, 0.14, 1)`,
  uiSwap: `transform ${K_CAM_DUR.uiSwap}ms cubic-bezier(0.28, 0.06, 0.16, 1)`,
  punch: `transform ${K_CAM_DUR.punch}ms cubic-bezier(0.26, 0.08, 0.14, 1)`,
  line: `transform ${K_CAM_DUR.line}ms cubic-bezier(0.34, 0.06, 0.18, 1)`,
  word: `transform ${K_CAM_DUR.word}ms cubic-bezier(0.36, 0.06, 0.2, 1)`,
};

class KSpring {
  constructor(x = 0) {
    this.x = x;
    this.v = 0;
    this.lead = x;
    this.target = x;
  }
  step(dt, k, c, leadRate) {
    this.lead += (this.target - this.lead) * Math.min(1, dt * leadRate);
    const a = k * (this.lead - this.x) - c * this.v;
    this.v += a * dt;
    this.x += this.v * dt;
  }
}

const K_AXES = ["x", "y", "z", "rx", "ry", "rz", "s"];
const K_POS_AXES = ["x", "y", "z"];
const K_ROT_AXES = ["rx", "ry", "rz"];

/**
 * Multi-tuned spring virtual camera:
 * - Position snaps cleanly with minimal ringing
 * - Rotation lags slightly for cinematic gimbal follow-through
 * - Supports velocity impulses and smooth idle drift
 */
export class KCamera {
  constructor() {
    /** @type {Record<string, KSpring>} */
    this.sp = {};
    for (const a of K_AXES) this.sp[a] = new KSpring(a === "s" ? 1 : 0);
    this.setTuning(false);
    this.time = 0;
  }
  setTuning(mode, energy = 0.35) {
    const m = mode === true ? "punch" : mode === false || !mode ? "glide" : mode;
    let z = 0.86;
    if (m === "punch") {
      this.kp = 42;
      this.kr = 30;
      this.ks = 36;
      z = 0.84;
      this.leadRate = 15;
    } else if (m === "diveZoom") {
      this.kp = 28;
      this.kr = 20;
      this.ks = 34;
      z = 0.85;
      this.leadRate = 12;
    } else if (m === "pullBack") {
      this.kp = 21;
      this.kr = 16;
      this.ks = 20;
      z = 0.88;
      this.leadRate = 9.5;
    } else if (m === "tiltSwing") {
      this.kp = 26;
      this.kr = 18;
      this.ks = 24;
      z = 0.83;
      this.leadRate = 11;
    } else if (m === "uiSwap") {
      this.kp = 34;
      this.kr = 24;
      this.ks = 30;
      z = 0.87;
      this.leadRate = 13;
    } else if (m === "smoothTrack") {
      this.kp = 13;
      this.kr = 11;
      this.ks = 12;
      z = 0.96;
      this.leadRate = 7.5;
    } else if (m === "flow" || m === "track") {
      const e = Math.min(1, Math.max(0, energy));
      this.kp = 18 + e * 20;
      this.kr = 13 + e * 16;
      this.ks = 16 + e * 18;
      z = 0.9 - e * 0.09;
      this.leadRate = 9 + e * 7;
    } else {
      // "glide"
      this.kp = 27;
      this.kr = 20;
      this.ks = 25;
      z = 0.86;
      this.leadRate = 11;
    }
    this.cp = 2 * z * Math.sqrt(this.kp);
    this.cr = 2 * z * Math.sqrt(this.kr);
    this.cs = 2 * z * Math.sqrt(this.ks);
  }
  /** @param {KPose} pose */
  setTarget(pose, mode = "glide", energy = 0.35) {
    this.setTuning(mode, energy);
    for (const a of K_AXES) this.sp[a].target = pose[a];
  }
  /** @param {Partial<KPose>} patch */
  nudgeTarget(patch) {
    for (const a of K_AXES) {
      if (patch[a] !== undefined) this.sp[a].target = patch[a];
    }
  }
  /** Add an instantaneous velocity kick (e.g. on emphasis words or hard cuts). */
  impulse(vel) {
    for (const a of K_AXES) {
      if (vel[a]) this.sp[a].v += vel[a];
    }
  }
  /** @param {KPose} pose */
  snap(pose) {
    for (const a of K_AXES) {
      this.sp[a].target = pose[a];
      this.sp[a].lead = pose[a];
      this.sp[a].x = pose[a];
      this.sp[a].v = 0;
    }
  }
  /** @returns {boolean} true while springs are still moving */
  update(dt) {
    const clamped = Math.min(0.05, Math.max(0, dt));
    this.time += clamped;
    let left = clamped;
    while (left > 1e-6) {
      const h = Math.min(1 / 120, left);
      for (const a of K_POS_AXES) this.sp[a].step(h, this.kp, this.cp, this.leadRate);
      for (const a of K_ROT_AXES) this.sp[a].step(h, this.kr, this.cr, this.leadRate);
      this.sp.s.step(h, this.ks, this.cs, this.leadRate);
      left -= h;
    }
    let settled = true;
    for (const a of K_AXES) {
      const p = this.sp[a];
      const vTol = a === "s" ? 0.0015 : 0.35;
      const xTol = a === "s" ? 0.0004 : 0.04;
      if (Math.abs(p.v) >= vTol || Math.abs(p.target - p.x) >= xTol || Math.abs(p.target - p.lead) >= xTol) {
        settled = false;
      }
    }
    if (settled) {
      for (const a of K_AXES) {
        this.sp[a].x = this.sp[a].target;
        this.sp[a].lead = this.sp[a].target;
        this.sp[a].v = 0;
      }
      return false;
    }
    return true;
  }
  clone() {
    const c = new KCamera();
    c.kp = this.kp;
    c.cp = this.cp;
    c.kr = this.kr;
    c.cr = this.cr;
    c.ks = this.ks;
    c.cs = this.cs;
    c.leadRate = this.leadRate;
    c.time = this.time;
    for (const a of K_AXES) {
      const src = this.sp[a];
      const dst = c.sp[a];
      dst.x = src.x;
      dst.v = src.v;
      dst.lead = src.lead;
      dst.target = src.target;
    }
    return c;
  }
  advance(sec) {
    let left = Math.max(0, Math.min(3.5, sec));
    let moving = true;
    while (left > 1e-6) {
      const h = Math.min(1 / 60, left);
      if (moving) {
        moving = this.update(h);
      } else {
        this.time += h;
      }
      left -= h;
    }
    return moving;
  }
  pose(driftAmt = 0, pushZoom = 0) {
    const p = this.sp;
    const t = this.time;
    const dx = driftAmt * (Math.sin(t * 0.95) * 6 + Math.cos(t * 0.48) * 3);
    const dy = driftAmt * (Math.cos(t * 0.78) * 4.5);
    const drx = driftAmt * (Math.sin(t * 0.62) * 1.1);
    const dry = driftAmt * (Math.cos(t * 0.54) * 1.5);
    const drz = driftAmt * (Math.sin(t * 0.46) * 0.85);
    return {
      x: p.x.x + dx,
      y: p.y.x + dy,
      z: p.z.x,
      rx: p.rx.x + drx,
      ry: p.ry.x + dry,
      rz: p.rz.x + drz,
      s: Math.max(0.35, p.s.x + pushZoom),
    };
  }
  bake(W, H, opts = {}) {
    const {
      minSec = 1.6,
      maxSec = 2.6,
      fps = 20,
      driftAmt = 0.55,
      pushZoomRate = 0.025,
    } = opts;
    const sim = this.clone();
    const dt = 1 / fps;
    const keyframes = [{ transform: kPoseTransform(W, H, sim.pose(driftAmt, 0)) }];
    let t = 0;
    let moving = true;
    while (t < maxSec - 1e-6) {
      const step = Math.min(dt, maxSec - t);
      if (moving) {
        moving = sim.update(step);
      } else {
        sim.time += step;
      }
      t += step;
      keyframes.push({ transform: kPoseTransform(W, H, sim.pose(driftAmt, pushZoomRate * t)) });
      if (!moving && t >= minSec) break;
    }
    return { keyframes, durationMs: Math.round(t * 1000) };
  }
  transform(W, H, driftAmt = 1, pushZoom = 0) {
    const p = this.sp;
    const t = this.time;
    const dx = driftAmt * (Math.sin(t * 0.78) * 4.5 + Math.cos(t * 0.39) * 2);
    const dy = driftAmt * (Math.cos(t * 0.64) * 3.5);
    const drx = driftAmt * (Math.sin(t * 0.52) * 0.9);
    const dry = driftAmt * (Math.cos(t * 0.46) * 1.2);
    const drz = driftAmt * (Math.sin(t * 0.41) * 0.6);
    const s = Math.max(0.35, p.s.x + pushZoom);

    const az = -(p.rz.x + drz) * K_DEG;
    const ax = -(p.rx.x + drx) * K_DEG;
    const ay = -(p.ry.x + dry) * K_DEG;
    const cz = Math.cos(az), sz = Math.sin(az);
    const cx = Math.cos(ax), sx = Math.sin(ax);
    const cy = Math.cos(ay), sy = Math.sin(ay);

    // A = Rz(az) * Rx(ax)
    const a00 = cz, a01 = -sz * cx, a02 = sz * sx;
    const a10 = sz, a11 = cz * cx, a12 = -cz * sx;
    const a21 = sx, a22 = cx;

    // M = s * (A * Ry(ay))
    const m00 = (a00 * cy - a02 * sy) * s, m01 = a01 * s, m02 = (a00 * sy + a02 * cy) * s;
    const m10 = (a10 * cy - a12 * sy) * s, m11 = a11 * s, m12 = (a10 * sy + a12 * cy) * s;
    const m20 = (-a22 * sy) * s, m21 = a21 * s, m22 = (a22 * cy) * s;

    const wx = p.x.x, wy = p.y.x, wz = p.z.x;
    const tx = W * 0.5 + dx - (m00 * wx + m01 * wy + m02 * wz);
    const ty = H * 0.5 + dy - (m10 * wx + m11 * wy + m12 * wz);
    const tz = -(m20 * wx + m21 * wy + m22 * wz);

    return `matrix3d(${m00.toFixed(6)},${m10.toFixed(6)},${m20.toFixed(6)},0,${m01.toFixed(6)},${m11.toFixed(6)},${m21.toFixed(6)},0,${m02.toFixed(6)},${m12.toFixed(6)},${m22.toFixed(6)},0,${tx.toFixed(2)},${ty.toFixed(2)},${tz.toFixed(2)},1)`;
  }
  screenSpeed(W, H) {
    const p = this.sp;
    const s = Math.abs(p.s.x);
    const sx = Math.abs(p.x.v) * s + Math.abs(p.ry.v) * K_DEG * W * 0.48 + Math.abs(p.rz.v) * K_DEG * W * 0.22;
    const sy = Math.abs(p.y.v) * s + Math.abs(p.rx.v) * K_DEG * H * 0.48;
    return { sx, sy };
  }
}

let kBlurUid = 0;
export const kNextUid = () => ++kBlurUid;

/** Directional SVG motion blur reserved for fast section whip-pans. */
export class KMotionBlur {
  constructor(doc, parent, uid) {
    const NS = "http://www.w3.org/2000/svg";
    this.id = `kv-k-mb-${uid}`;
    this.svg = doc.createElementNS(NS, "svg");
    this.svg.setAttribute("width", "0");
    this.svg.setAttribute("height", "0");
    this.svg.setAttribute("aria-hidden", "true");
    this.svg.style.cssText = "position:absolute;width:0;height:0;pointer-events:none";
    const f = doc.createElementNS(NS, "filter");
    f.setAttribute("id", this.id);
    f.setAttribute("x", "-6%");
    f.setAttribute("y", "-6%");
    f.setAttribute("width", "112%");
    f.setAttribute("height", "112%");
    f.setAttribute("color-interpolation-filters", "sRGB");
    this.gauss = doc.createElementNS(NS, "feGaussianBlur");
    this.gauss.setAttribute("stdDeviation", "0 0");
    f.append(this.gauss);
    this.svg.append(f);
    parent.append(this.svg);
    this.on = false;
    this.last = "";
    this.bx = 0;
    this.by = 0;
    this.offTicks = 0;
  }
  reset(target) {
    this.bx = 0;
    this.by = 0;
    this.offTicks = 0;
    if (this.on) {
      target.style.filter = "none";
      this.on = false;
    }
  }
  apply(target, sx, sy) {
    const tx = Math.min(3.5, sx * 0.0009);
    const ty = Math.min(3.5, sy * 0.0009);
    this.bx += (tx - this.bx) * 0.4;
    this.by += (ty - this.by) * 0.4;
    const dx = Math.round(this.bx * 2) / 2;
    const dy = Math.round(this.by * 2) / 2;
    if (Math.max(dx, dy) < 2.8) {
      this.bx *= 0.5;
      this.by *= 0.5;
      if (this.on) {
        this.offTicks++;
        if (this.offTicks >= 1) {
          target.style.filter = "none";
          this.on = false;
          this.offTicks = 0;
        }
      }
      return;
    }
    this.offTicks = 0;
    const v = `${dx} ${dy}`;
    if (v !== this.last) {
      this.gauss.setAttribute("stdDeviation", v);
      this.last = v;
    }
    if (!this.on) {
      target.style.filter = `url(#${this.id})`;
      this.on = true;
    }
  }
  destroy() {
    this.svg.remove();
  }
}

function kStartsWithUpper(text) {
  const cleaned = String(text || "").replace(/^[\s"'„“‚‘«»‹›—–\-….,!?;:]+/, "");
  if (!cleaned) return true;
  return /^\p{Lu}/u.test(cleaned);
}

/** Merges lines that don't start with an uppercase letter into the previous paragraph (bounded by gap & length). */
export function kMergeContinuationLines(rawLines) {
  const merged = [];
  const wordMap = [];

  for (let i = 0; i < rawLines.length; i++) {
    const raw = rawLines[i];
    if (!raw || !raw.words?.length) continue;
    const prev = merged[merged.length - 1];
    const gap = prev ? raw.t - prev.end : Infinity;
    const canMerge =
      prev &&
      !kStartsWithUpper(raw.text) &&
      gap <= 2.5 &&
      prev.words.length + raw.words.length <= 24;

    if (canMerge) {
      prev.text = `${prev.text} ${raw.text}`.trim();
      prev.end = Math.max(prev.end, raw.end);
      prev.timed = Boolean(prev.timed && raw.timed);
      prev._parts.push(raw);
      for (let k = 0; k < raw.words.length; k++) {
        const w = raw.words[k];
        const mk = prev.words.length;
        prev.words.push(w);
        wordMap[w.i] = { line: merged.length - 1, k: mk };
      }
    } else {
      const idx = merged.length;
      const lineObj = {
        t: raw.t,
        end: raw.end,
        text: raw.text,
        words: raw.words.slice(),
        timed: Boolean(raw.timed),
        _parts: [raw],
      };
      merged.push(lineObj);
      for (let k = 0; k < raw.words.length; k++) {
        const w = raw.words[k];
        wordMap[w.i] = { line: idx, k };
      }
    }
  }

  return { lines: merged, wordMap };
}

/** Start times (s) for the words of a line that has no word timestamps (character-length interpolation). */
export function kCharSchedule(line) {
  if (line?._parts?.length > 1) {
    return line._parts.flatMap((part) => kCharSchedule(part));
  }
  const toks = line.words.map((w) => w.text);
  const wt = toks.map((x) => x.length + 1 + (/[,.!?;:]$/.test(x) ? 2 : 0));
  const sum = wt.reduce((a, b) => a + b, 0) || 1;
  const lineDur = Math.max(0.25, (line.end || line.t + 1.5) - line.t);
  const sing = Math.min(lineDur * 0.9, sum * 0.085 + 0.2);
  let acc = 0;
  return wt.map((w) => {
    const t = line.t + (sing * acc) / sum;
    acc += w;
    return t;
  });
}

/**
 * Detects elongated / sustained ("lang gezogene") words via duration, duration-per-char,
 * repeated letters (e.g. "sooo", "jaaa"), or phrase-end sustain in untimed lines.
 */
export function kIsHeldWord(word, line, idx) {
  if (!word) return false;
  const text = String(word.text || "");
  const bare = text.replace(/[^\p{L}\p{N}]/gu, "");
  const bareLen = Math.max(1, bare.length);
  const dur = Number(word.dur) || 0;

  if (dur >= 0.62) return true;
  if (dur >= 0.44 && dur / bareLen >= 0.105) return true;
  if (/(.)\1{2,}/iu.test(bare)) return true;
  if (/[~…]$|\.{3}$/.test(text)) return true;

  if (line && !line.timed && line.words?.length) {
    const lineDur = Math.max(0, (line.end || 0) - (line.t || 0));
    const avgWordDur = lineDur / line.words.length;
    if (idx === line.words.length - 1 && lineDur >= 2.1 && avgWordDur >= 0.65 && bareLen >= 2) {
      return true;
    }
  }
  return false;
}

export function kIsEmphasis(word, songId) {
  const bareLen = word.text.replace(/[^\p{L}\p{N}]/gu, "").length;
  return /[!?]$/.test(word.text) || bareLen >= 7 || word.dur > 0.55 || kRand(songId, "emph", word.i) < 0.2;
}
