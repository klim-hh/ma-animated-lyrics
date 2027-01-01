// Animated lyrics: keeps time, draws the page around the styles and holds the settings.
// Where the song comes from is up to the player it is given, see main.js.
import { icon } from "./icons.js";
import { qrSvg } from "./qr.js";
import { fonts, STYLES as PLAIN } from "./styles.js";
import { DEEP } from "./styles-3d.js";
import { PC } from "./styles-pc.js";
import { KINETIC } from "./styles-kinetic.js";
import { MORE_3D, MORE_LINES, MORE_SCENES, MORE_WORDS } from "./styles-more.js";
import { WAVE_COLORS, createDirector } from "./choreo.js";
import { LANG, T } from "./texts.js";

const OUT = "cubic-bezier(.16,1,.3,1)";
const LEAD = 0.12; // animations start a touch early so they land on the word
export const prefs = { style: "auto", color: "cover", font: "mix", offset: 0 };

const name = (x) => x.name[LANG] ?? x.name;

// which of the plain styles show single words and which whole lines; the others are scenes
const WORDS = ["stack", "symbols", "frames", "roller", "sticker", "kick", "outlines", "relief", "bubbles", "speed", "lens", "lens-symbols", "twist", "orbit"];
const LINES = ["focus", "stamp", "accordion", "flaps", "slope", "ride", "poster", "tiles", "bend", "ticker"];
const GROUPS = [
  { id: "3d", name: "3D", styles: [...DEEP, ...MORE_3D].map((s) => ({ ...s, deep: true })) },
  { id: "words", name: { en: "Single words", de: "Einzelne Wörter" }, styles: [...PLAIN.filter((s) => WORDS.includes(s.id)), ...MORE_WORDS] },
  { id: "lines", name: { en: "Whole lines", de: "Ganze Zeilen" }, styles: [...PLAIN.filter((s) => LINES.includes(s.id)), ...MORE_LINES] },
  { id: "scenes", name: { en: "Scenes", de: "Szenen" }, styles: [...PC, ...KINETIC, ...MORE_SCENES, ...PLAIN.filter((s) => !WORDS.includes(s.id) && !LINES.includes(s.id))] },
];
const STYLES = GROUPS.flatMap((g) => g.styles.map((s) => ({ ...s, group: g.id })));
// "auto" and "wave" mix all styles by wave shape, "auto-<group>" only those of one group
const isAuto = () => prefs.style === "auto" || prefs.style === "wave" || prefs.style.startsWith("auto-");
const groupOf = (id) => GROUPS.find((g) => id === `auto-${g.id}` || g.styles.some((s) => s.id === id));

// "mix": the 3D styles take another one for every line, the others keep their own
const FACES = [
  { id: "round", name: { en: "Round", de: "Rund" }, family: '"KV Outfit", sans-serif', wt: 800 },
  { id: "poster", name: { en: "Poster", de: "Plakat" }, family: '"KV Archivo", sans-serif', wt: 900, stretch: "extra-condensed", up: true, k: 1.25, ls: "0" },
  { id: "retro", name: "Retro", family: '"Cooper Black", "Bookman Old Style", "URW Bookman", Rockwell, Georgia, serif', wt: 700 },
  { id: "wide", name: { en: "Wide", de: "Breit" }, family: '"KV Archivo", sans-serif', wt: 900, stretch: "expanded", k: 0.92 },
  { id: "handwriting", name: { en: "Handwriting", de: "Schreibschrift" }, family: '"Segoe Script", "Snell Roundhand", "Brush Script MT", Z003, cursive', wt: 700, ls: "0" },
  { id: "tech", name: { en: "Tech", de: "Technik" }, family: '"KV Tech", sans-serif', wt: 700, up: true },
  { id: "elegant", name: { en: "Elegant", de: "Edel" }, family: '"KV Bodoni", serif', wt: 800, k: 1.08 },
  { id: "typewriter", name: { en: "Typewriter", de: "Schreibmaschine" }, family: '"Courier New", "Nimbus Mono PS", monospace', wt: 700, ls: "-.06em" },
];

/* ---------- lyrics ---------- */

const syllables = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüàâéèêëïîôûùаеёиоуыэюя]+/g) || []).length);

function parseLyrics(lrc, duration = 0) {
  const raw = [];
  for (const row of (lrc || "").split("\n")) {
    const m = row.match(/^\s*\[(\d+):(\d+(?:[.:]\d+)?)\]\s*(.*)$/);
    if (m) raw.push({ t: +m[1] * 60 + parseFloat(m[2].replace(":", ".")), text: m[3].replace(/[♪♫]/g, " ").replace(/\s+/g, " ").trim() });
  }
  raw.sort((a, b) => a.t - b.t);
  const rows = [];
  for (const r of raw) {
    const last = rows.at(-1);
    if (last && r.t - last.t < 0.15) last.text = `${last.text} ${r.text}`.trim();
    else rows.push(r);
  }
  const lines = [];
  const words = [];
  rows.forEach((r, i) => {
    if (!r.text) return;
    const end = rows[i + 1]?.t ?? Math.max(r.t + 5, Math.min(duration || 0, r.t + 8));
    const toks = r.text.split(" ");
    const w = toks.map((x) => syllables(x) + (/[,.!?;:]$/.test(x) ? 0.6 : 0) + 0.25);
    const sum = w.reduce((a, b) => a + b, 0);
    // LRC only times whole lines: spread the words by syllables, long lines get a pause at the end
    const sing = Math.min((end - r.t) * 0.92, sum * 0.42 + 0.3);
    let acc = 0;
    const timed = toks.map((x, k) => {
      const t = r.t + (sing * acc) / sum;
      acc += w[k];
      return { text: x, t };
    });
    // Long lines become two or three phrases, broken after a comma where possible.
    const parts = Math.ceil(toks.length / 7);
    let from = 0;
    for (let p = 1; p <= parts; p++) {
      let to = p === parts ? toks.length : Math.round((toks.length * p) / parts);
      if (p < parts) for (const o of [0, -1, 1, -2]) if (to + o - from > 1 && /[,.!?;:)]$/.test(toks[to + o - 1])) { to += o; break; }
      const set = timed.slice(from, to);
      if (!set.length) continue;
      const li = lines.length;
      const first = words.length;
      set.forEach((x, k) => words.push({ ...x, line: li, k, n: set.length, first, i: first + k }));
      lines.push({ t: set[0].t, end: timed[to]?.t ?? Math.min(end, r.t + sing + 2.5), text: set.map((x) => x.text).join(" "), words: words.slice(first) });
      from = to;
    }
  });
  words.forEach((x, i) => (x.dur = Math.max(0.12, Math.min(lines[x.line].end, words[i + 1]?.t ?? 1e9) - x.t)));
  return { lines, words };
}

function parseWordLines(wordLines, duration = 0) {
  const sortedRows = (wordLines || []).slice().sort((a, b) => (a.t || 0) - (b.t || 0));
  const lines = [];
  const words = [];
  sortedRows.forEach((row, idx) => {
    const timed = (row.words || []).filter((w) => w.text?.trim()).slice().sort((a, b) => (a.t || 0) - (b.t || 0));
    if (!timed.length) return;
    const nextStart = sortedRows[idx + 1]?.t ?? Math.max(row.end || row.t + 5, duration || 0);
    const parts = Math.ceil(timed.length / 7);
    let from = 0;
    for (let p = 1; p <= parts; p++) {
      let to = p === parts ? timed.length : Math.round((timed.length * p) / parts);
      if (p < parts) for (const o of [0, -1, 1, -2]) if (to + o - from > 1 && /[,.!?;:)]$/.test(timed[to + o - 1].text)) { to += o; break; }
      const set = timed.slice(from, to);
      if (!set.length) continue;
      const li = lines.length;
      const first = words.length;
      set.forEach((x, k) => {
        const prev = words.at(-1);
        const safeT = Math.max(0, prev && (x.t || 0) < prev.t ? prev.t : (x.t || 0));
        words.push({ text: x.text, t: safeT, end: Math.max(safeT + 0.08, x.end || safeT + 0.25), line: li, k, n: set.length, first, i: first + k });
      });
      const lastWord = words.at(-1);
      const lineStart = words[first].t;
      const end = timed[to]?.t ?? Math.min(Math.max(row.end || lastWord.end, lastWord.t + 0.4), Math.max(lineStart + 0.3, nextStart));
      lines.push({ t: lineStart, end: Math.max(lineStart + 0.3, end), text: set.map((x) => x.text).join(" "), words: words.slice(first) });
      from = to;
    }
  });
  words.forEach((x, i) => {
    const nextT = Math.min(lines[x.line].end, words[i + 1]?.t ?? 1e9);
    const rawEnd = x.end && x.end > x.t ? Math.min(x.end, nextT) : nextT;
    x.dur = Math.max(0.12, rawEnd - x.t);
  });
  return { lines, words };
}

/* ---------- small helpers handed to the styles ---------- */

const ICONS = [
  [/^(star|stars|stern|sterne|sternen)$/, "star"], [/^(love|heart|hearts|liebe|liebst|lieb|herz|herzen)$/, "heart"],
  [/^(rain|raining|regen)$/, "weather-pouring"], [/^(sun|sunshine|sonne|sommer|summer)$/, "white-balance-sunny"],
  [/^(moon|night|tonight|mond|nacht|nights|nächte)$/, "moon-waning-crescent"], [/^(fire|burn|burning|feuer|brennt|brennen|flame|flames)$/, "fire"],
  [/^(music|song|songs|musik|lied|lieder|sing|singing|singen|melody)$/, "music"], [/^(eye|eyes|auge|augen|see|sehen|look)$/, "eye"],
  [/^(city|town|street|streets|stadt|straße|straßen)$/, "city"], [/^(home|house|haus|zuhause|heim)$/, "home"],
  [/^(dance|dancing|tanzen|tanz|tanzt|party|disco)$/, "dance-ballroom"], [/^(money|geld|cash|gold)$/, "cash"],
  [/^(car|drive|driving|auto|fahren)$/, "car-sports"], [/^(phone|call|telefon|ruf)$/, "phone"],
  [/^(sky|cloud|clouds|himmel|wolken|wolke)$/, "cloud"], [/^(water|sea|ocean|river|wasser|meer|see|wave|waves)$/, "waves"],
  [/^(world|earth|welt|erde)$/, "earth"], [/^(time|clock|zeit|uhr)$/, "clock-outline"],
  [/^(light|lights|licht|lichter|electric|power)$/, "flash"], [/^(fly|flying|fliegen|flieg|wings|flügel)$/, "bird"],
  [/^(king|queen|könig|königin|crown)$/, "crown"], [/^(flower|flowers|rose|roses|blume|blumen|rosen)$/, "flower"],
  [/^(snow|cold|winter|schnee|kalt|ice|eis)$/, "snowflake"], [/^(cry|tears|crying|tränen|weinen)$/, "water"],
  [/^(run|running|laufen|lauf|renn)$/, "run-fast"], [/^(drink|wine|wein|beer|bier|champagne)$/, "glass-wine"],
  [/^(angel|engel|heaven)$/, "cloud"], [/^(baby|kiss|kissing|kuss|küss)$/, "heart"],
];
const bare = (t) => t.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

const ruler = document.createElement("canvas").getContext("2d");
function measure(text, wt = 800, family = "KV Outfit", stretch = "normal") {
  ruler.font = `${wt} 100px ${fonts(family)}`;
  if ("fontStretch" in ruler) ruler.fontStretch = stretch;
  return Math.max(0.2, ruler.measureText(text).width / 100);
}

class Scene {
  constructor(app, style) {
    this.app = app;
    this.deep = !!style.deep;
    this.base = FACES.find((f) => f.id === prefs.font);
    this.words = app.words;
    this.lines = app.lines;
    this.song = app.song;
    this.jump = true;
    this.root = this.el("div", "kv-root", app.stage);
    if (this.deep) this.root.classList.add("kv-deep");
    else if (this.base) this.root.style.cssText = `font-family:${this.base.family};font-stretch:${this.base.stretch || "normal"}`;
    this.resize();
    this.timers = new Set();
    this.api = style.make(this);
  }
  resize() {
    this.W = this.app.stage.clientWidth;
    this.H = this.app.stage.clientHeight;
    this.u = Math.max(this.H / 9 < this.W / 16 ? this.H / 9 : this.W / 16, Math.min(this.W / 9, this.H / 12));
    this.vw = this.W / this.u;
    this.vh = this.H / this.u;
    this.mw = this.vw * 0.88;
    this.root.style.fontSize = `${this.u}px`; // 1em = 1 unit at root level
  }
  step(i, jump) {
    this.jump = jump;
    this.root.classList.toggle("kv-jump", jump);
    if (this.app.many && !this.deep) {
      const l = this.words[i].line;
      for (const [k, v] of [["--a", this.tone(l)], ["--b", this.tone(l + 1)], ["--c", `color-mix(in srgb, ${this.tone(l + 3)} 60%, var(--fg))`]]) this.root.style.setProperty(k, v);
    }
    this.api.step(i);
    if (jump) {
      this.root.offsetWidth;
      this.root.classList.remove("kv-jump");
    }
  }
  close() {
    this.root.classList.add("kv-gone");
    setTimeout(() => {
      this.timers.forEach(clearTimeout);
      cancelAnimationFrame(this.raf);
      this.api?.destroy?.();
      this.root.remove();
    }, 380);
  }
  el(tag, cls, parent, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    parent?.append(e);
    return e;
  }
  later(fn, ms) {
    if (this.jump) return void fn();
    const id = setTimeout(() => (this.timers.delete(id), fn()), ms);
    this.timers.add(id);
  }
  // one of the six colors, counted on and on
  tone(n) {
    return `var(--t${((n % 6) + 6) % 6})`;
  }
  // the typeface of a line
  face(n) {
    return this.base || FACES[(n + this.app.dice) % FACES.length];
  }
  // for boards and boxes: only the typefaces that stay legible in capitals
  plain(n) {
    return [FACES[0], FACES[1], FACES[5], FACES[7]][(n + this.app.dice) % 4];
  }
  // font size in units so that the text stays inside `max` units
  fs(text, size, { wt = 800, family = this.base?.family, stretch = this.base?.stretch, max = this.mw } = {}) {
    return Math.min(size, max / measure(text, wt, family, stretch));
  }
  // absolutely placed word; e.t is the inner element that carries the text
  word(w, { size = 2.4, wt = 800, up = false, icon = false, letters = false, max = this.mw, family = this.base?.family, stretch = this.base?.stretch } = {}) {
    const text = up ? w.text.toUpperCase() : w.text;
    const ic = icon && this.icon(w);
    const e = this.el("div", "kv-w");
    e.size = this.fs(text, size, { wt, family, stretch, max: ic ? max * 0.72 : max });
    e.style.fontSize = `${e.size * this.u}px`;
    e.style.fontWeight = wt;
    if (family) e.style.fontFamily = fonts(family);
    if (stretch) e.style.fontStretch = stretch;
    e.t = this.el("span", "kv-t", e, letters ? null : text);
    e.wide = measure(text, wt, family, stretch) * e.size;
    if (letters) this.split(e.t, text);
    if (ic) e.t[w.i % 2 ? "append" : "prepend"](ic);
    return e;
  }
  split(parent, text) {
    parent.ls = [...text].map((c) => this.el("span", "kv-l", parent, c));
    return parent.ls;
  }
  icon(w) {
    const hit = ICONS.find(([re]) => re.test(bare(w.text)));
    if (!hit) return null;
    return icon(hit[1], "kv-ico");
  }
  pose(e, p, ms = 450, ease = OUT, delay = 0) {
    const q = { x: 0, y: 0, z: 0, r: 0, rx: 0, ry: 0, k: 0, s: 1, sx: 1, sy: 1, o: 1, b: 0, ...p };
    e._p = p;
    const u = this.u;
    e.style.transition = !ms || this.jump ? "none" : `transform ${ms}ms ${ease} ${delay}ms, opacity ${ms * 0.5}ms ease ${delay}ms, filter ${ms}ms ease ${delay}ms, color ${ms}ms ease ${delay}ms`;
    e.style.transform = `translate(-50%,-50%) translate3d(${q.x * u}px,${q.y * u}px,${q.z * u}px) rotate(${q.r}deg) rotateX(${q.rx}deg) rotateY(${q.ry}deg) skewX(${q.k}deg) scale(${q.s * q.sx},${q.s * q.sy})`;
    e.style.opacity = q.o;
    e.style.filter = q.b ? `blur(${q.b * u}px)` : "none";
    if (p.c) e.style.color = `var(${p.c})`;
  }
  enter(e, from, to, ms, ease, delay) {
    this.pose(e, { ...to, ...from }, 0);
    e.offsetWidth;
    this.pose(e, to, ms, ease, delay);
  }
  anim(e, frames, opts) {
    const a = e.animate(frames, { duration: 450, easing: OUT, fill: "both", ...(typeof opts === "number" ? { duration: opts } : opts) });
    if (this.jump && a.effect.getComputedTiming().iterations !== Infinity) a.finish();
    return a;
  }
  // scale and move a free-size layer so that `focus` sits in the middle of the stage
  camera(cam, focus, { max = 1, fw = 0.86, fh = 0.8, r = 0, ms = 700, ease = OUT, dx = 0, dy = 0 } = {}) {
    const boxes = [].concat(focus);
    let l = 1e9, t = 1e9, rr = -1e9, b = -1e9;
    for (const n of boxes) {
      let x = 0, y = 0, m = n;
      while (m && m !== cam) { x += m.offsetLeft; y += m.offsetTop; m = m.offsetParent; }
      l = Math.min(l, x); t = Math.min(t, y);
      rr = Math.max(rr, x + n.offsetWidth); b = Math.max(b, y + n.offsetHeight);
    }
    const s = Math.min(max, (this.W * fw) / (rr - l), (this.H * fh) / (b - t));
    cam.style.transition = this.jump ? "none" : `transform ${ms}ms ${ease}, opacity 350ms ease, filter ${ms}ms ease`;
    cam.style.transform = `translate(${this.W / 2 + dx * this.u}px,${this.H / 2 + dy * this.u}px) rotate(${r}deg) scale(${s}) translate(${-(l + rr) / 2}px,${-(t + b) / 2}px)`;
  }
  leave(e, frames = [{ opacity: 1 }, { opacity: 0, filter: `blur(${this.u * 0.15}px)` }], ms = 320) {
    this.anim(e, frames, { duration: ms, easing: "ease-in", fill: "forwards" });
    this.later(() => e.remove(), ms + 20);
  }
  // particle layer: draw(ctx, dt, w, h) runs every frame
  canvas(draw) {
    const c = this.el("canvas", "", this.root);
    const d = Math.min(1.5, devicePixelRatio || 1);
    c.width = this.W * d;
    c.height = this.H * d;
    const ctx = c.getContext("2d");
    ctx.scale(d, d);
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, this.W, this.H);
      draw(ctx, dt, this.W, this.H);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    return c;
  }
  css(name) {
    return getComputedStyle(this.app.host).getPropertyValue(name).trim();
  }
}

/* ---------- colours ---------- */

const PALETTES = {
  vivid: { a: "#ff4d6d", b: "#ffc400", c: "#b9b1e0", bg: "#0d0722", fg: "#ffffff", on: "#14060c", t: ["#ff4d6d", "#ffc400", "#2ee6a6", "#29b6ff", "#a66bff", "#ff6ad5"] },
  neon: { a: "#39ff14", b: "#00f0ff", c: "#8f96b8", bg: "#040407", fg: "#ffffff", on: "#050805", t: ["#39ff14", "#00f0ff", "#ff2bd6", "#faff00", "#ff5e1a", "#8f6bff"] },
  orange: { a: "#ff6b1a", b: "#ffb357", c: "#8d93b3", bg: "#0a0b10", fg: "#f3f1ec", on: "#1a0c04", t: ["#ff6b1a", "#ffd23f", "#ff4f8b", "#37e0c8", "#9583ff", "#ffb357"] },
  paper: { a: "#f23a08", b: "#ffb066", c: "#a77d18", bg: "#fdfaf5", fg: "#2a211c", on: "#a81f00", t: ["#f23a08", "#c2185b", "#00838f", "#5e35b1", "#2e7d32", "#c96a00"], ton: "#ffffff" },
  ...WAVE_COLORS,
};
const COLORS = ["cover", "vivid", "neon", "orange", "paper", "wave", "sunset", "ocean", "cyber"];

function hueOf([r, g, b]) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 14) return null;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function fromCover(p) {
  if (!p) return PALETTES.orange;
  const hs = [p.primary, p.accent, p.on_dark, p.background_dark].filter(Boolean).map(hueOf).filter((h) => h != null);
  if (!hs.length) return { a: "#ffffff", b: "#c9ccd6", c: "#8e93a3", bg: "#0b0c10", fg: "#f3f1ec", on: "#14151b", t: PALETTES.orange.t };
  const h = hs[0];
  let h2 = hs.find((x) => Math.abs(((x - h + 540) % 360) - 180) > 28);
  if (h2 == null) h2 = (h + 42) % 360;
  // six tones for the 3D styles: the cover first, then what goes well with it
  const t = [h, h2, h + 180, h2 + 45, h - 50, h2 + 160].map((x, n) => `hsl(${Math.round((x + 720) % 360)} ${n % 2 ? 94 : 96}% ${n % 2 ? 70 : 65}%)`);
  return { t, a: `hsl(${h} 96% 68%)`, b: `hsl(${h2} 92% 78%)`, c: `hsl(${(h2 + 18) % 360} 34% 62%)`, bg: `hsl(${h} 38% 6%)`, fg: "#f6f3ee", on: `hsl(${h} 70% 13%)` };
}

/* ---------- app ---------- */

// player: now() gives { song, position, playing }, lyrics(song) gives { plain, synced, palette }, cover(song) gives an address.
// mount: where the page goes. save: keeps the settings. onClose: only where the page can be closed.
export class App {
  constructor({ player, save, mount = document.body, onClose, cast, tv = false }) {
    this.player = player;
    this.save = save;
    this.mount = mount;
    this.onClose = onClose;
    this.cast = cast;
    this.tv = tv;
    if (!COLORS.includes(prefs.color)) prefs.color = "cover";
    const h = (this.host = document.createElement("div"));
    h.id = "animated-lyrics";
    if (this.tv) h.classList.add("kv-tv");
    h.innerHTML = `<div class="kv-glow"></div><div class="kv-shade"></div><div class="kv-stage"></div><div class="kv-rest"></div>
      <div class="kv-ui kv-top"><div class="kv-song"></div><div class="kv-tools">
        <button class="kv-btn" data-a="font" title="${T.changeFont}"></button>
        <button class="kv-btn" data-a="color" title="${T.change}"></button>
        <div class="kv-off" title="${T.timing}"><button class="kv-btn" data-a="less" aria-label="${T.later}">−</button><output></output><button class="kv-btn" data-a="more" aria-label="${T.earlier}">+</button></div>
        <button class="kv-btn" data-a="cast" title="${T.castTitle}" aria-label="${T.cast}"></button>
        <button class="kv-btn" data-a="full" title="${T.full}" aria-label="${T.full}"></button></div></div>
      <div class="kv-ui kv-bot"><div class="kv-wave-hud" hidden><div class="kv-wave-bars"></div><span class="kv-wave-info"></span></div><div class="kv-styles kv-list" role="group" aria-label="${T.styles}"></div><div class="kv-styles kv-groups" role="group" aria-label="${T.groups}"></div></div>
      <div class="kv-cast-modal" hidden><div class="kv-cast-card"><div class="kv-cast-head"><h3>${T.castTitle}</h3><button class="kv-btn kv-cast-close">✕</button></div><div class="kv-cast-body"><div class="kv-cast-devices"><h4>${T.castDevices}</h4><div class="kv-cast-list">…</div></div><div class="kv-cast-qr-box"><h4>${T.castQrHint}</h4><div class="kv-cast-qr"></div><div class="kv-cast-url-row"><input type="text" readonly class="kv-cast-url"><button class="kv-btn kv-cast-copy">${T.castCopy}</button></div></div><div class="kv-cast-actions"><a class="kv-btn kv-cast-window" href="./?tv=1" target="_blank">${T.castWindow}</a></div></div></div></div>`;
    const $ = (s) => h.querySelector(s);
    this.stage = $(".kv-stage");
    this.rest = $(".kv-rest");
    this.glow = $(".kv-glow");
    this.songBox = $(".kv-song");
    this.out = $("output");
    this.tools = $(".kv-tools");
    this.colorBtn = $("[data-a=color]");
    this.fontBtn = $("[data-a=font]");
    this.castBtn = $("[data-a=cast]");
    this.castModal = $(".kv-cast-modal");
    this.dice = Math.floor(Math.random() * FACES.length);
    if (this.cast && !this.tv) {
      this.castBtn.append(icon("cast"));
    } else {
      this.castBtn.hidden = true;
    }
    const fullBtn = $("[data-a=full]");
    const canFull = Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled) && Boolean(this.host.requestFullscreen || this.host.webkitRequestFullscreen);
    if (canFull) {
      fullBtn.append(icon("fullscreen"));
    } else if (window.musicAssistant) {
      const link = document.createElement("a");
      link.className = "kv-btn";
      link.dataset.a = "full";
      link.href = "./";
      link.target = "_blank";
      link.title = T.fullWindow;
      link.setAttribute("aria-label", T.fullWindow);
      link.append(icon("fullscreen"));
      fullBtn.replaceWith(link);
    } else {
      fullBtn.hidden = true;
    }
    if (onClose) {
      const x = Object.assign(document.createElement("button"), { className: "kv-btn kv-x", title: T.close });
      x.dataset.a = "close";
      x.setAttribute("aria-label", T.close);
      x.append(icon("close"));
      this.tools.append(x);
    }
    this.styleBar = $(".kv-list");
    this.groupBar = $(".kv-groups");
    this.waveHud = $(".kv-wave-hud");
    this.waveBars = $(".kv-wave-bars");
    this.waveInfo = $(".kv-wave-info");
    this.director = null;
    this.actIdx = -1;
    const add = (bar, data, name, count) => {
      const b = document.createElement("button");
      b.className = "kv-btn";
      Object.assign(b.dataset, data);
      b.textContent = name;
      if (count) b.append(Object.assign(document.createElement("small"), { textContent: count }));
      bar.append(b);
    };
    this.addBtn = add;
    add(this.groupBar, { style: "auto" }, T.all);
    for (const g of GROUPS) add(this.groupBar, { group: g.id }, name(g), g.styles.length);
    add(this.groupBar, { style: "wave" }, T.waveMode);
    this.openGroup(groupOf(prefs.style));
    this.lines = [];
    this.words = [];
    this.song = null;
    this.cur = -1;
    this.bag = [];
    h.addEventListener("click", (e) => this.click(e));
    for (const t of ["pointermove", "pointerdown"]) h.addEventListener(t, () => this.wake());
    this.onKey = (e) => {
      if (e.target.tagName === "SELECT") return;
      const at = ["auto", ...GROUPS.flatMap((g) => [`auto-${g.id}`, ...g.styles.map((s) => s.id)]), "wave"];
      const go = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (go) this.setStyle(at[(at.indexOf(prefs.style) + go + at.length) % at.length]);
      else if (e.key === "Escape" && this.onClose) this.close();
      else return;
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    this.onResize = () => {
      clearTimeout(this.rt);
      this.rt = setTimeout(() => this.rebuild(), 180);
    };
  }

  async open() {
    this.mount.append(this.host);
    addEventListener("keydown", this.onKey, true);
    addEventListener("resize", this.onResize);
    this.label();
    this.paint(null);
    this.wake();
    this.message(T.loading);
    try { this.lock = await navigator.wakeLock?.request("screen"); } catch {}
    await Promise.all(["800 40px 'KV Outfit'", "300 40px 'KV Outfit'", "800 40px 'KV Archivo'", "700 40px 'KV Bodoni'", "700 40px 'KV Tech'"].map((f) => document.fonts.load(f).catch(() => {})));
    const loop = () => {
      if (this.closed) return;
      try { this.frame(); } catch (err) { console.error(err); }
      requestAnimationFrame(loop);
    };
    loop();
  }

  close() {
    this.closed = true;
    clearTimeout(this.idle);
    removeEventListener("keydown", this.onKey, true);
    removeEventListener("resize", this.onResize);
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    this.lock?.release?.();
    this.scene?.close();
    this.host.remove();
    this.onClose();
  }

  stop(text) {
    this.song = null;
    this.state = "";
    this.host.querySelector(".kv-plain")?.remove();
    this.message(text);
  }

  wake() {
    this.host.classList.remove("kv-idle");
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.host.classList.add("kv-idle"), 3200);
  }

  click(e) {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.style) return this.setStyle(b.dataset.style);
    if (b.dataset.group) {
      const g = GROUPS.find((x) => x.id === b.dataset.group);
      this.openGroup(g === this.group ? null : g);
      return this.label();
    }
    const a = b.dataset.a;
    if (a === "close") return this.close();
    if (a === "cast") return this.openCastModal();
    if (a === "full") {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      const run = fsEl
        ? (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)
        : (this.host.requestFullscreen || this.host.webkitRequestFullscreen)?.call(this.host);
      run?.catch?.(() => {});
    }
    else if (a === "color") {
      prefs.color = COLORS[(COLORS.indexOf(prefs.color) + 1) % COLORS.length];
      this.paint(this.palette);
      this.rebuild();
    } else if (a === "font") {
      const all = ["mix", ...FACES.map((f) => f.id)];
      prefs.font = all[(all.indexOf(prefs.font) + 1) % all.length];
      this.rebuild();
    } else if (a === "less" || a === "more") prefs.offset = Math.round((prefs.offset + (a === "more" ? 0.1 : -0.1)) * 10) / 10;
    this.save();
    this.label();
  }

  async openCastModal() {
    if (!this.cast) return;
    this.castModal.hidden = false;
    const listEl = this.castModal.querySelector(".kv-cast-list");
    const qrEl = this.castModal.querySelector(".kv-cast-qr");
    const urlInput = this.castModal.querySelector(".kv-cast-url");
    const copyBtn = this.castModal.querySelector(".kv-cast-copy");
    const closeBtn = this.castModal.querySelector(".kv-cast-close");

    closeBtn.onclick = () => { this.castModal.hidden = true; };
    this.castModal.onclick = (e) => { if (e.target === this.castModal) this.castModal.hidden = true; };

    copyBtn.onclick = () => {
      navigator.clipboard?.writeText(urlInput.value).then(() => {
        copyBtn.textContent = T.castCopied;
        setTimeout(() => { copyBtn.textContent = T.castCopy; }, 2000);
      });
    };

    try {
      const res = await this.cast.info();
      const { devices, url } = res;
      urlInput.value = url;
      qrEl.innerHTML = qrSvg(url);

      if (!devices || !devices.length) {
        listEl.innerHTML = `<p style="opacity:.6;font-size:13px">${T.castNone}</p>`;
        return;
      }

      listEl.innerHTML = "";
      let isAnyActive = false;
      for (const d of devices) {
        const row = document.createElement("div");
        row.className = "kv-cast-row";
        if (d.active) isAnyActive = true;
        row.innerHTML = `<div class="kv-cast-dev-info"><b>${d.name}</b><small>${d.model}</small></div>
          <button class="kv-btn ${d.active ? 'active' : ''}">${d.active ? T.castStop : T.castStart}</button>`;
        const btn = row.querySelector("button");
        btn.onclick = async () => {
          btn.disabled = true;
          try {
            if (d.active) {
              await this.cast.stop(d.id);
            } else {
              await this.cast.start(d.id);
            }
            this.openCastModal();
          } catch (err) {
            alert(`${T.castFailed}: ${err.message}`);
          } finally {
            btn.disabled = false;
          }
        };
        listEl.append(row);
      }
      this.castBtn.classList.toggle("casting", isAnyActive);
    } catch (err) {
      listEl.innerHTML = `<p style="color:#ff6b6b;font-size:13px">${err.message}</p>`;
    }
  }

  applyRemotePrefs(remote) {
    let changed = false;
    for (const k of ["style", "color", "font", "offset"]) {
      if (remote[k] !== undefined && remote[k] !== prefs[k]) {
        prefs[k] = remote[k];
        changed = true;
      }
    }
    if (changed) {
      this.openGroup(groupOf(prefs.style));
      this.pick(true);
      this.paint(this.palette);
      this.label();
      this.updateWaveHud(this.cur >= 0 ? this.words[this.cur].t : 0);
      this.rebuild();
    }
  }

  /** Shows the styles of a group in the upper row, or none. */
  openGroup(g) {
    this.group = g;
    this.styleBar.hidden = !g;
    this.styleBar.replaceChildren();
    if (!g) return;
    this.addBtn(this.styleBar, { style: `auto-${g.id}` }, T.mixed);
    for (const s of g.styles) this.addBtn(this.styleBar, { style: s.id }, name(s));
    this.styleBar.scrollLeft = 0;
  }
  setStyle(id) {
    prefs.style = id;
    if (id === "wave" && prefs.color === "cover") prefs.color = "wave";
    this.bag = [];
    this.actIdx = -1;
    const g = groupOf(id);
    if (g !== this.group) this.openGroup(g);
    this.save();
    this.pick(true);
    this.paint(this.palette);
    this.label();
    this.updateWaveHud(this.cur >= 0 ? this.words[this.cur].t : 0);
    this.rebuild();
  }

  label() {
    const face = FACES.find((f) => f.id === prefs.font);
    this.colorBtn.textContent = `${T.colors}: ${T[prefs.color]}`;
    this.fontBtn.textContent = `${T.font}: ${face ? name(face) : T.mixed}`;
    this.out.textContent = `${prefs.offset > 0 ? "+" : ""}${prefs.offset.toFixed(1).replace(".", T.point)} s`;
    const now = groupOf(prefs.style)?.id;
    for (const bar of [this.styleBar, this.groupBar]) {
      for (const b of bar.children) {
        const on = b.dataset.style === prefs.style, { group } = b.dataset;
        if (group) {
          b.setAttribute("aria-expanded", group === this.group?.id);
          b.classList.toggle("has", group === now);
        } else b.setAttribute("aria-pressed", on);
        if (on || (group && group === this.group?.id)) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
      }
    }
  }

  paint(palette) {
    this.palette = palette;
    const curLine = this.cur >= 0 ? this.words[this.cur]?.line ?? 0 : 0;
    const waveAct = prefs.color === "wave" ? this.director?.at(curLine) : null;
    const p = waveAct?.profile || (prefs.color === "cover" ? fromCover(palette) : PALETTES[prefs.color] || PALETTES.orange);
    for (const [k, v] of Object.entries(p)) if (k !== "t" && k !== "many") this.host.style.setProperty(`--${k}`, v);
    p.t.forEach((v, n) => this.host.style.setProperty(`--t${n}`, v));
    this.host.style.setProperty("--ton", p.ton || "#12060c");
    this.many = prefs.color === "wave" ? !!waveAct?.profile?.many : (prefs.color === "vivid" || prefs.color === "neon" || prefs.color === "cyber");
    this.host.classList.toggle("kv-vivid", prefs.color === "vivid" || (prefs.color === "wave" && !!waveAct?.profile?.many));
    this.host.classList.toggle("kv-neon", prefs.color === "neon" || prefs.color === "cyber");
    this.host.classList.toggle("kv-paper", prefs.color === "paper");
    this.host.classList.toggle("kv-orange", prefs.color === "orange");
  }

  buildWaveHud() {
    this.waveBars.replaceChildren();
    if (!this.director?.bins?.length) return;
    for (const bin of this.director.bins) {
      const bar = document.createElement("i");
      bar.style.height = `${Math.max(16, Math.round(bin.e * 100))}%`;
      bar.style.background = bin.color;
      this.waveBars.append(bar);
    }
  }

  updateWaveHud(t = 0) {
    const show = (prefs.style === "wave" || prefs.color === "wave") && !!this.director?.bins?.length;
    this.waveHud.hidden = !show;
    if (!show) return;
    const dur = Math.max(this.song?.duration || 0, this.lines.at(-1)?.end || 1, 1);
    const curBin = Math.floor(Math.max(0, Math.min(0.999, t / dur)) * this.director.bins.length);
    [...this.waveBars.children].forEach((b, k) => b.classList.toggle("on", k <= curBin));
    const curLine = this.cur >= 0 ? this.words[this.cur]?.line ?? 0 : 0;
    const act = this.director.at(curLine);
    const styleLabel = this.style ? name(this.style) : "";
    this.waveInfo.textContent = `${T.waveMode} · ${act.label}${styleLabel ? ` · ${styleLabel}` : ""}`;
  }

  message(text) {
    this.scene?.close();
    this.scene = null;
    this.restKey = "";
    this.rest.replaceChildren(Object.assign(document.createElement("p"), { textContent: text }));
    this.rest.classList.add("on");
  }

  async load(song) {
    this.song = song;
    this.lines = [];
    this.words = [];
    this.cur = -1;
    this.restKey = "";
    this.state = "loading";
    this.scene?.close();
    this.scene = null;
    this.host.querySelector(".kv-plain")?.remove();
    this.glow.classList.remove("on");
    this.songBox.replaceChildren();
    if (song.art) this.loadCover(song);
    const box = document.createElement("div");
    box.append(Object.assign(document.createElement("b"), { textContent: song.title }), Object.assign(document.createElement("span"), { textContent: song.artist }));
    this.songBox.append(box);
    const [{ plain, synced, palette, wordLines, songParts } = {}, audio] = await Promise.all([
      this.player.lyrics(song).catch(() => ({})),
      this.player.audio?.(song).catch(() => null),
    ]);
    if (this.song !== song) return; // skipped to another song meanwhile
    Object.assign(this, wordLines?.length ? parseWordLines(wordLines, song.duration) : parseLyrics(synced, song.duration));
    this.director = createDirector({ lines: this.lines, duration: song.duration, styles: STYLES, audio, songParts, palette });
    this.actIdx = -1;
    this.buildWaveHud();
    this.paint(palette);
    this.state = this.words.length ? "synced" : plain ? "plain" : "none";
    if (this.state === "plain") {
      const p = document.createElement("div");
      p.className = "kv-plain";
      p.textContent = plain;
      this.stage.after(p);
    }
    this.pick(true);
    this.updateWaveHud(0);
  }

  // loaded once and kept, since several places show it
  async loadCover(song) {
    const url = await this.player.cover(song).catch(() => "");
    if (!url || this.song !== song) return;
    const old = this.cover;
    this.cover = song.cover = url;
    if (old?.startsWith("blob:")) setTimeout(() => URL.revokeObjectURL(old), 2000); // the last scene may still fade out
    this.glow.style.backgroundImage = `url("${song.cover}")`;
    this.glow.classList.add("on");
    this.songBox.prepend(Object.assign(new Image(), { src: song.cover, alt: "" }));
    this.restKey = null; // shows it on the title screen too
  }

  // Auto and Wave Director follow the song's energy wave; none repeats until needed
  pick(force) {
    if (!isAuto()) {
      this.style = STYLES.find((s) => s.id === prefs.style) || STYLES[0];
      return;
    }
    const lineIdx = this.cur >= 0 ? this.words[this.cur].line : 0;
    if (!force && this.style && this.cur >= 0 && lineIdx < this.until) return;
    if (this.director?.acts?.length) {
      const grp = prefs.style.startsWith("auto-") ? groupOf(prefs.style) : null;
      const act = grp ? this.director.pickFor(lineIdx, grp.styles.map((s) => s.id)) : this.director.at(lineIdx);
      this.style = act.style || STYLES[0];
      this.until = act.to + 1;
      if (act.index !== this.actIdx) {
        this.actIdx = act.index;
        if (prefs.color === "wave") this.paint(this.palette);
      }
      return;
    }
    if (!this.bag.length) this.bag = (groupOf(prefs.style)?.styles || STYLES).slice().sort(() => Math.random() - 0.5);
    this.style = this.bag.pop();
    this.until = lineIdx + 4 + Math.floor(Math.random() * 3);
  }

  rebuild() {
    this.scene?.close();
    this.scene = null;
    if (this.cur >= 0) this.show(this.cur, true);
  }

  show(i, jump) {
    const w = this.words[i];
    if (isAuto() && w.k === 0 && w.line >= this.until) {
      this.pick(true);
      this.scene?.close();
      this.scene = null;
    }
    if (!this.scene) {
      this.scene = new Scene(this, this.style);
      // replay the running line so that stacked styles look the same as when heard from its start
      for (let j = w.first; j < i; j++) this.scene.step(j, true);
      this.scene.step(i, jump && w.k > 0);
      return;
    }
    this.scene.step(i, jump);
  }

  frame() {
    const now = this.player.now();
    if (!now) return;
    if (!now.song) {
      if (this.state !== "idle") {
        this.state = "idle";
        this.song = null;
        this.message(T.idle);
      }
      return;
    }
    const { song, position: pos } = now;
    if (song.id !== this.song?.id) this.load(song);
    if (this.state !== "synced") return this.showRest(pos, null);

    const t = pos + prefs.offset + LEAD;
    this.songT = t;
    let i = this.cur;
    const ws = this.words;
    if (i >= ws.length || (i >= 0 && ws[i].t > t) || (ws[i + 4] && ws[i + 4].t <= t)) {
      // seek: find the word directly
      let lo = -1, hi = ws.length - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; ws[m].t <= t ? (lo = m) : (hi = m - 1); }
      this.cur = lo;
      this.scene?.close();
      this.scene = null;
      if (lo >= 0 && t < this.lines[ws[lo].line].end + 1.2) { this.pick(true); this.show(lo, true); }
    } else {
      while (ws[i + 1] && ws[i + 1].t <= t) { this.cur = ++i; this.show(i, false); }
    }
    this.showRest(t, ws[this.cur] || null);
  }

  showRest(t, w) {
    let key = "";
    let next = null;
    if (this.state !== "synced") key = this.state;
    else {
      const line = w && this.lines[w.line];
      next = this.lines[w ? w.line + 1 : 0];
      if (!w) key = "intro";
      else if (t > line.end + 0.6 && (!next || next.t - line.end > 4) && (!next || next.t - t > 0.5)) key = next ? "break" : "end";
    }
    if (key !== this.restKey) {
      this.restKey = key;
      this.rest.classList.toggle("on", !!key && key !== "plain");
      if (key) {
        this.scene?.close();
        this.scene = null;
        const add = (tag, text) => this.rest.append(Object.assign(document.createElement(tag), { textContent: text }));
        this.rest.replaceChildren();
        if (key !== "break" && this.song) {
          if (this.song.cover) this.rest.append(Object.assign(new Image(), { src: this.song.cover, alt: "" }));
          add("b", this.song.title);
          add("span", this.song.artist);
        }
        if (key === "loading") add("p", T.loading);
        if (key === "none") add("p", T.none);
        if (next) {
          const d = document.createElement("div");
          d.className = "kv-dots";
          d.innerHTML = "<i></i><i></i><i></i><i></i>";
          this.rest.append(d);
          this.restFrom = t;
        }
      }
    }
    if (key && next) {
      const left = next.t - t;
      const n = 4 - Math.floor((left / Math.max(1, next.t - this.restFrom)) * 4.99);
      this.rest.querySelectorAll(".kv-dots i").forEach((d, k) => d.classList.toggle("on", k < n));
    }
    if (this.state === "synced") this.updateWaveHud(t);
  }
}
