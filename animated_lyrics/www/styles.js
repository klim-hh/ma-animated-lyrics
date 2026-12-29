// 31 lyric animations. Every style returns { step(i) } where i is the word being sung.
// Lengths are in units: the stage is about 16 x 9 units (portrait: 9 wide).
import { icon } from "./icons.js";

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const BACK = "cubic-bezier(.34,1.56,.64,1)";
export const INOUT = "cubic-bezier(.65,0,.35,1)";
export const rnd = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/* Words that travel between fixed places: slot(d) says where a word sits that is d words away. */
const slots = (cfg) => (S) => {
  const live = new Map();
  let trail, trailText = "";
  return {
    step(i) {
      const W = S.words, w = W[i];
      const lo = cfg.scope === "line" ? Math.max(w.first, i - (cfg.back ?? 0)) : i - (cfg.back ?? 0);
      const hi = i + (cfg.ahead || 0);
      const keep = new Set();
      const ms = Math.min(cfg.ms || 450, Math.max(200, w.dur * 850)); // fast words need fast moves
      for (let j = lo; j <= hi; j++) {
        if (!W[j]) continue;
        const p = cfg.slot(j - i, W[j], S, w);
        if (!p) continue;
        keep.add(j);
        let e = live.get(j);
        const fresh = !e;
        if (fresh) {
          e = cfg.make(W[j], S);
          S.root.append(e);
          live.set(j, e);
          S.enter(e, cfg.enter(j - i, W[j], S), p, ms, cfg.ease);
        } else S.pose(e, p, ms, cfg.ease);
        cfg.state?.(e, j - i, S, W[j], fresh);
      }
      for (const [j, e] of live) {
        if (keep.has(j)) continue;
        live.delete(j);
        S.pose(e, { ...e._p, ...(cfg.exit?.(j - i, S, W[j]) || { o: 0, b: 0.15 }) }, cfg.out || 320, cfg.exitEase || OUT);
        S.later(() => e.remove(), (cfg.out || 320) + 40);
      }
      if (cfg.trail) {
        const text = W.slice(Math.max(w.first, i - 2), i).map((x) => x.text).join(" ");
        if (text !== trailText) {
          trailText = text;
          if (trail) S.leave(trail, [{ opacity: 1 }, { opacity: 0 }], 160);
          trail = null;
          if (text) {
            trail = S.el("div", "kv-w", S.root, text);
            trail.style.cssText = `font-weight:700;color:var(--c);font-size:${S.fs(text, 0.72, { wt: 700 }) * S.u}px`;
            S.enter(trail, { o: 0, y: cfg.trail.y + 0.35 }, cfg.trail, 320);
          }
        }
      }
    },
  };
};

/* One layer per lyric line: build(S, line, box) returns { say(k, word) }. */
export const byLine = (build) => (S) => {
  let id = -1, box, part;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        if (box) part.leave ? part.leave(box) : S.leave(box);
        id = w.line;
        box = S.el("div", "", S.root);
        box.style.cssText = "position:absolute;inset:0";
        part = build(S, S.lines[id], box, id);
      }
      part.say(w.k, w);
    },
  };
};

const cycle = (S, e, ms = 420) => S.anim(e, [{ filter: "blur(0px)" }, { filter: `blur(${S.u * 0.09}px)`, offset: 0.35 }, { filter: "blur(0px)" }], ms);
const extrude = (S, size, n, color, dx = 1, dy = 1) =>
  Array.from({ length: n }, (_, i) => `${((i + 1) * dx * size * S.u * 0.011).toFixed(2)}px ${((i + 1) * dy * size * S.u * 0.011).toFixed(2)}px 0 ${color}`).join(",");
const bulge = (S, e, amt = 0.42) => {
  const n = e.t.ls.length;
  e.t.ls.forEach((l, i) => {
    const q = n < 2 ? 0 : (i / (n - 1)) * 2 - 1;
    l.style.transform = `scaleY(${1 + amt * (1 - q * q)}) skewX(${(-q * 9).toFixed(1)}deg)`;
  });
};
/** A single font gets a stand-in, a list stays as it is. */
export const fonts = (f) => (f.includes(",") ? f : `"${f}", sans-serif`);
export const px = (S, v) => `${v * S.u}px`;

/* ---------- words in places ---------- */

const stackStyle = slots({
  back: 1, ahead: 1, ms: 430,
  make(w, S) {
    const e = S.word(w, { size: 2.3 });
    if (w.k === w.n - 1 && w.n > 1) {
      e.band = S.el("i", "kv-band", e.t);
      e.band.style.cssText = "inset:-.06em -.2em -.04em;transform:rotate(-1.5deg)";
    }
    return e;
  },
  slot: (d, w) => (d ? { y: d * 1.75, s: 0.3, c: w.k === w.n - 1 && w.n > 1 ? "--on" : "--c", k: d > 0 ? -8 : 0 } : { c: w.k === w.n - 1 && w.n > 1 ? "--on" : "--a" }),
  enter: (d) => ({ y: d * 1.75 + 1.1, s: 0.14, o: 0 }),
  exit: () => ({ y: -2.7, s: 0.12, o: 0 }),
  state: (e, d, S) => S.anim(e.t, [{ filter: "blur(0px)", transform: "scaleY(1)" }, { filter: `blur(${S.u * 0.1}px)`, transform: "scaleY(1.45)", offset: 0.28 }, { filter: "blur(0px)", transform: "scaleY(1)" }], 380),
});

const symbolsStyle = slots({
  back: 3, scope: "line", ms: 480,
  make: (w, S) => S.word(w, { size: 2.1, icon: true }),
  slot(d, w, S, cur) {
    const n = Math.min(3, cur.k);
    return d ? { y: -0.35 + n * 0.42 - 1.05 - (-d - 1) * 0.92, s: 0.42, c: "--c" } : { y: n * 0.42, r: (w.i % 2 ? 1 : -1) * 1.5, c: "--a" };
  },
  enter: () => ({ y: 1.9, o: 0, b: 0.22, s: 0.9 }),
  exit: () => ({ o: 0, b: 0.1 }),
});

const framesStyle = slots({
  back: 3, scope: "line", ms: 560,
  make(w, S) {
    const e = S.word(w, { size: 1.9, max: S.mw * 0.8 });
    e.frame = S.el("i", "kv-frame", e.t);
    S.el("i", "kv-sparkle", e.t, "✶");
    return e;
  },
  slot(d, w) {
    if (!d) return { y: 0.6, r: -4, c: "--a" };
    const at = [[-2.3, -1.15, 5], [1.9, -1.75, -3], [-0.7, -2.5, 4]][-d - 1];
    return { x: at[0] + rnd(w.i) * 0.5, y: at[1], r: at[2], s: 0.44, c: "--c" };
  },
  enter: () => ({ x: 3.6, y: 1.7, r: 16, s: 0.55, o: 0 }),
  exit: () => ({ y: -3.6, o: 0 }),
  state(e, d) { for (const n of e.t.children) { n.style.transition = "opacity .25s"; n.style.opacity = d ? 0 : 1; } },
});

const rollerStyle = slots({
  back: 1, ahead: 1, ms: 620, ease: "cubic-bezier(.4,.1,.15,1)",
  make: (w, S) => S.word(w, { size: 2.3, wt: 300 }),
  slot: (d, w) => (d ? { y: d * 1.55, s: 0.27, c: "--c" } : { r: w.i % 2 ? -3 : 3, c: "--a" }),
  enter: (d) => ({ y: d * 1.55 + 0.7, s: 0.08, o: 0 }),
  exit: () => ({ y: -2.2, s: 0.08, o: 0 }),
});

const stickerStyle = slots({
  back: 0, ms: 460, ease: BACK, out: 130, trail: { x: -0.7, y: -1.6, r: -7 },
  make(w, S) {
    const e = S.word(w, { size: 2.1, max: S.mw * 0.78 });
    e.style.color = "var(--on)";
    const b = S.el("i", "kv-band", e.t);
    b.style.cssText = "inset:-.12em -.3em -.1em;clip-path:polygon(0 12%,94% 0,100% 84%,4% 100%);transform-origin:0 50%";
    e.band = b;
    const tick = S.el("i", "", e.t, "〃");
    tick.style.cssText = "position:absolute;left:calc(100% + .22em);top:-.62em;font-size:.36em;font-style:normal;color:var(--b)";
    return e;
  },
  slot: () => ({ r: -7 }),
  enter: () => ({ s: 0.8, o: 0 }),
  exit: () => ({ o: 0 }),
  state(e, d, S, w, fresh) {
    if (fresh) S.anim(e.band, [{ transform: "scale(.12,.7)" }, { transform: "scale(1.14,.9)", offset: 0.45 }, { transform: "scale(.97,1.05)", offset: 0.7 }, { transform: "none" }], { duration: 640, easing: "ease-out" });
    if (fresh) S.anim(e.t, [{ transform: "scaleX(.7)" }, { transform: "scaleX(1.12)", offset: 0.45 }, { transform: "none" }], 640);
  },
});

const kickStyle = slots({
  back: 0, ms: 420, ease: BACK, out: 170,
  make(w, S) {
    const e = S.word(w, { size: [2.5, 1.8, 3][w.i % 3], wt: 900, icon: true, letters: true });
    return e;
  },
  slot: (d, w) => ({ c: "--a", x: (rnd(w.i) - 0.5) * 1.4, y: (rnd(w.i + 9) - 0.5) * 1.6 }),
  enter: (d, w) => ({ x: w.i % 2 ? 2.4 : -2.4, r: w.i % 2 ? 15 : -15, s: 0.72, o: 0 }),
  exit: (d, S, w) => ({ o: 0, x: w.i % 2 ? -2.6 : 2.6 }),
  state(e, d, S) {
    const n = e.t.ls.length;
    e.t.ls.forEach((l, i) => {
      const q = i - (n - 1) / 2;
      S.anim(l, [{ transform: "none" }, { transform: `translate(${q * 0.09}em,${q * q * 0.035 - 0.12}em) rotate(${q * 6}deg)`, offset: 0.4 }, { transform: "none" }], { duration: 620, delay: 60, easing: "ease-in-out" });
    });
  },
});

const outlinesStyle = slots({
  back: 0, ms: 420, out: 160, trail: { x: -0.5, y: -1.7 },
  make(w, S) {
    const e = S.word(w, { size: 2.2 });
    e.copies = [1, 2, 3, 4].map(() => S.el("span", "kv-echo", e.t, w.text));
    return e;
  },
  slot: () => ({ r: -4, y: 0.2, c: "--a" }),
  enter: () => ({ y: -0.5, r: 3, o: 0, s: 0.92 }),
  exit: () => ({ o: 0, y: 0.9 }),
  state(e, d, S, w) {
    e.copies.forEach((c, i) => {
      c.style.opacity = 0.75 - i * 0.17;
      S.anim(c, [{ transform: "none" }, { transform: `translate(${(i + 1) * 0.075}em,${-(i + 1) * 0.11}em) rotate(${(i + 1) * 1.4}deg)` }], { duration: 650 + w.dur * 500, easing: OUT, delay: i * 30 });
    });
  },
});

const reliefStyle = slots({
  back: 0, ms: 380, out: 200, trail: { x: -0.4, y: -1.7 },
  make(w, S) {
    const e = S.word(w, { size: 2.1, wt: 900 });
    e.t.style.textShadow = `${extrude(S, e.size, 5, "var(--b)", 1, 1)},${extrude(S, e.size, 10, "var(--c)", 1, 1)}`;
    S.el("i", "kv-sparkle", e.t, "✦");
    return e;
  },
  slot: () => ({ r: -6, y: 0.15, c: "--a" }),
  enter: () => ({ o: 0, x: 0.35, y: 0.5, s: 0.94 }),
  exit: () => ({ o: 0 }),
  state: (e, d, S, w) => S.anim(e.t, [{ transform: "none" }, { transform: "translate(-.03em,-.05em) rotate(1.4deg)" }], { duration: 500 + w.dur * 900, easing: "ease-out" }),
});

const bubblesStyle = slots({
  back: 2, scope: "line", ms: 520,
  make(w, S) {
    const e = S.word(w, { size: 1.55, max: S.mw * 0.62 });
    e.t.className = "kv-t kv-pill";
    e.t.append(icon("arrow-top-right", "kv-arrow"));
    return e;
  },
  slot: (d) => [{ x: 0.25, y: 0.7, c: "--on" }, { x: -0.6, y: -1.05, s: 0.5, o: 0.6, c: "--on" }, { x: 1.7, y: -1.95, s: 0.34, o: 0.36, c: "--on" }][-d],
  enter: () => ({ r: -9, s: 0.86, o: 0, y: 1.1 }),
  exit: () => ({ o: 0, y: -2.7, s: 0.2 }),
  state(e, d, S, w, fresh) { if (fresh) S.anim(e.t, [{ borderRadius: ".12em" }, { borderRadius: ".12em", offset: 0.25 }, { borderRadius: "1.2em" }], { duration: 620, easing: "ease-in-out" }); },
});

const speedStyle = (S) => {
  let kick = 1;
  const ps = Array.from({ length: 70 }, () => ({ a: Math.random() * 6.283, d: Math.random(), v: 0.25 + Math.random() }));
  let col = "";
  S.canvas((c, dt, w, h) => {
    col ||= S.css("--b") || "#fff";
    kick = Math.max(0.12, kick - dt * 2.2);
    c.strokeStyle = col;
    c.lineCap = "round";
    const R = Math.hypot(w, h) / 2;
    for (const p of ps) {
      p.d += dt * p.v * (0.25 + kick * 2.4);
      if (p.d > 1) { p.d = 0.08; p.a = Math.random() * 6.283; }
      const r = p.d * p.d * R, l = (0.01 + kick * 0.09) * R * p.d;
      c.globalAlpha = p.d * 0.8;
      c.lineWidth = 1 + p.d * 2;
      c.beginPath();
      c.moveTo(w / 2 + Math.cos(p.a) * r, h / 2 + Math.sin(p.a) * r);
      c.lineTo(w / 2 + Math.cos(p.a) * (r + l), h / 2 + Math.sin(p.a) * (r + l));
      c.stroke();
    }
  });
  const words = slots({
    ahead: 2, ms: 420, out: 380, exitEase: "cubic-bezier(.5,0,.9,.4)",
    make: (w, S) => S.word(w, { size: 2.6, wt: 900, icon: true }),
    slot: (d) => [{ y: 0.35, c: "--a" }, { x: 0.8, y: -1.45, s: 0.27, c: "--c" }, { x: -0.5, y: -2, s: 0.13, c: "--c", o: 0.7 }][d],
    enter: () => ({ s: 0.03, y: -2.2, o: 0 }),
    exit: () => ({ s: 4.2, y: 1.6, o: 0, b: 0.35 }),
    state: (e, d, S) => d || cycle(S, e.t, 360),
  })(S);
  return { step(i) { kick = 1; words.step(i); } };
};

const lensStyle = slots({
  back: 1, ahead: 1, ms: 440,
  make(w, S) {
    const e = S.word(w, { size: 2, letters: true, max: S.mw * 0.68 });
    bulge(S, e, 0.3);
    return e;
  },
  slot(d, w, S, cur) {
    const ph = cur.i % 3;
    if (!d) return ph === 2 ? { s: 1.45, c: "--b" } : { y: ph ? 0.85 : -0.85, c: "--a" };
    if (d === 1 && ph === 0) return { y: 1.15, o: 0.34, c: "--a" };
    if (d === -1 && ph === 1) return { y: -1.15, o: 0.34, c: "--a" };
    return null;
  },
  enter: (d, w) => (w.i % 3 === 2 ? { s: 0.7, sx: 1.7, o: 0, b: 0.4 } : { y: 2.2, o: 0, b: 0.2 }),
  exit: (d, S, w) => (w.i % 3 === 2 ? { sx: 1.7, o: 0, b: 0.4 } : { y: -2, o: 0, b: 0.25 }),
});

const lensSymbolsStyle = slots({
  back: 2, scope: "line", ms: 520,
  make(w, S) {
    const e = S.word(w, { size: 2.5, letters: true, icon: true });
    bulge(S, e, 0.4);
    return e;
  },
  slot: (d) => [{ y: 0.55, c: "--a" }, { y: -1.35, s: 0.4, c: "--c" }, { y: -2.15, s: 0.19, c: "--c" }][-d],
  enter: () => ({ y: 2.7, sy: 0.4, sx: 1.25, o: 0, b: 0.2 }),
  exit: () => ({ y: -2.7, s: 0.08, o: 0 }),
  state: (e, d, S) => cycle(S, e.t),
});

const twistStyle = slots({
  back: 2, scope: "line", ms: 620,
  make(w, S) {
    const e = S.word(w, { size: 2, wt: 900 });
    e.t.style.transition = "text-shadow .4s";
    return e;
  },
  slot: (d, w) => {
    const lead = w.k && w.k % 2 === 0;
    return [{ y: w.k ? -0.95 : 0, r: 5, c: lead ? "--b" : "--a" }, { y: 0.65, s: 0.62, r: -4, ry: 48, c: "--a", o: 0.8 }, { y: 1.75, s: 0.52, r: 6, ry: 148, c: "--a", o: 0.5 }][-d];
  },
  enter: () => ({ y: -2.4, rx: 80, ry: -50, o: 0 }),
  exit: () => ({ y: 2.7, ry: 230, s: 0.3, o: 0 }),
  state(e, d, S, w) { e.t.style.textShadow = !d && w.k ? extrude(S, e.size, 9, "var(--c)", -0.9, 0.9) : "none"; },
});

const orbitStyle = (S) => {
  const ring = S.el("div", "kv-w", S.root);
  ring.style.cssText = `width:${px(S, 6.6)};height:${px(S, 4.5)};border:${px(S, 0.05)} solid var(--b);border-radius:50%;opacity:.5`;
  let turn = 0;
  const words = slots({
    back: 4, ahead: 1, ms: 600, ease: "cubic-bezier(.35,.1,.15,1)",
    make: (w, S) => S.word(w, { size: 1.75, max: S.mw * 0.7 }),
    slot(d, w, S, cur) {
      if (w.line !== cur.line) return null;
      const finale = cur.k === cur.n - 1 && cur.n > 3;
      if (finale) {
        if (!d) return { y: 0.45, s: 1.45, c: "--b" };
        return d < -3 || d > 0 ? null : { x: (d + 2) * 2.1, y: -1.25, s: 0.38, c: "--a" };
      }
      return { 0: { y: 0.05, r: -2, c: "--a" }, 1: { y: 1.45, s: 0.5, r: 3, c: "--c" }, "-1": { x: 2.35, y: -0.95, r: 36, s: 0.5, c: "--a" }, "-2": { x: 0, y: -1.55, r: 2, s: 0.46, c: "--a" }, "-3": { x: -2.35, y: -0.95, r: -36, s: 0.5, c: "--a" }, "-4": { x: -3, y: 0.7, r: -80, s: 0.3, c: "--c", o: 0.5 } }[d];
    },
    enter: () => ({ y: 2.4, s: 0.2, o: 0 }),
    exit: () => ({ s: 0.1, o: 0 }),
  })(S);
  S.pose(ring, { r: 0, o: 0.5 }, 0);
  return {
    step(i) {
      const w = S.words[i], finale = w.k === w.n - 1 && w.n > 3;
      turn += 34;
      S.pose(ring, { r: turn, o: finale ? 0 : 0.5, s: finale ? 0.4 : 0.55 + Math.min(4, w.k) * 0.14, sx: 1 + 0.12 * (i % 2) }, 700, INOUT);
      words.step(i);
    },
  };
};

/* ---------- whole lines ---------- */

// Words flow like a paragraph; look(e, k) styles each one
const flow = (S, line, box, { size, wt = 800, up, family, stretch, letters, width = 7.5, align = "flex-start", gap = ".02em .26em" }) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `display:flex;flex-wrap:wrap;align-items:baseline;justify-content:${align};gap:${gap};width:${px(S, width)};font-size:${px(S, 1)};line-height:1.02`;
  const es = line.words.map((w, k) => {
    const e = S.el("div", "kv-t", cam);
    const text = up ? w.text.toUpperCase() : w.text;
    const sz = S.fs(text, typeof size === "function" ? size(k, w) : size, { wt, family, stretch, max: width });
    e.style.cssText = `font-size:${px(S, sz)};font-weight:${wt};letter-spacing:-.02em;opacity:0;${family ? `font-family:${fonts(family)};` : ""}${stretch ? `font-stretch:${stretch};` : ""}`;
    if (letters) S.split(e, text);
    else e.textContent = text;
    return e;
  });
  return { cam, es };
};

const focusStyle = byLine((S, line, box, id) => {
  const { cam, es } = flow(S, line, box, { size: 1.5, width: 8.4 });
  const tilt = id % 2 ? 3 : -3;
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.color = "var(--a)"; e.style.opacity = j < k - 3 ? 0.35 : 1; } });
      const e = es[k];
      e.style.color = "var(--b)";
      e.style.opacity = 1;
      S.anim(e, [{ filter: `blur(${S.u * 0.22}px)`, opacity: 0, transform: "translateX(.4em)" }, { filter: "blur(0px)", opacity: 1, transform: "none" }], 420);
      const near = es.slice(Math.max(0, k - 2), k + 1);
      S.camera(cam, near, { max: k ? 1.7 : 1.1, fw: 0.78, fh: 0.6, r: tilt, ms: 800, ease: "cubic-bezier(.3,.7,.2,1)" });
    },
  };
});

const stampStyle = byLine((S, line, box, id) => {
  const { cam, es } = flow(S, line, box, { size: (k) => ((k + id) % 2 ? 2.9 : 1.15), wt: 800, letters: true, width: 9.5 });
  es.forEach((e, k) => { e.style.rotate = `${(k + id) % 2 ? (k % 4 < 2 ? -7 : 6) : 1}deg`; });
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.transition = "opacity .3s"; e.style.opacity = 0.2; } });
      const e = es[k];
      e.style.color = ["var(--c)", "var(--b)", "var(--a)", "var(--b)"][(k + id) % 4];
      e.style.opacity = 1;
      e.ls.forEach((l, i) => S.anim(l, [{ transform: "translateY(-.5em) scale(.1)", opacity: 0 }, { transform: "translateY(.05em) scale(1.12)", opacity: 1, offset: 0.65 }, { transform: "none", opacity: 1 }], { duration: 330, delay: i * 38, easing: "ease-out" }));
      S.camera(cam, k ? [es[k - 1], e] : e, { max: 1.25, fw: 0.84, ms: 600 });
    },
    leave(b) { S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(12%)", opacity: 0 }], 300); },
  };
});

const accordionStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `font-family:"KV Archivo";font-size:${px(S, 1.35)};line-height:1.04;text-align:center;width:max-content;padding:.1em .3em`;
  const per = S.vw < 11 ? 2 : line.words.length > 6 ? 4 : 3;
  let row;
  const es = line.words.map((w, k) => {
    if (k % per === 0) { row = S.el("div", "", cam); row.style.whiteSpace = "nowrap"; }
    const e = S.el("span", "", row, w.text);
    e.row = Math.floor(k / per);
    e.style.cssText = "display:inline-block;margin:0 .13em;opacity:0;font-stretch:62%;font-weight:300;font-style:oblique 10deg";
    return e;
  });
  return {
    say(k) {
      es.forEach((e, j) => { if (j < k) { e.style.color = es[k].row - e.row > 1 ? "var(--c)" : "var(--a)"; } });
      const e = es[k];
      e.style.opacity = 1;
      e.style.color = "var(--b)";
      e.style.fontStretch = "104%";
      e.style.fontWeight = 760;
      S.camera(cam, es.slice(0, k + 1), { max: 2.6, fw: 0.68, fh: 0.7, ms: 620 });
      S.anim(e, [{ fontStretch: "62%", fontWeight: 300, opacity: 0 }, { fontStretch: "125%", fontWeight: 900, opacity: 1, offset: 0.45 }, { fontStretch: "104%", fontWeight: 760, opacity: 1 }], { duration: 640, easing: "ease-in-out" });
    },
  };
});

const flapsStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `width:${px(S, 5)};transform-style:preserve-3d`;
  const es = line.words.map((w, k) => {
    const t = w.text.toUpperCase();
    const size = S.fs(t, 2.3, { wt: 900, family: "KV Archivo", max: 5 });
    const e = S.el("div", "", cam);
    const inner = S.el("div", "", e, t);
    e.style.cssText = `perspective:${px(S, 9)};display:none;margin-bottom:${px(S, 0.04)}`;
    inner.style.cssText = `font:900 ${px(S, size)}/.84 "KV Archivo";text-align:center;transform-origin:50% 0;letter-spacing:-.02em;padding-top:.06em`;
    e.inner = inner;
    e.skew = k % 2 ? -7 : 7;
    return e;
  });
  return {
    say(k) {
      es.forEach((e, j) => { e.style.transition = "opacity .3s"; e.style.opacity = j < k ? 0.36 : 1; });
      const e = es[k];
      e.style.display = "block";
      e.style.color = "var(--a)";
      S.anim(e.inner, [{ transform: `skewY(${e.skew}deg) rotateX(-96deg)`, opacity: 0.2 }, { transform: `skewY(${e.skew}deg) rotateX(14deg)`, opacity: 1, offset: 0.6 }, { transform: `skewY(${e.skew}deg) rotateX(0deg)`, opacity: 1 }], { duration: 520, easing: "ease-out" });
      S.camera(cam, es.slice(Math.max(0, k - 3), k + 1), { max: 1.6, fh: 0.74, fw: 0.8, ms: 520 });
    },
  };
});

const slopeStyle = byLine((S, line, box, id) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.width = px(S, 9);
  let y = 0;
  const es = line.words.map((w, k) => {
    const t = w.text.toUpperCase();
    const size = S.fs(t, 2.5, { wt: 800, family: "KV Archivo", stretch: "condensed", max: 5.4 });
    const e = S.el("div", "", cam);
    const right = (k + id) % 2;
    e.style.cssText = `position:absolute;white-space:nowrap;font:800 ${px(S, size)}/.9 "KV Archivo";font-stretch:66%;letter-spacing:-.03em;top:${px(S, y)};${right ? `left:${px(S, 3.4)}` : `left:${px(S, 0.6 * (k % 3))}`};color:var(${["--c", "--a", "--b"][k % 3]});display:none;rotate:${[-5, -13, 8, -10][k % 4]}deg`;
    S.split(e, t);
    y += size * 0.72;
    return e;
  });
  return {
    say(k) {
      const e = es[k];
      e.style.display = "block";
      S.anim(e, [{ transform: "translateY(1.6em) scale(1.25)" }, { transform: "none" }], 620);
      e.ls.forEach((l, i) => S.anim(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: i * 45 }));
      S.camera(cam, es.slice(Math.max(0, k - 3), k + 1), { max: 1.5, fw: 0.8, fh: 0.74, ms: 640 });
    },
  };
});

const rideStyle = byLine((S, line, box, id) => {
  const cut = line.words.length < 2 ? 1 : Math.ceil(line.words.length / 2);
  const parts = [line.words.slice(0, cut), line.words.slice(cut)];
  const tilt = id % 2 ? 4 : -4;
  const mk = (ws, thin) => {
    const text = ws.map((w) => w.text).join(" ");
    const e = S.el("div", "kv-w", box, text);
    const wt = thin ? 300 : 800;
    e.style.fontWeight = wt;
    e.style.fontSize = px(S, S.fs(text, thin ? 2 : 2.2, { wt }));
    e.style.opacity = 0;
    return e;
  };
  let one, two;
  return {
    say(k) {
      if (!one) { one = mk(parts[0], true); S.enter(one, { y: 1.4, s: 0.55, o: 0 }, { r: tilt, c: "--a" }, 900); }
      if (k >= cut && !two) {
        two = mk(parts[1], false);
        S.pose(one, { y: -1.05, r: tilt, c: "--a", o: 0.55 }, 900, INOUT);
        S.enter(two, { y: 2.6, s: 0.4, o: 0 }, { y: 0.95, r: tilt, c: "--b" }, 900);
      }
    },
    leave(b) { S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-14%) scale(1.06)", opacity: 0 }], 420); },
  };
});

const COMMON = /^(the|a|an|and|or|of|to|in|on|at|is|it|i|im|i'm|my|me|we|be|by|for|so|no|under|over|with|der|die|das|den|dem|ein|eine|und|oder|ich|du|er|sie|es|wir|ist|im|am|an|auf|in|zu|mit|von|so|was|wie|dass)$/i;
const posterStyle = byLine((S, line, box) => {
  const cam = S.el("div", "kv-cam", box);
  cam.style.cssText = `display:flex;align-items:center;gap:${px(S, 0.55)};padding:${px(S, 0.4)};width:max-content`;
  const last = line.words.length - 1;
  let host;
  const es = line.words.map((w, k) => {
    const small = COMMON.test(w.text.replace(/[^\p{L}']/gu, "")) && k !== last && last > 0;
    if (small && host && !host.tag) {
      const e = S.el("div", "kv-tape", host, w.text);
      e.style.cssText = `position:absolute;left:28%;top:34%;font-size:.42em;rotate:7deg;font-weight:800;opacity:0;letter-spacing:-.01em`;
      host.tag = e;
      e.host = host;
      e.small = true;
      return e;
    }
    const e = S.el("div", small ? "kv-tape" : "", cam, w.text);
    const size = small ? 1 : S.fs(w.text, 3.6, { max: S.mw * 0.86 });
    e.style.cssText = `position:relative;white-space:nowrap;font-weight:800;letter-spacing:-.03em;font-size:${px(S, size)};line-height:1.05;opacity:0;${small ? "writing-mode:vertical-rl" : `color:var(--a);text-shadow:${extrude(S, size, 4, "var(--c)", 1, 1)}`}`;
    e.small = small;
    host = small ? null : e;
    return e;
  });
  return {
    say(k) {
      const e = es[k];
      e.style.transition = "none";
      e.style.opacity = 1;
      if (e.small) {
        S.anim(e, [{ transform: "scale(1.9) rotate(-14deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,1.4,.4,1)" });
        if (e.host) { e.host.style.transition = "color .25s"; e.host.style.color = "color-mix(in srgb, var(--a) 45%, transparent)"; }
      } else {
        S.anim(e, [{ transform: "translateX(1.1em)", opacity: 0 }, { transform: "none", opacity: 1 }], 380);
        es.forEach((o, j) => { if (j < k && !o.host) { o.style.transition = "opacity .3s"; o.style.opacity = 0.35; } });
      }
      S.camera(cam, e.host || e, { max: 1.15, fw: 0.86, ms: 520 });
    },
  };
});

const tilesStyle = byLine((S, line, box, id) => {
  if (id % 2 === 0) {
    let old;
    return {
      say(k, w) {
        if (old) S.leave(old, [{ opacity: 1 }, { opacity: 0, transform: "scale(.4) translateX(-60%)" }], 260);
        const e = S.el("div", "", box);
        e.style.cssText = "position:absolute;inset:0";
        const t = S.el("div", "kv-w", e);
        t.style.transform = "translate(-50%,-50%)";
        S.split(t, w.text);
        const size = Math.min(S.vh * 0.72, (S.vw * 1.35) / Math.max(1, w.text.length * 0.52));
        t.style.fontSize = px(S, size);
        t.style.color = "var(--a)";
        t.ls.forEach((l, i) => S.anim(l, [{ opacity: 0, transform: "translateY(.16em) rotate(9deg)", filter: `blur(${S.u * 0.2}px)` }, { opacity: 1, transform: `rotate(${(i % 3) - 1}deg)`, filter: "blur(0px)" }], { duration: 340, delay: i * 40 }));
        const over = Math.max(0, w.text.length * 0.52 * size - S.vw * 0.94) / 2;
        S.anim(e, [{ transform: `translateX(${over * S.u}px) scale(.82)` }, { transform: `translateX(${-over * S.u}px) scale(1.05)` }], { duration: Math.max(500, w.dur * 1000), easing: "ease-in-out" });
        const ic = S.icon(w);
        if (ic) { ic.style.cssText = `position:absolute;right:${px(S, 0.7)};top:${px(S, 1.3)};font-size:${px(S, 1.3)};color:var(--b)`; e.append(ic); }
        old = e;
      },
    };
  }
  const n = line.words.length, cols = S.vw < 11 ? 1 : 2, rows = Math.ceil(n / cols);
  const back = S.el("div", "", box);
  back.style.cssText = "position:absolute;inset:0;background:var(--b);opacity:.1";
  const tiles = [];
  return {
    say(k, w) {
      const r = Math.floor(k / cols), solo = k === n - 1 && n % cols === 1;
      const split = 0.5 + (rnd(id * 7 + r) - 0.5) * 0.34;
      const left = k % cols === 0;
      const e = S.el("div", "kv-tile", box, w.text);
      const width = solo || cols === 1 ? 1 : left ? split : 1 - split;
      const h = 84 / rows;
      e.style.cssText = `left:${(left || solo ? 0 : split) * 100}%;width:${width * 100}%;top:${8 + r * h}%;height:${h}%;background:var(--b);font-size:${px(S, S.fs(w.text, Math.min(2.4, (S.vh * h) / 170), { wt: 700, max: S.vw * width * 0.84 }))};transform-origin:${left ? "0" : "100%"} 50%`;
      tiles.forEach((t) => { t.style.transition = "background .35s,color .35s"; t.style.background = "color-mix(in srgb, var(--b) 24%, transparent)"; t.style.color = "var(--a)"; });
      tiles.push(e);
      const ic = S.icon(w);
      if (ic) { ic.style.cssText = "position:absolute;right:.3em;top:.4em;font-size:.45em"; e.append(ic); }
      S.anim(e, [{ transform: "scaleX(0)", color: "transparent" }, { transform: "scaleX(1.03)", offset: 0.6 }, { transform: "none" }], 460);
    },
  };
});

const bendStyle = byLine((S, line, box, id) => {
  let old, group = -1, ws = [], e;
  const next = (k) => {
    const g = Math.floor(k / 2);
    if (g === group) return false;
    group = g;
    ws = line.words.slice(g * 2, g * 2 + 2);
    if (old) S.leave(old, [{ transform: "none", opacity: 1 }, { transform: "scaleY(0)", opacity: 0 }], 170);
    old = e = S.el("div", "", box);
    e.style.cssText = "position:absolute;inset:0";
    return true;
  };
  return {
    say(k) {
      const fresh = next(k), kind = (group + id) % 4, text = ws.map((w) => w.text).join(" ");
      const j = k - group * 2;
      if (kind === 3) {
        const t = S.el("div", "kv-w", e, ws[j].text);
        const many = ws.length > 1;
        t.style.fontSize = px(S, S.fs(ws[j].text, 2.6, { max: many ? S.vw * 0.43 : S.mw }));
        S.enter(t, { y: j ? 3 : -3, o: 0, r: j ? -30 : 30 }, { x: many ? (j ? 0.225 : -0.225) * S.vw : 0, y: j ? 0.35 : -0.35, r: j ? 8 : -8, c: j ? "--c" : "--b" }, 620, BACK);
        return;
      }
      if (!fresh) {
        if (e.main) S.anim(e.main, [{ transform: "scale(1,1)" }, { transform: "scale(1.05,.84)", offset: 0.35 }, { transform: "scale(1,1)" }], 420);
        e.words?.[j] && (e.words[j].style.opacity = 1);
        return;
      }
      const t = S.el("div", "kv-w", e);
      const m = S.el("div", "", t);
      e.main = m;
      e.words = ws.map((w, n) => {
        const s = S.el("span", "", m, (n ? " " : "") + w.text);
        s.style.cssText = `white-space:pre;transition:opacity .15s;opacity:${n ? 0.18 : 1}`;
        return s;
      });
      t.style.fontSize = px(S, S.fs(text, 4.2, { max: S.vw * 0.92 }));
      if (kind === 1) {
        const b = S.el("i", "kv-band", t);
        b.style.cssText = `inset:-.5em -.9em;border-radius:.08em/.3em`;
        t.style.fontSize = px(S, S.fs(text, 2.4, { max: S.vw * 0.62 }));
        S.anim(b, [{ transform: "scale(.2,1.4)" }, { transform: "scale(1.06,.94)", offset: 0.6 }, { transform: "none" }], 560);
      }
      S.pose(t, { c: ["--b", "--on", "--a"][kind] }, 0);
      S.anim(m, [{ transform: "scale(1.5,.05)" }, { transform: "scale(.94,1.35)", offset: 0.5 }, { transform: "scale(1,1)" }], 520);
      if (kind === 2) S.anim(t, [{ letterSpacing: "-.02em" }, { letterSpacing: ".03em" }], { duration: 900 });
    },
  };
});

const tickerStyle = byLine((S, line, box, id) => {
  const kind = id % 3;
  let old;
  if (kind === 0) {
    const pill = S.el("div", "kv-w", box);
    pill.style.cssText = `width:${px(S, 5)};height:${px(S, 1.5)};background:var(--b);border-radius:9em`;
    S.pose(pill, { b: 0.22 }, 0);
    const belt = S.el("div", "", box, `${line.text}  ·  `.repeat(8));
    belt.style.cssText = `position:absolute;top:calc(50% - ${px(S, 1.75)});left:0;white-space:pre;font-size:${px(S, 0.55)};font-weight:500;color:var(--c)`;
    S.anim(belt, [{ transform: "translateX(-4%)" }, { transform: "translateX(-34%)" }], { duration: 16000, easing: "linear" });
    const b2 = belt.cloneNode(true);
    b2.style.top = `calc(50% + ${px(S, 1.15)})`;
    box.append(b2);
    S.anim(b2, [{ transform: "translateX(-34%)" }, { transform: "translateX(-4%)" }], { duration: 16000, easing: "linear" });
  }
  return {
    say(k, w) {
      if (old) { const o = old; S.pose(o, { ...o._p, x: kind === 0 ? -3 : 0, o: 0, b: 0.15 }, 240); S.later(() => o.remove(), 260); }
      const e = (old = S.word(w, { size: [1.05, 2.4, 0.95][kind], wt: kind === 0 ? 400 : 800, max: kind === 0 ? 4.4 : S.mw * 0.8 }));
      box.append(e);
      if (kind === 0) S.enter(e, { x: 3, o: 0 }, { c: "--on" }, 380);
      else if (kind === 1) {
        const b = S.el("i", "kv-band", e.t);
        b.style.cssText = "inset:-.02em -.12em;opacity:.28;border:.03em solid var(--b);transform-origin:0 50%";
        S.enter(e, { s: 0.55 }, { c: "--a" }, 420);
        S.anim(b, [{ transform: "scaleX(0)" }, { transform: "none" }], { duration: Math.min(700, 200 + w.dur * 500), easing: "ease-out" });
      } else S.enter(e, { sy: 3.4, o: 0, b: 0.12 }, { c: "--a" }, 300);
    },
  };
});

/* ---------- pages, scenes, screens ---------- */

const filler = (S, from, chars) => {
  let t = "", i = from;
  while (t.length < chars && S.lines.length) { t += `${S.lines[((i % S.lines.length) + S.lines.length) % S.lines.length].text} `; i++; }
  return t;
};

const paperVars = (S) => {
  S.root.style.setProperty("--pt", "color-mix(in srgb, var(--a) 40%, #3a2f33)");
  S.root.style.setProperty("--ph", "#1d1216");
  S.root.style.background = "color-mix(in srgb, var(--b) 12%, #e9e6ee)";
};

const newspaperStyle = (S) => {
  paperVars(S);
  const rows = [-3.1, -2.35, 1.15, 1.85, 2.65].map((y, n) => {
    const e = S.el("div", "kv-fill", S.root);
    e.style.cssText += `top:calc(50% + ${px(S, y)});font-size:${px(S, 0.5)};color:var(--pt);filter:blur(${S.u * [0.09, 0.05, 0, 0.02, 0.08][n]}px);opacity:${[0.4, 0.55, 0.9, 0.75, 0.45][n]}`;
    return e;
  });
  let row;
  S.el("div", "kv-grain", S.root);
  return {
    step(i) {
      const w = S.words[i], W = S.words;
      row?.remove();
      row = S.el("div", "kv-clip-row", S.root);
      const add = (t, css) => { const e = S.el("span", "", row, t); e.style.cssText = css; return e; };
      const side = `font-size:${px(S, 0.62)};color:var(--pt);font-weight:400`;
      const cut = Math.floor(w.k / 2) * 2, pair = [W[cut + w.first], w.k % 2 ? w : null].filter(Boolean).map((x) => x.text).join(" ");
      const room = S.vw < 11 ? 0 : 2;
      if (room) add(W.slice(Math.max(0, w.first + cut - room), w.first + cut).map((x) => x.text).join(" "), side);
      const t = add(pair, `background:var(--b);color:#2a0f06;font-weight:800;padding:.02em .22em .08em;font-size:${px(S, S.fs(pair, 1.35, { max: S.vw * 0.46 }))}`);
      if (room) add(W.slice(i + 1, i + 1 + room).map((x) => x.text).join(" "), side);
      S.anim(t, [{ transform: `scale(${w.k % 2 ? 1.08 : 1.28}) rotate(${i % 2 ? 2 : -2}deg)` }, { transform: "none" }], 240);
      S.anim(row, [{ marginLeft: `${(rnd(i) - 0.5) * S.u}px` }, { marginLeft: "0px" }], 300);
      rows.forEach((e, n) => {
        const full = filler(S, w.line + n * 3 + (i % 4), 110);
        e.textContent = full.slice(0, S.vw < 11 ? 38 : 54 + Math.floor(rnd(i + n) * 14));
        e.style.marginLeft = `${(rnd(i * 3 + n) - 0.5) * S.u * 1.4}px`;
        e.style.fontWeight = rnd(i + n * 5) > 0.72 ? 800 : 400;
      });
    },
  };
};

const markerStyle = (S) => {
  paperVars(S);
  let id = -1, page, marks;
  const build = (n) => {
    const p = S.el("div", "kv-page");
    p.style.cssText = `font-size:${px(S, S.vw < 11 ? 0.62 : 0.68)};left:50%;top:0;width:${px(S, S.vw * 1.9)};margin-left:${px(S, S.vw * -0.95)}`;
    p.append(`${filler(S, n + 9, 1100)}`);
    const cur = S.el("span", "cur", p);
    marks = S.lines[n].words.map((w, k) => { const m = S.el("mark", "", cur, w.text + (k < S.lines[n].words.length - 1 ? " " : "")); m.style.transitionDuration = `${Math.min(0.6, w.dur)}s`; return m; });
    p.append(` ${filler(S, n + 23, 1300)}`);
    S.root.prepend(p);
    cur.style.cssText = `display:inline-block;max-width:${S.W * 0.86}px`; // keeps the phrase in one piece
    p.y = S.H / 2 - cur.offsetTop - cur.offsetHeight / 2;
    const room = S.W * 0.4;
    p.x = Math.max(-room, Math.min(room, p.offsetWidth / 2 - cur.offsetLeft - cur.offsetWidth / 2));
    p.style.transformOrigin = `${p.offsetWidth / 2 - p.x}px ${S.H / 2 - p.y}px`;
    p.style.transform = `translate(${p.x}px,${p.y}px) rotate(-1.2deg)`;
    return p;
  };
  S.el("div", "kv-grain", S.root);
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        id = w.line;
        const old = page;
        page = build(id);
        if (old) {
          S.anim(old, [{ transform: `translate(${old.x}px,${old.y}px) rotate(-1.2deg)`, filter: "blur(0px)", opacity: 1 }, { transform: `translate(${old.x}px,${old.y - S.H * 0.7}px) rotate(-1.2deg)`, filter: `blur(${S.u * 0.2}px)`, opacity: 0 }], { duration: 300, easing: "ease-in" });
          S.anim(page, [{ transform: `translate(${page.x}px,${page.y + S.H * 0.7}px) rotate(-1.2deg)`, filter: `blur(${S.u * 0.2}px)`, opacity: 0 }, { transform: `translate(${page.x}px,${page.y}px) rotate(-1.2deg)`, filter: "blur(0px)", opacity: 1 }], 460);
          S.later(() => old.remove(), 320);
        }
      }
      marks[w.k]?.classList.add("on");
    },
  };
};

const chromeStyle = (S) => {
  let id = -1, box;
  const bg = S.el("div", "", S.root);
  bg.style.cssText = "position:absolute;inset:0;transition:background .12s";
  return {
    step(i) {
      const w = S.words[i], g = w.first + Math.floor(w.k / 2) * 2, kind = (Math.floor(w.k / 2) + w.line) % 3;
      if (g !== id) {
        id = g;
        box?.remove();
        bg.style.background = ["#000", "#f6f6f6", "radial-gradient(56% 78% at 50% 50%, #fff 60%, #bdbdbd 100%)"][kind];
        box = S.el("div", "kv-w", S.root);
        const text = S.words.slice(g, Math.min(g + 2, w.first + w.n)).map((x) => x.text).join(" ");
        box.wide = S.fs(text.toUpperCase(), kind === 2 ? 1.05 : 3, { wt: 700, family: kind === 2 ? "KV Outfit" : "KV Bodoni", max: S.mw * 0.94 });
        box.style.fontSize = px(S, box.wide);
        S.pose(box, { sy: kind === 2 ? 1 : 1.55 }, 0);
        S.anim(box, [{ scale: "1.06" }, { scale: "1" }], { duration: 1800, easing: "ease-out" });
      }
      const e = S.el("span", kind === 2 ? "" : "kv-silver", box, (i > g ? " " : "") + w.text);
      e.style.whiteSpace = "pre";
      if (kind === 2) e.style.cssText = "white-space:pre;color:#1a1a1a;font-weight:500;letter-spacing:-.01em;text-shadow:-.5em 0 .1em rgba(0,0,0,.14)";
      else e.style.backgroundImage = kind ? "linear-gradient(100deg,#000 10%,#777 32%,#111 48%,#8a8a8a 70%,#000)" : "linear-gradient(100deg,#555 8%,#fff 30%,#8b8b8b 47%,#f4f4f4 66%,#777)";
      S.anim(e, [{ opacity: 0, clipPath: "inset(-10% 100% -10% 0)" }, { opacity: 1, clipPath: "inset(-10% -5% -10% 0)" }], { duration: 330, easing: "ease-out" });
    },
  };
};

const typing = (S, e, text, ms) => {
  // reveal characters with a timer so the caret follows
  if (S.jump) return void (e.textContent += text);
  const chars = [...text];
  const base = e.textContent;
  let n = 0;
  const each = Math.max(14, Math.min(70, ms / chars.length));
  const tick = () => { e.textContent = base + chars.slice(0, ++n).join(""); if (n < chars.length) S.later(tick, each); };
  tick();
};

const codeStyle = (S) => {
  const list = S.el("div", "kv-cam", S.root);
  let id = -1, rows = [], cur;
  const place = () => {
    rows.forEach((r, k) => {
      const d = rows.length - 1 - k;
      r.style.transition = S.jump ? "none" : `transform .45s ${OUT}, opacity .45s, filter .45s`;
      r.style.transform = `translate(-50%,-50%) translate(${S.W / 2}px,${S.H / 2 - (d ? 0.55 + d * 0.72 : 0) * S.u}px) scale(${d ? 0.5 : 1})`;
      r.style.opacity = [1, 0.55, 0.28, 0][Math.min(3, d)];
      r.style.filter = d > 1 ? `blur(${S.u * 0.03 * d}px)` : "none";
    });
    while (rows.length > 4) rows.shift().remove();
  };
  const shape = (l, n) => {
    const ws = l.words.map((w) => w.text.replace(/[.,;!?]+$/, ""));
    const c = ws.length, kind = c < 2 ? 0 : n % 3;
    return ws.map((t, k) => (kind === 0 ? [k ? " " : "// ", t, ""] : kind === 1 ? [k === 0 ? "" : k === c - 1 ? "(" : ".", t, k === c - 1 ? ")" : ""] : [k ? ". " : "", t, k === c - 1 ? ";" : ""]));
  };
  let bits;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== id) {
        id = w.line;
        cur?.querySelector(".kv-block")?.remove();
        bits = shape(S.lines[id], id);
        cur = S.el("div", "", list);
        const full = bits.flat().join("");
        const icons = S.lines[id].words.filter((x) => S.icon(x)).length;
        cur.style.cssText = `position:absolute;white-space:pre;font-weight:700;letter-spacing:-.01em;font-size:${px(S, S.fs(full, 1.25, { max: S.mw * 0.92 - icons * 1.2 }))};color:var(${["--c", "--a", "--b"][id % 3]})`;
        S.el("span", "kv-block", cur);
        rows.push(cur);
        place();
      }
      const end = cur.querySelector(".kv-block"), [pre, text, post] = bits[w.k];
      end.before(pre);
      const ic = S.icon(w);
      if (ic) end.before(ic);
      const t = S.el("span", "");
      end.before(t);
      typing(S, t, text + post, w.dur * 700);
    },
  };
};

const searchBoxStyle = byLine((S, line, box, id) => {
  const kind = id % 3;
  if (kind === 0) {
    const f = S.el("div", "kv-w", box);
    f.style.fontSize = px(S, S.fs(`${line.text}      `, 0.95, { wt: 500, max: S.mw * 0.86 }));
    const field = S.el("div", "kv-field", f);
    field.style.minWidth = "11em";
    const t = S.el("span", "", field);
    S.el("i", "kv-caret", field);
    const go = icon("arrow-up");
    field.append(go);
    go.style.cssText = "margin-left:auto;font-style:normal;width:1.35em;height:1.35em;border-radius:50%;background:var(--b);color:var(--on);display:grid;place-items:center;font-size:.85em";
    S.enter(f, { y: 0.8, s: 0.9, o: 0 }, { r: -1 }, 420);
    return { say: (k, w) => typing(S, t, (k ? " " : "") + w.text, w.dur * 700) };
  }
  if (kind === 1) {
    const c = S.el("div", "kv-w", box);
    c.style.cssText = `font-size:${px(S, S.vw < 11 ? 0.85 : 1.05)};width:${px(S, Math.min(8.5, S.mw))}`;
    S.pose(c, {}, 0);
    const list = S.el("div", "", c);
    const f = S.el("div", "kv-field", c);
    f.style.cssText = "margin-top:.6em;height:1.7em;opacity:.92";
    S.el("i", "kv-caret", f);
    let t;
    return {
      say(k, w) {
        if (k % 2 === 0) {
          const b = S.el("div", "kv-bubble", list);
          t = S.el("span", "", b);
          S.anim(b, [{ transform: "scale(.4) translateY(1em)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 320, easing: BACK });
        }
        typing(S, t, (k % 2 ? " " : "") + w.text, w.dur * 500);
      },
    };
  }
  const spot = S.el("div", "kv-w", box);
  spot.style.cssText = `width:${px(S, 9)};height:${px(S, 9)};border-radius:50%;background:radial-gradient(closest-side,#0b0708 35%,transparent)`;
  S.enter(spot, { s: 0.3, o: 0 }, {}, 700);
  const text = S.el("div", "", box);
  text.style.cssText = "position:absolute;inset:0";
  const { cam, es } = flow(S, line, text, { size: (k) => [1.1, 0.75, 1.5][k % 3], wt: 700, width: 5.6, align: "center" });
  return {
    say(k) {
      es[k].style.opacity = 1;
      es[k].style.color = k % 3 === 1 ? "#fff" : k % 3 ? "var(--b)" : "var(--a)";
      S.anim(es[k], [{ opacity: 0, filter: `blur(${S.u * 0.15}px)`, transform: "scale(1.5)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }], 380);
      S.camera(cam, es.slice(0, k + 1), { max: 1.2, fw: 0.5, fh: 0.42, ms: 500 });
    },
  };
});

const titleCardsStyle = byLine((S, line, box, id) => {
  const kind = id % 4;
  const cw = Math.min(S.vw * 0.9, 11.5), ch = Math.min(S.vh * 0.74, cw * 0.62);
  const wrap = S.el("div", "kv-w", box);
  wrap.style.fontSize = px(S, 1);
  const card = S.el("div", "kv-card", wrap);
  const dark = kind === 1;
  card.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};background:${dark ? "#0e0f15" : "#eceaef"};color:${dark ? "var(--a)" : "#1d1216"};letter-spacing:-.01em`;
  S.enter(wrap, { s: 0.94, o: 0 }, {}, 380);
  const label = (css, size, max = cw * 0.86) => {
    const e = S.el("div", "", card);
    e.style.cssText = `position:absolute;white-space:pre;font-weight:800;font-size:${px(S, S.fs(line.text, size, { max }))};${css}`;
    return e;
  };
  if (kind === 0) {
    const t = label("left:50%;top:50%;transform:translate(-50%,-50%)", 1.3);
    const s = S.el("span", "", t);
    S.el("i", "kv-caret", t).style.setProperty("--caret", "#2a7fff");
    let flip = false;
    return {
      say(k, w) {
        if (k === 0) s.style.background = "color-mix(in srgb, var(--b) 55%, transparent)";
        const p = k === 0 ? s : S.el("span", "");
        if (k) t.lastChild.before(p);
        typing(S, p, (k ? " " : "") + w.text, w.dur * 700);
        if (!flip && k >= line.words.length / 2) { flip = true; card.style.background = "#0e0f15"; t.style.color = "var(--a)"; }
      },
    };
  }
  if (kind === 1) {
    // a small map: the route grows with every word
    const n = line.words.length, pts = [[8, 88]];
    for (let k = 0; k < n; k++) { const [x, y] = pts.at(-1); const st = 84 / n; pts.push(k % 2 ? [x + st * 0.6, y] : [x + st * 1.1, y - Math.min(60 / n + 8, y - 14)]); }
    const last = pts.at(-1);
    const roads = Array.from({ length: 9 }, (_, k) => `<path d="M${k * 13 - 4} 0 L${k * 13 + 6 * rnd(id + k)} 100 M0 ${k * 13 + 3} L100 ${k * 13 - 5 * rnd(id * 3 + k)}"/>`).join("");
    card.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><g stroke="var(--c)" stroke-opacity=".28" stroke-width=".5" fill="none">${roads}</g><path class="r" d="M${pts.map((p) => p.join(" ")).join(" L")}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" fill="none" stroke="var(--b)" stroke-width="1.6" stroke-linejoin="round"/></svg>`);
    const route = card.querySelector(".r");
    const pin = icon("map-marker");
    card.append(pin);
    pin.style.cssText = `position:absolute;left:${last[0]}%;top:${last[1]}%;transform:translate(-50%,-92%);font-size:${px(S, 1.1)};color:var(--a);opacity:0`;
    const t = label(`left:${px(S, 0.45)};bottom:${px(S, 0.35)};text-shadow:0 0 .3em #0e0f15,0 0 .2em #0e0f15`, 1);
    let len = 0;
    const total = pts.slice(1).reduce((a, p, k) => a + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
    return {
      say(k, w) {
        S.el("span", "", t, (k ? " " : "") + w.text);
        len += Math.hypot(pts[k + 1][0] - pts[k][0], pts[k + 1][1] - pts[k][1]) / total;
        route.style.transition = S.jump ? "none" : `stroke-dashoffset ${Math.max(0.25, Math.min(1.2, w.dur))}s ease-out`;
        route.style.strokeDashoffset = 1 - len;
        if (k === n - 1) { pin.style.opacity = 1; S.anim(pin, [{ translate: "0 -1.4em" }, { translate: "0 0" }], { duration: 420, easing: BACK }); }
      },
    };
  }
  if (kind === 2) {
    const t = label(`left:${px(S, 0.5)};bottom:${px(S, 0.35)}`, 1.1);
    return {
      say(k, w) {
        S.el("span", "", t, (k ? " " : "") + w.text);
        if (k > 5) return;
        const p = S.el("div", "kv-photo");
        t.before(p);
        if (S.song?.cover) p.style.backgroundImage = `url("${S.song.cover}")`;
        p.style.backgroundPosition = `${rnd(k + id) * 100}% ${rnd(k * 3 + id) * 100}%`;
        p.style.backgroundSize = `${130 + rnd(k) * 130}%`;
        const end = `translate(-50%,-50%) translate(${(rnd(k + 2) - 0.5) * 12}%,${(rnd(k + 5) - 0.5) * 8}%) rotate(${(rnd(k + id * 2) - 0.5) * 22}deg)`;
        S.anim(p, [{ transform: `${end} translateY(130%) rotate(24deg)` }, { transform: end }], 480);
      },
    };
  }
  const rows = Array.from({ length: 9 }, (_, k) => {
    const e = S.el("div", "kv-wall", card, `${line.text}   `.repeat(12));
    e.style.cssText += `;top:${k * 13 - 8}%;font-size:${px(S, 0.72)};rotate:-7deg;color:${k === 4 ? "#1d1216" : "var(--c)"};opacity:${1 - Math.abs(k - 4) * 0.17}`;
    S.anim(e, [{ transform: `translateX(${k % 2 ? -12 : 0}%)` }, { transform: `translateX(${k % 2 ? 0 : -12}%)` }], { duration: 14000, easing: "linear" });
    return e;
  });
  let pill;
  return {
    say(k, w) {
      pill?.remove();
      pill = S.word(w, { size: 1.7, max: cw * 0.7 });
      card.append(pill);
      S.el("i", "kv-band", pill.t).style.cssText = "inset:-.12em -.4em;border-radius:1em";
      S.enter(pill, { s: 0.7, o: 0 }, { c: "--on" }, 260, BACK);
      rows[4].style.color = "var(--a)";
    },
  };
});

const starrySkyStyle = (S) => {
  let col = "", kick = 0;
  const stars = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random(), p: Math.random() * 6 }));
  S.canvas((c, dt, w, h) => {
    col ||= S.css("--b") || "#fff";
    kick = Math.max(0, kick - dt * 1.5);
    c.fillStyle = col;
    for (const s of stars) {
      s.p += dt * (1 + s.r);
      s.x = (s.x + dt * 0.006 * (0.3 + s.r) * (1 + kick * 8)) % 1;
      c.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(s.p));
      const z = (1 + s.r * 2.4) * (1 + kick * 0.6);
      c.fillRect(s.x * w, s.y * h, z, z);
    }
  });
  const lines = byLine((S, line, box, id) => {
    const n = line.words.length, kind = id % 3, R = Math.min(S.vw * 0.36, 4.6);
    const len = line.words.map((w) => w.text.length + 1.2), sum = len.reduce((a, b) => a + b, 0);
    let run = 0;
    const mids = len.map((l) => (run += l) - l / 2).map((m) => m / sum);
    const small = Math.min(0.62, 10.5 / (sum * 1.15), 0.62 * (S.vw / 14));
    // free places on the sky: arc, zigzag or ring
    const at = (k) => {
      const q = n < 2 ? 0.5 : mids[k];
      if (kind === 0) { const a = Math.PI * (1.08 + q * 0.84); return [Math.cos(a) * R * 1.12, Math.sin(a) * R * 0.72 + 2, ((a - Math.PI * 1.5) * 180) / Math.PI * 0.62]; }
      if (kind === 1) return [(q - 0.5) * R * 1.9, (k % 2 ? 1 : -1) * 1.05, (rnd(id + k) - 0.5) * 22];
      const a = -Math.PI / 2 + (k / Math.max(3, n)) * Math.PI * 2;
      return [Math.cos(a) * R * 1.05, Math.sin(a) * 2.35, (rnd(k) - 0.5) * 14];
    };
    const svg = `<svg style="position:absolute;inset:0;width:100%;height:100%"><path d="M${line.words.map((_, k) => { const p = at(k); return `${S.W / 2 + p[0] * S.u} ${S.H / 2 + p[1] * S.u}`; }).join(" L")}" fill="none" stroke="var(--b)" stroke-width="${S.u * 0.045}" stroke-dasharray="${S.u * 0.22} ${S.u * 0.2}" opacity=".5"/></svg>`;
    box.insertAdjacentHTML("beforeend", svg);
    S.anim(box.firstChild, [{ opacity: 0 }, { opacity: 1 }], 900);
    const es = [];
    const max = Math.max(2.2, (R * 2.5) / Math.max(1, Math.min(n, 4)));
    return {
      say(k, w) {
        kick = 1;
        es.forEach((e, j) => { const p = at(j); S.pose(e, { x: p[0], y: p[1], r: p[2], s: small, c: "--c", o: 0.85 }, 520); });
        const e = S.word(w, { size: 2.2, max: S.mw * 0.6, letters: true });
        e.t.classList.add("kv-dotted");
        e.style.filter = "none";
        box.append(e);
        es.push(e);
        const p = at(k), big = Math.min(1.3, Math.max(0.8, (max * 1.5) / e.wide));
        const lim = Math.max(0, S.vw / 2 - (e.wide * big) / 2 - 0.3);
        S.enter(e, { s: big * 1.5, o: 0 }, { x: Math.max(-lim, Math.min(lim, p[0])), y: p[1], r: p[2] * 0.6, s: big, c: "--a" }, 420);
        e.t.ls.forEach((l, i) => S.anim(l, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: i * 35 }));
      },
      leave(b) { S.leave(b, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(1.15) rotate(5deg)", filter: `blur(${S.u * 0.25}px)` }], 420); },
    };
  })(S);
  return { step: (i) => lines.step(i) };
};

export const STYLES = [
  { id: "stack", name: { en: "Stack", de: "Stapel" }, make: stackStyle },
  { id: "symbols", name: { en: "Symbols", de: "Symbole" }, make: symbolsStyle },
  { id: "frames", name: { en: "Frames", de: "Rahmen" }, make: framesStyle },
  { id: "roller", name: { en: "Roller", de: "Rolle" }, make: rollerStyle },
  { id: "tiles", name: { en: "Tiles", de: "Kacheln" }, make: tilesStyle },
  { id: "slope", name: { en: "Slope", de: "Schräg" }, make: slopeStyle },
  { id: "sticker", name: { en: "Sticker", de: "Aufkleber" }, make: stickerStyle },
  { id: "stamp", name: { en: "Stamp", de: "Stempel" }, make: stampStyle },
  { id: "bend", name: { en: "Bend", de: "Biegung" }, make: bendStyle },
  { id: "kick", name: { en: "Kick", de: "Rückstoß" }, make: kickStyle },
  { id: "accordion", name: { en: "Accordion", de: "Akkordeon" }, make: accordionStyle },
  { id: "lens", name: { en: "Lens", de: "Linse" }, make: lensStyle },
  { id: "lens-symbols", name: { en: "Lens with symbols", de: "Linse mit Symbolen" }, make: lensSymbolsStyle },
  { id: "ride", name: { en: "Ride", de: "Kamerafahrt" }, make: rideStyle },
  { id: "orbit", name: { en: "Orbit", de: "Umlauf" }, make: orbitStyle },
  { id: "focus", name: { en: "Focus", de: "Fokus" }, make: focusStyle },
  { id: "starry-sky", name: { en: "Starry sky", de: "Sternenhimmel" }, make: starrySkyStyle },
  { id: "outlines", name: { en: "Outlines", de: "Umrisse" }, make: outlinesStyle },
  { id: "relief", name: { en: "Relief", de: "Relief" }, make: reliefStyle },
  { id: "flaps", name: { en: "Flaps", de: "Klappen" }, make: flapsStyle },
  { id: "twist", name: { en: "Twist", de: "Drehung" }, make: twistStyle },
  { id: "speed", name: { en: "Speed", de: "Tempo" }, make: speedStyle },
  { id: "poster", name: { en: "Poster", de: "Plakat" }, make: posterStyle },
  { id: "ticker", name: { en: "Ticker", de: "Laufschrift" }, make: tickerStyle },
  { id: "newspaper", name: { en: "Newspaper", de: "Zeitung" }, make: newspaperStyle },
  { id: "chrome", name: { en: "Chrome", de: "Chrom" }, make: chromeStyle },
  { id: "marker", name: { en: "Marker", de: "Textmarker" }, make: markerStyle },
  { id: "bubbles", name: { en: "Bubbles", de: "Sprechblasen" }, make: bubblesStyle },
  { id: "search-box", name: { en: "Search box", de: "Suchfeld" }, make: searchBoxStyle },
  { id: "code", name: { en: "Code", de: "Code" }, make: codeStyle },
  { id: "title-cards", name: { en: "Title cards", de: "Titelkarten" }, make: titleCardsStyle },
];
