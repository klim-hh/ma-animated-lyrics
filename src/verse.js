// Animated lyrics for Music Assistant.
// Song, position and synced lyrics come from the running Music Assistant frontend.
import { STYLES } from "./verse-styles.js?v=1";

const OUT = "cubic-bezier(.16,1,.3,1)";
const LEAD = 0.12; // animations start a touch early so they land on the word
const KEY = "kleim-verse";
const prefs = { style: "auto", color: "cover", offset: 0, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
const save = () => localStorage.setItem(KEY, JSON.stringify(prefs));

/* ---------- Music Assistant ---------- */

let api, store, clock;
async function connect() {
  if (api) return;
  const url = [...document.querySelectorAll("link[rel=modulepreload],script[type=module]")]
    .map((n) => n.href || n.src)
    .find((u) => /\/assets\/api-[^/]+\.js/.test(u));
  if (!url) throw new Error("Music-Assistant-Schnittstelle nicht gefunden");
  // Export names are minified, so pick the objects by what they can do.
  const all = Object.values(await import(url));
  const obj = all.filter((v) => v && typeof v === "object");
  store = obj.find((v) => "activePlayerId" in v && "curQueueItem" in v);
  const found = obj.find((v) => "queueElapsedTime" in v && typeof v.sendCommand === "function");
  if (!store || !found) throw new Error("Music-Assistant-Schnittstelle hat sich geändert");
  clock = all.find((v) => typeof v === "function" && !v.length && /serverSeconds/.test(v) && /Date\.now/.test(v)) || (() => Date.now() / 1000);
  api = found;
}

function player() {
  const q = store.activePlayerQueue;
  const item = store.curQueueItem;
  if (!q || !item) return null;
  const et = api.queueElapsedTime[q.queue_id] || q;
  const playing = q.state === "playing" && !q.extra_attributes?.announcement_in_progress;
  const pos = (et.elapsed_time || 0) + (playing ? Math.max(0, clock() - et.elapsed_time_last_updated) : 0);
  return { item, playing, pos };
}

function songOf(item) {
  const m = item.media_item;
  const img = item.image || m?.metadata?.images?.[0] || m?.album?.image;
  return {
    id: item.queue_item_id + (m?.uri || ""),
    track: m?.media_type === "track" ? m : null,
    title: m?.name || item.name || "",
    artist: (m?.artists || []).map((a) => a.name).join(", "),
    duration: item.duration || m?.duration || 0,
    imageId: img?.proxy_id,
    cover: img?.proxy_id ? `${api.baseUrl || ""}/imageproxy/${img.proxy_id}?size=512&fmt=jpeg` : img?.remotely_accessible ? img.path : "",
  };
}

/* ---------- lyrics ---------- */

const syllables = (w) => Math.max(1, (w.toLowerCase().match(/[aeiouyäöüàâéèêëïîôûùаеёиоуыэюя]+/g) || []).length);

export function parseLyrics(lrc, duration = 0) {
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
  ruler.font = `${wt} 100px "${family}", sans-serif`;
  if ("fontStretch" in ruler) ruler.fontStretch = stretch;
  return Math.max(0.2, ruler.measureText(text).width / 100);
}

class Scene {
  constructor(app, style) {
    this.app = app;
    this.words = app.words;
    this.lines = app.lines;
    this.song = app.song;
    this.jump = true;
    this.root = this.el("div", "kv-root", app.stage);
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
  // font size in units so that the text stays inside `max` units
  fs(text, size, { wt = 800, family, stretch, max = this.mw } = {}) {
    return Math.min(size, max / measure(text, wt, family, stretch));
  }
  // absolutely placed word; e.t is the inner element that carries the text
  word(w, { size = 2.4, wt = 800, up = false, icon = false, letters = false, max = this.mw, family, stretch } = {}) {
    const text = up ? w.text.toUpperCase() : w.text;
    const ic = icon && this.icon(w);
    const e = this.el("div", "kv-w");
    e.size = this.fs(text, size, { wt, family, stretch, max: ic ? max * 0.72 : max });
    e.style.fontSize = `${e.size * this.u}px`;
    e.style.fontWeight = wt;
    if (family) e.style.fontFamily = `"${family}", sans-serif`;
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
    return this.el("i", `kv-ico mdi mdi-${hit[1]}`);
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
  kleim: { a: "#ff6b1a", b: "#ffb357", c: "#8d93b3", bg: "#0a0b10", fg: "#f3f1ec", on: "#1a0c04" },
  papier: { a: "#f23a08", b: "#ffb066", c: "#a77d18", bg: "#fdfaf5", fg: "#2a211c", on: "#a81f00" },
};
const COLOR_NAMES = { cover: "Cover", kleim: "Kleim", papier: "Papier" };

function hueOf([r, g, b]) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (d < 14) return null;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
function fromCover(p) {
  if (!p) return PALETTES.kleim;
  const hs = [p.primary, p.accent, p.on_dark, p.background_dark].filter(Boolean).map(hueOf).filter((h) => h != null);
  if (!hs.length) return { a: "#ffffff", b: "#c9ccd6", c: "#8e93a3", bg: "#0b0c10", fg: "#f3f1ec", on: "#14151b" };
  const h = hs[0];
  let h2 = hs.find((x) => Math.abs(((x - h + 540) % 360) - 180) > 28);
  if (h2 == null) h2 = (h + 42) % 360;
  return { a: `hsl(${h} 96% 68%)`, b: `hsl(${h2} 92% 78%)`, c: `hsl(${(h2 + 18) % 360} 34% 62%)`, bg: `hsl(${h} 38% 6%)`, fg: "#f6f3ee", on: `hsl(${h} 70% 13%)` };
}

/* ---------- app ---------- */

class Verse {
  constructor() {
    const h = (this.host = document.createElement("div"));
    h.id = "kleim-verse";
    h.setAttribute("role", "dialog");
    h.setAttribute("aria-label", "Animierte Lyrics");
    h.innerHTML = `<div class="kv-glow"></div><div class="kv-shade"></div><div class="kv-stage"></div><div class="kv-rest"></div>
      <div class="kv-ui kv-top"><div class="kv-song"></div><div class="kv-tools">
        <button class="kv-btn" data-a="color" title="Farben wechseln"></button>
        <div class="kv-off" title="Text früher oder später zeigen"><button class="kv-btn" data-a="less" aria-label="Text später">−</button><output></output><button class="kv-btn" data-a="more" aria-label="Text früher">+</button></div>
        <button class="kv-btn" data-a="full" title="Vollbild" aria-label="Vollbild"><i class="mdi mdi-fullscreen"></i></button>
        <button class="kv-btn kv-x" data-a="close" title="Schließen" aria-label="Lyrics schließen"><i class="mdi mdi-close"></i></button></div></div>
      <div class="kv-ui kv-bot"><div class="kv-styles" role="group" aria-label="Animationsstil"></div></div>`;
    const $ = (s) => h.querySelector(s);
    this.stage = $(".kv-stage");
    this.rest = $(".kv-rest");
    this.glow = $(".kv-glow");
    this.songBox = $(".kv-song");
    this.out = $("output");
    this.colorBtn = $("[data-a=color]");
    this.styleBar = $(".kv-styles");
    for (const s of [{ id: "auto", name: "Auto" }, ...STYLES]) {
      const b = document.createElement("button");
      b.className = "kv-btn";
      b.dataset.style = s.id;
      b.textContent = s.name;
      this.styleBar.append(b);
    }
    this.lines = [];
    this.words = [];
    this.song = null;
    this.cur = -1;
    this.bag = [];
    h.addEventListener("click", (e) => this.click(e));
    for (const t of ["pointermove", "pointerdown"]) h.addEventListener(t, () => this.wake());
    this.onKey = (e) => {
      const at = ["auto", ...STYLES.map((s) => s.id)];
      const go = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (e.key === "Escape") this.close();
      else if (go) this.setStyle(at[(at.indexOf(prefs.style) + go + at.length) % at.length]);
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
    document.body.append(this.host);
    addEventListener("keydown", this.onKey, true);
    addEventListener("resize", this.onResize);
    this.label();
    this.paint(null);
    this.wake();
    this.message("Lyrics werden geladen …");
    try { this.lock = await navigator.wakeLock?.request("screen"); } catch {}
    await Promise.all(["800 40px 'KV Outfit'", "300 40px 'KV Outfit'", "800 40px 'KV Archivo'", "700 40px 'KV Bodoni'"].map((f) => document.fonts.load(f).catch(() => {})));
    try {
      await connect();
    } catch (err) {
      console.error("Lyrics", err);
      return this.message(err.message);
    }
    const loop = () => {
      if (!this.host.isConnected) return;
      try { this.frame(); } catch (err) { console.error("Lyrics", err); }
      this.raf = requestAnimationFrame(loop);
    };
    loop();
  }

  close() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.idle);
    removeEventListener("keydown", this.onKey, true);
    removeEventListener("resize", this.onResize);
    if (document.fullscreenElement === this.host) document.exitFullscreen();
    this.lock?.release?.();
    this.scene?.close();
    this.host.remove();
    current = null;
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
    const a = b.dataset.a;
    if (a === "close") this.close();
    else if (a === "full") document.fullscreenElement ? document.exitFullscreen() : this.host.requestFullscreen?.();
    else if (a === "color") {
      const all = Object.keys(COLOR_NAMES);
      prefs.color = all[(all.indexOf(prefs.color) + 1) % all.length];
      this.paint(this.palette);
      this.rebuild();
    } else if (a === "less" || a === "more") prefs.offset = Math.round((prefs.offset + (a === "more" ? 0.1 : -0.1)) * 10) / 10;
    save();
    this.label();
  }

  setStyle(id) {
    prefs.style = id;
    save();
    this.label();
    this.pick(true);
    this.rebuild();
  }

  label() {
    this.colorBtn.textContent = `Farben: ${COLOR_NAMES[prefs.color]}`;
    this.out.textContent = `${prefs.offset > 0 ? "+" : ""}${prefs.offset.toFixed(1).replace(".", ",")} s`;
    for (const b of this.styleBar.children) {
      const on = b.dataset.style === prefs.style;
      b.setAttribute("aria-pressed", on);
      if (on) this.styleBar.scrollTo({ left: b.offsetLeft - (this.styleBar.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
    }
  }

  paint(palette) {
    this.palette = palette;
    const p = prefs.color === "cover" ? fromCover(palette) : PALETTES[prefs.color] || PALETTES.kleim;
    for (const [k, v] of Object.entries(p)) this.host.style.setProperty(`--${k}`, v);
    this.host.classList.toggle("kv-paper", prefs.color === "papier");
    this.host.classList.toggle("kv-kleim", prefs.color === "kleim");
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
    this.glow.style.backgroundImage = song.cover ? `url("${song.cover}")` : "none";
    this.glow.classList.toggle("on", !!song.cover);
    this.songBox.replaceChildren();
    if (song.cover) this.songBox.append(Object.assign(new Image(), { src: song.cover, alt: "" }));
    const box = document.createElement("div");
    box.append(Object.assign(document.createElement("b"), { textContent: song.title }), Object.assign(document.createElement("span"), { textContent: song.artist }));
    this.songBox.append(box);
    const [palette, lyrics] = await Promise.all([
      song.imageId ? api.sendCommand("metadata/get_image_palette", { image_id: song.imageId }).catch(() => null) : null,
      song.track ? api.sendCommand("metadata/get_track_lyrics", { track: song.track }).catch((err) => (console.error("Lyrics", err), [])) : [],
    ]);
    if (this.song !== song) return; // skipped to another song meanwhile
    this.paint(palette);
    const [plain, lrc] = lyrics || [];
    Object.assign(this, parseLyrics(lrc, song.duration));
    this.state = this.words.length ? "synced" : plain ? "plain" : "none";
    if (this.state === "plain") {
      const p = document.createElement("div");
      p.className = "kv-plain";
      p.textContent = plain;
      this.stage.after(p);
    }
    this.pick(true);
  }

  // Auto takes turns: a new style every few lines, none twice until all had a turn
  pick(force) {
    if (prefs.style !== "auto") {
      this.style = STYLES.find((s) => s.id === prefs.style) || STYLES[0];
      return;
    }
    if (!force && this.style && this.cur >= 0 && this.words[this.cur].line < this.until) return;
    if (!this.bag.length) this.bag = STYLES.slice().sort(() => Math.random() - 0.5);
    this.style = this.bag.pop();
    this.until = (this.words[this.cur]?.line ?? 0) + 4 + Math.floor(Math.random() * 3);
  }

  rebuild() {
    this.scene?.close();
    this.scene = null;
    if (this.cur >= 0) this.show(this.cur, true);
  }

  show(i, jump) {
    const w = this.words[i];
    if (prefs.style === "auto" && w.k === 0 && w.line >= this.until) {
      this.pick(true);
      this.until = w.line + 4 + Math.floor(Math.random() * 3);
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
    const p = player();
    if (!p) {
      if (this.state !== "idle") {
        this.state = "idle";
        this.song = null;
        this.message("Gerade läuft nichts. Starte einen Song, dann erscheinen hier die Lyrics.");
      }
      return;
    }
    const song = songOf(p.item);
    if (song.id !== this.song?.id) this.load(song);
    if (this.state !== "synced") return this.showRest(p.pos, null);

    const t = p.pos + prefs.offset + LEAD;
    let i = this.cur;
    const ws = this.words;
    if (i >= ws.length || (i >= 0 && ws[i].t > t) || (ws[i + 4] && ws[i + 4].t <= t)) {
      // seek: find the word directly
      let lo = -1, hi = ws.length - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; ws[m].t <= t ? (lo = m) : (hi = m - 1); }
      this.cur = lo;
      this.scene?.close();
      this.scene = null;
      if (lo >= 0 && t < this.lines[ws[lo].line].end + 1.2) this.show(lo, true);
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
        if (key === "loading") add("p", "Lyrics werden geladen …");
        if (key === "none") add("p", "Für diesen Song gibt es keine Lyrics.");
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
  }
}

let current = null;
export function openVerse() {
  if (current) return;
  const css = "kleim-verse-css";
  const start = () => { current = new Verse(); current.open(); };
  if (document.getElementById(css)) return start();
  const link = Object.assign(document.createElement("link"), { id: css, rel: "stylesheet", href: new URL("./verse.css?v=1", import.meta.url).href });
  link.onload = start;
  document.head.append(link);
}
