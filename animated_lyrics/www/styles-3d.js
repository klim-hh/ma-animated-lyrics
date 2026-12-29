// Lyric animations with real depth: the words stand in a room, and the room moves.
// Same rules as in styles.js: every style returns { step(i) }, lengths are in units.
import { BACK, INOUT, OUT, byLine, px, rnd } from "./styles.js";

const MID = " translate(-50%,-50%)";
const at = (S, x, y, z) => `translate3d(${x * S.u}px,${y * S.u}px,${z * S.u}px)`;
const dark = (v, p) => `color-mix(in srgb, var(${v}) ${p}%, #07050c)`;
const quick = (w, ms) => Math.min(ms, Math.max(180, w.dur * 850)); // fast words need fast moves
// typeface of a line: say = the text as it is set, type = its css, fit = the size at which it stays inside max
const say = (f, t) => (f.up ? t.toLocaleUpperCase("de") : t);
const type = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};letter-spacing:${f.ls || "-.02em"};`;
const fit = (S, f, text, size, max = S.mw) => S.fs(say(f, text), size * (f.k || 1), { ...f, max });
const wide = (S, f, text) => 1 / fit(S, f, text, 1e9, 1);
/** Gives a word its own pair of colours. */
const tint = (S, e, n) => { e.style.setProperty("--a", S.tone(n)); e.style.setProperty("--b", S.tone(n + 1)); return e; };
const tall = (S) => S.vw < 11;

/** A stage with a vanishing point. The returned world is moved, the things in it stay where they are. */
const space = (S, parent, deep) => {
  const v = S.el("div", "kv-space", parent);
  v.style.perspective = px(S, deep);
  const world = S.el("div", "kv-world", v);
  world.view = v;
  return world;
};
const put = (S, parent, text, size, css = "") => {
  const e = S.el("div", "kv-p", parent, text);
  e.style.cssText = `font-size:${px(S, size)};${css}`;
  return e;
};
const move = (S, e, t, ms, ease = OUT) => {
  e.style.transition = !ms || S.jump ? "none" : `transform ${ms}ms ${ease}, opacity ${Math.round(ms * 0.6)}ms ease`;
  e.style.transform = t;
};
/** Letters with thickness: chunky 16-bit voxel extrusion layers behind the front face. */
const solid = (S, parent, f, text, size, { n = 8, deep = 1.05 } = {}) => {
  const g = S.el("div", "kv-world kv-free", parent);
  for (let i = n - 1; i >= 0; i--) {
    const e = put(S, g, say(f, text), size, type(f) + (i ? `color:${dark("--b", 76 - (i / n) * 44)}` : ""));
    e.classList.add(i ? "kv-lay" : "kv-grad");
    e.style.transform = at(S, 0, 0, (0.5 - i / (n - 1)) * deep) + MID;
  }
  return g;
};
/** Shared crisp pixel-dithered horizontal bands + integer-snapped square pixel stars behind 3D scenes. */
const pxBack = (S, n = 24) => {
  const colors = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || "#f2e9d8");
  const pts = Array.from({ length: n }, (_, k) => ({
    x: rnd(k * 5 + 1),
    y: rnd(k * 9 + 3),
    s: k % 4 === 0 ? 4 : 2,
    c: k % 3 === 0 ? colors[k % colors.length] : "#f2efe8",
    ph: rnd(k * 13 + 2) * 6.28,
  }));
  let clock = 0;
  S.canvas((g, dt, w, h) => {
    clock += dt;
    g.imageSmoothingEnabled = false;
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      g.fillStyle = row % 2 === 0 ? "rgba(255,255,255,0.022)" : "rgba(0,0,0,0.075)";
      g.fillRect(0, row * bandH, w, bandH);
    }
    for (const p of pts) {
      g.globalAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(clock * 2.2 + p.ph));
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x * w), Math.floor(p.y * h), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
};
const stars = (S, n = 80) => {
  const p = Array.from({ length: n }, () => [Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() + 0.03]);
  const st = { v: 0.1 }, color = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`));
  S.canvas((g, dt, w, h) => {
    g.imageSmoothingEnabled = false;
    st.v += (0.09 - st.v) * Math.min(1, dt * 3);
    for (let k = 0; k < p.length; k++) {
      const q = p[k];
      g.fillStyle = color[k % 6];
      if ((q[2] -= st.v * dt) < 0.04) q[2] = 1;
      const raw = (0.026 * S.u) / q[2];
      const r = raw > 5 ? 6 : raw > 3 ? 4 : 2;
      g.globalAlpha = Math.min(0.82, 1.05 - q[2]);
      g.fillRect(Math.floor(w / 2 + ((q[0] / q[2]) * w) / 3), Math.floor(h / 2 + ((q[1] / q[2]) * h) / 3), r, r);
    }
    g.globalAlpha = 1;
  });
  return st;
};
/** Keeps the things near i alive: make(j) builds one, show(e, d, fresh) says how it looks d steps away. */
const around = (S, count, back, ahead, make, show) => {
  const live = new Map();
  return (i) => {
    for (const [j, e] of live) if (j < i - back || j > i + ahead) { live.delete(j); e.remove(); }
    for (let j = Math.max(0, i - back); j <= Math.min(count - 1, i + ahead); j++) {
      const fresh = !live.has(j);
      if (fresh) live.set(j, make(j));
      show(live.get(j), j - i, fresh, j);
    }
  };
};
/** A line whose words light up one after the other. */
const words = (S, e, line, f, n) => {
  e.textContent = "";
  return line.words.map((w, k) => { if (k) e.append(" "); return tint(S, S.el("span", "kv-say", e, say(f, w.text)), n + k); });
};
const light = (es, k) => es.forEach((e, j) => {
  e.style.color = j <= k ? "var(--a)" : "";
  e.classList.toggle("now", j === k);
  e.classList.toggle("kv-px-active", j === k);
});

/* ---------- one word at a time ---------- */

const block = (S) => {
  pxBack(S, 28);
  const world = space(S, S.root, 10);
  let old;
  return {
    step(i) {
      const w = S.words[i], d = i % 2 ? 1 : -1;
      if (old) {
        const o = old;
        S.anim(o, [{ transform: `${at(S, d * 8, 0, -7)} rotateX(0deg) rotateY(${d * 125}deg) scale3d(.02,.02,.02)` }], { duration: 230, easing: "cubic-bezier(.5,.1,.8,.6)" });
        S.later(() => o.remove(), 230);
      }
      const f = S.face(w.line), g = (old = tint(S, solid(S, world, f, w.text, fit(S, f, w.text, 3, S.mw * 0.84)), i));
      const total = Math.max(760, w.dur * 1000 + 350), into = quick(w, 480) / total;
      S.anim(g, [
        { transform: `${at(S, -d * 5, 1.5, -10)} rotateX(-75deg) rotateY(${-d * 100}deg) scale3d(.1,.1,.1)`, easing: OUT },
        { transform: `${at(S, 0, 0, 0)} rotateX(11deg) rotateY(${d * 36}deg) scale3d(1,1,1)`, offset: into, easing: "ease-in-out" },
        { transform: `${at(S, 0, 0, 0.3)} rotateX(-8deg) rotateY(${-d * 22}deg) scale3d(1,1,1)` },
      ], { duration: total, easing: "linear" });
    },
  };
};

const fold = (S) => {
  pxBack(S, 24);
  const world = space(S, S.root, 9);
  let old;
  // a paper strip: every letter hangs on the edge of the one before it
  const bend = (j, a) => `rotateY(${j ? (j % 2 ? -2 : 2) * a : a}deg)`;
  return {
    step(i) {
      const w = S.words[i], ms = quick(w, 520);
      if (old) {
        const o = old;
        o.parts.forEach((p, j) => S.anim(p, [{ transform: bend(j, 88) }], { duration: 210, easing: "ease-in" }));
        S.anim(o, [{ transform: `${at(S, 0, -4.6, -5)} rotateX(50deg) rotateY(0deg)` }], { duration: 300, easing: "ease-in" });
        S.later(() => o.remove(), 290);
      }
      const g = (old = S.el("div", "kv-world kv-free", world));
      const f = S.face(w.line), ls = [...say(f, w.text)], size = fit(S, f, w.text, 2.6, S.mw * 0.78 * (1 - Math.min(0.18, ls.length * 0.012)));
      let parent = g, sum = 0;
      g.parts = ls.map((c, j) => {
        const p = S.el("div", "kv-fold", parent, c), own = S.tone(i + j);
        p.style.cssText = `${type(f)}letter-spacing:0;font-size:${px(S, size)};left:${j ? "100%" : 0};background:${j % 2 ? `color-mix(in srgb, ${own} 80%, #000)` : own}`;
        sum += p.offsetWidth;
        parent = p;
        return p;
      });
      const d = i % 2 ? 1 : -1, end = `${at(S, -(sum / S.u) * 0.485, 0, 0)} rotateX(${-12 * d}deg) rotateY(${7 * d}deg)`;
      S.anim(g, [{ transform: `${at(S, 0, 2.6, -4)} rotateX(-60deg) rotateY(0deg)` }, { transform: end }], ms);
      g.parts.forEach((p, j) => S.anim(p, [{ transform: bend(j, 88) }, { transform: bend(j, 13) }], { duration: ms + 160, easing: "cubic-bezier(.3,1.25,.5,1)" }));
    },
  };
};

const shatter = (S) => {
  const sparks = [];
  const colors = [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || "#f2e9d8");
  S.canvas((g, dt, w, h) => {
    g.imageSmoothingEnabled = false;
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      g.fillStyle = row % 2 === 0 ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.07)";
      g.fillRect(0, row * bandH, w, bandH);
    }
    for (let k = sparks.length - 1; k >= 0; k--) {
      const p = sparks[k];
      p.life += dt;
      if (p.life >= p.max) { sparks.splice(k, 1); continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += h * 0.24 * dt;
      g.globalAlpha = Math.max(0, 1 - p.life / p.max);
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x), Math.floor(p.y), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
  const world = space(S, S.root, 8);
  let old;
  const spin = (n, a) => `rotateX(${(rnd(n) - 0.5) * a}deg) rotateY(${(rnd(n + 3) - 0.5) * a}deg) rotateZ(${(rnd(n + 7) - 0.5) * a * 0.6}deg)`;
  return {
    step(i) {
      const w = S.words[i], ms = quick(w, 560);
      for (let k = 0; k < 18; k++) {
        const ang = (k / 18) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
        const spd = (0.14 + Math.random() * 0.36) * Math.min(S.W, S.H);
        sparks.push({ x: S.W / 2, y: S.H / 2, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.08, s: k % 3 === 0 ? 5 : 3, c: colors[(i + k) % colors.length], life: 0, max: 0.45 + Math.random() * 0.3 });
      }
      if (sparks.length > 160) sparks.splice(0, sparks.length - 160);
      if (old) {
        const o = old;
        o.ls.forEach((l, j) => {
          const q = j - (o.ls.length - 1) / 2;
          S.anim(l, [{ transform: `${at(S, q * 0.9 + (rnd(i + j) - 0.5) * 4, (rnd(i * 3 + j) - 0.5) * 7, 4.5 + rnd(j + i) * 2)} ${spin(i + j * 5, 300)}`, opacity: 0 }], { duration: 380, easing: "cubic-bezier(.4,0,.9,.6)" });
        });
        S.later(() => o.remove(), 390);
      }
      const f = S.face(w.line), e = (old = put(S, world, null, fit(S, f, w.text, 3, S.mw * 0.86), type(f)));
      e.classList.add("kv-free");
      S.split(e, say(f, w.text)).forEach((l, j) => { l.style.color = S.tone(i + j); l.style.textShadow = "4px 4px 0 #09080c"; });
      const d = i % 2 ? 1 : -1, t = (a) => `rotateX(${a * 0.3}deg) rotateY(${a}deg)${MID}`;
      S.anim(e, [{ transform: t(-14 * d) }, { transform: t(14 * d) }], { duration: Math.max(900, w.dur * 1000 + 300), easing: "ease-in-out" });
      e.ls.forEach((l, j) => S.anim(l, [
        { transform: `${at(S, (rnd(i * 7 + j) - 0.5) * 13, (rnd(i * 5 + j * 3) - 0.5) * 9, -9 + rnd(j * 9 + i) * 12)} ${spin(i * 11 + j, 720)}`, opacity: 0 },
        { opacity: 1, offset: 0.45 },
        { transform: `${at(S, 0, 0, 0)} rotateX(0deg) rotateY(0deg) rotateZ(0deg)`, opacity: 1 },
      ], { duration: ms, delay: Math.min(140, j * 14) * (ms / 560) }));
    },
  };
};

/* ---------- a line at a time ---------- */

const cube = (S) => {
  pxBack(S, 22);
  return byLine((S, line, box, id) => {
    const roll = id % 2 === 1, W = roll ? Math.min(11, S.vw * 0.8) : Math.min(6, S.vw * 0.62), H = roll ? 3.4 : 3.9, D = roll ? H : W, f = S.face(id);
    const world = tint(S, space(S, box, 13), id);
    const face = (w, h, t) => {
      const e = S.el("div", "kv-face", world);
      e.style.cssText = `${type(f)}width:${px(S, w)};height:${px(S, h)};transform:${t}${MID}`;
      return e;
    };
    const side = [0, 1, 2, 3].map((n) => face(W, H, `${roll ? `rotateX(${-90 * n}deg)` : `rotateY(${90 * n}deg)`} translateZ(${px(S, D / 2)})`));
    for (const q of [1, -1]) face(D, roll ? H : D, `${roll ? `rotateY(${90 * q}deg)` : `rotateX(${90 * q}deg)`} translateZ(${px(S, (roll ? W : H) / 2)})`).style.background = dark("--b", 58);
    const fill = (j) => {
      const w = line.words[j], e = tint(S, side[((j % 4) + 4) % 4], id + j);
      e.textContent = w ? say(f, w.text) : "";
      e.style.fontSize = px(S, w ? fit(S, f, w.text, roll ? 2.5 : 1.9, W * 0.88) : 1);
    };
    let last = null;
    return {
      say(k, w) {
        if (last === null || k !== last + 1) for (let j = k - 2; j < k + 2; j++) fill(j);
        else fill(k + 1); // this side is turned away right now
        side.forEach((e, n) => { const on = n === k % 4; e.style.backgroundColor = on ? "var(--a)" : dark("--a", 52); e.style.color = on ? "var(--ton)" : `color-mix(in srgb, var(--a) 72%, #fff)`; });
        const t = roll ? `rotateY(18deg) rotateX(${90 * k - 9}deg)` : `rotateX(-15deg) rotateY(${17 - 90 * k}deg)`;
        move(S, world, `${at(S, 0, 0, -D / 2)} ${t}`, last === null ? 0 : quick(w, 460), "cubic-bezier(.3,1.3,.5,1)");
        if (last === null) S.anim(world.view, [{ transform: "scale(.15) rotate(-25deg)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: quick(w, 480), easing: BACK });
        last = k;
      },
      leave: (b) => S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-30%) scale(.3)", opacity: 0 }], 300),
    };
  })(S);
};

const carousel = (S) => {
  pxBack(S, 24);
  return byLine((S, line, box, id) => {
    const f = S.face(id);
    const base = tall(S) ? 1.45 : 1.8, gap = 0.75;
    const size = line.words.map((w) => fit(S, f, w.text, base, S.mw * 0.72));
    const len = line.words.map((w, k) => wide(S, f, w.text) * size[k] + gap);
    const sum = len.reduce((a, b) => a + b, 0), circ = Math.max(sum, 2 * Math.PI * (tall(S) ? 3 : 4.4)), r = circ / (2 * Math.PI);
    let pos = 0;
    const ang = len.map((l) => { const a = ((pos + l / 2) / sum) * 360; pos += l; return a; });
    const world = space(S, box, 11);
    for (const y of [-1.35, 1.35]) {
      const o = S.el("i", "kv-ring", world);
      o.style.cssText = `--c:${S.tone(id + (y > 0 ? 2 : 4))};width:${px(S, r * 2)};height:${px(S, r * 2)};transform:translateY(${px(S, y)}) rotateX(90deg)${MID}`;
    }
    const es = line.words.map((w, k) => tint(S, put(S, world, say(f, w.text), size[k], type(f) + "color:var(--a)"), id + k));
    let last = null;
    return {
      say(k, w) {
        const ms = quick(w, 560);
        es.forEach((e, j) => {
          const off = Math.cos(((ang[j] - ang[k]) * Math.PI) / 180);
          e.classList.toggle("kv-px-active", j === k);
          e.style.opacity = j === k ? 1 : 0.2 + 0.5 * Math.max(0, off);
          move(S, e, `rotateY(${ang[j]}deg) translateZ(${px(S, r)}) scale(${j === k ? 1.24 : 1})${MID}`, last === null ? 0 : ms);
        });
        move(S, world, `${at(S, 0, 0, -r)} rotateX(-10deg) rotateY(${-ang[k]}deg)`, last === null ? 0 : ms);
        if (last === null) S.anim(world.view, [{ transform: "translateY(35%) scale(.6)", opacity: 0 }, { transform: "none", opacity: 1 }], quick(w, 460));
        last = k;
      },
      leave: (b) => S.leave(b, [{ transform: "none", opacity: 1 }, { transform: "translateY(-35%) scale(.7)", opacity: 0 }], 320),
    };
  })(S);
};

/* ---------- the whole song in one place ---------- */

const crawl = (S) => {
  stars(S, 60);
  const v = S.el("div", "kv-space kv-fog", S.root), W = tall(S) ? S.vw * 0.92 : 10.5;
  v.style.perspective = px(S, 6.5);
  const plane = S.el("div", "kv-plane", v);
  plane.style.cssText = `width:${px(S, W)};margin-left:${px(S, -W / 2)};font-size:${px(S, tall(S) ? 1 : 1.15)}`;
  const rows = S.lines.map((l, j) => {
    const f = S.face(j), e = tint(S, S.el("div", "", plane, say(f, l.text)), j);
    e.style.cssText += `${type(f)}font-size:${f.k || 1}em`;
    return e;
  });
  let cur = -1, es;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        if (rows[cur]) { rows[cur].textContent = say(S.face(cur), S.lines[cur].text); rows[cur].className = ""; }
        cur = w.line;
        es = words(S, rows[cur], S.lines[cur], S.face(cur), cur);
        rows[cur].className = "on";
      }
      light(es, w.k);
      const row = rows[cur], y = row.offsetTop + row.offsetHeight * (0.35 + (0.5 * (w.k + 1)) / w.n);
      move(S, plane, `rotateX(46deg) translateY(${-y}px)`, Math.max(500, Math.min(1400, w.dur * 1300)), "ease-out");
    },
  };
};

const drum = (S) => {
  pxBack(S, 20);
  const world = space(S, S.root, 11), r = 4.3, a = 29;
  let es, cur = -1;
  const show = around(S, S.lines.length, 3, 3, (j) => {
    const f = S.face(j), text = S.lines[j].text, one = fit(S, f, text, 1.5, S.mw * 0.86), many = one < 0.8 * (f.k || 1);
    const long = S.lines[j].words.reduce((a, w) => (w.text.length > a.length ? w.text : a), "");
    const e = tint(S, put(S, world, say(f, text), many ? fit(S, f, long, text.length < 40 ? 0.95 : 0.75, S.mw * 0.78) : one, type(f) + (many ? `white-space:normal;text-wrap:balance;text-align:center;width:${px(S, S.mw * 0.8)}` : "")), j);
    e.style.transform = `rotateX(${-a * j}deg) translateZ(${px(S, r)})${MID}`;
    return e;
  }, (e, d, fresh, j) => {
    if (e.es && d) { e.textContent = say(S.face(j), S.lines[j].text); e.es = null; }
    e.style.transition = S.jump ? "none" : "opacity .4s";
    e.style.opacity = [1, 0.62, 0.28, 0][Math.abs(d)];
    e.style.color = d ? "var(--a)" : "var(--fg)";
    if (!d && !e.es) es = e.es = words(S, e, S.lines[j], S.face(j), j);
  });
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const far = cur < 0 || Math.abs(w.line - cur) > 3;
        cur = w.line;
        show(cur);
        move(S, world, `${at(S, 0, 0, -r)} rotateY(${cur % 2 ? 7 : -7}deg) rotateX(${a * cur}deg)`, far ? 0 : 620, "cubic-bezier(.3,1.3,.5,1)");
      }
      light(es, w.k);
      S.anim(es[w.k], [{ filter: "brightness(1.8)" }, { filter: "brightness(1)" }], 320);
    },
  };
};

const flight = (S) => {
  const st = stars(S, 110), world = space(S, S.root, 8), D = 7;
  // neighbours stand far apart, so that the next word never hides behind this one
  const spot = (j) => ({ x: Math.cos(j * 2.4) * (tall(S) ? 1.7 : 4.6), y: Math.sin(j * 2.4) * (tall(S) ? 4.6 : 2.9), r: (rnd(j * 2.3 + 8) - 0.5) * 26, ry: (rnd(j + 5) - 0.5) * 50 });
  const show = around(S, S.words.length, 1, 3, (j) => {
    const p = spot(j), w = S.words[j], f = S.face(w.line), e = tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 2.4, S.mw * 0.82), type(f) + "opacity:0;color:var(--a)"), j);
    e.p = p;
    e.offsetWidth;
    return e;
  }, (e, d, fresh, j) => {
    move(S, e, `${at(S, e.p.x, e.p.y, -j * D)} rotateZ(${e.p.r}deg) rotateY(${d ? e.p.ry : 0}deg)${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 520));
    e.style.opacity = d < 0 ? 0 : [1, 0.7, 0.42, 0.18][d];
    if (d < 0 && !S.jump) e.style.transitionDuration = ".3s,.16s,.3s";
  });
  return {
    step(i) {
      const p = spot(i);
      st.v = 1.5;
      show(i);
      move(S, world, `rotateZ(${-p.r}deg) ${at(S, -p.x, -p.y, i * D)}`, quick(S.words[i], 560));
    },
  };
};

const board = (S) => {
  pxBack(S, 18);
  const box = S.el("div", "kv-board", S.root), ABC = "ABCDEFGHIKLMNOPRSTUVWZ";
  let cur = -1, cols = 0, cells = [], spots = [];
  const lay = (line, n) => { // where every letter goes: break the line, then centre it
    const rows = [[]];
    let x = 0;
    line.words.forEach((w, k) => {
      const ls = [...w.text.toLocaleUpperCase("de")];
      if (x && x + 1 + Math.min(ls.length, n) > n) { rows.push([]); x = 0; } else if (x) x++;
      for (const c of ls) { if (x === n) { rows.push([]); x = 0; } rows[rows.length - 1].push([x++, c, k]); }
    });
    return rows;
  };
  const flap = (c, ch, delay) => {
    if (c.ch === ch) return;
    c.ch = ch;
    const id = (c.turn = (c.turn || 0) + 1);
    const put1 = (t, wait) => S.later(() => {
      if (c.turn !== id) return;
      c.t.textContent = t;
      S.anim(c.t, [{ transform: "rotateX(88deg)", filter: "brightness(.35)" }, { transform: "rotateX(0deg)", filter: "brightness(1)" }], { duration: 95, easing: "ease-in" });
    }, wait);
    if (ch !== " " && !S.jump) put1(ABC[Math.floor(rnd(delay + id * 7) * ABC.length)], delay);
    put1(ch, delay + (ch === " " || S.jump ? 0 : 75));
  };
  const grid = (line, f) => {
    const least = tall(S) ? 7 : 4;
    let n = tall(S) ? 9 : 16, rows, w, h;
    for (; ; n += 2) {
      rows = lay(line, n); w = Math.min(tall(S) ? 0.92 : 0.84, (S.vw * 0.9) / n); h = w * 1.5;
      if (Math.max(least, rows.length) * h < S.vh * 0.8 || n > 60) break;
    }
    const high = Math.max(least, rows.length);
    if (n !== cols || cells.length !== n * high || f !== type.last) {
      type.last = f;
      cols = n;
      box.textContent = "";
      box.style.cssText = `grid-template-columns:repeat(${n},${px(S, w)});grid-auto-rows:${px(S, h)};${type(f)}letter-spacing:0;font-size:${px(S, S.fs("W", w * 1.12, { ...f, max: w * 0.95 }))};perspective:${px(S, 6)}`;
      cells = Array.from({ length: n * high }, () => { const c = S.el("div", "", box); c.t = S.el("span", "", c, " "); c.ch = " "; return c; });
    }
    const top = Math.floor((high - rows.length) / 2);
    spots = line.words.map(() => []);
    rows.forEach((r, y) => { const x0 = Math.floor((n - (r.length ? r[r.length - 1][0] + 1 : 0)) / 2); for (const [x, c, k] of r) spots[k].push([(top + y) * n + x0 + x, c]); });
  };
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) { cur = w.line; grid(S.lines[cur], S.base || S.plain(cur)); }
      const want = new Map();
      spots.forEach((s, k) => { if (k <= w.k) s.forEach(([at1, c], j) => want.set(at1, [c, k, j])); });
      cells.forEach((c, n) => {
        const [ch, k, j] = want.get(n) || [" ", -1, 0];
        if (k >= 0) c.style.color = S.tone(cur + k);
        c.style.background = k === w.k ? `color-mix(in srgb, ${S.tone(cur + k)} 34%, var(--bg))` : "";
        flap(c, ch, ch === " " ? (n % cols) * 7 : Math.min(j * 24, w.dur * 500));
      });
    },
  };
};

const globe = (S) => {
  pxBack(S, 26);
  const r = tall(S) ? 3.5 : 3.8, world = space(S, S.root, 11), lon = (j) => j * 25.7, lat = (j) => [0, 31, -31][j % 3];
  for (const t of ["rotateY(0deg)", "rotateY(60deg)", "rotateY(120deg)", "rotateX(90deg)", `translateY(${px(S, -r * 0.6)}) rotateX(90deg) scale(.8)`, `translateY(${px(S, r * 0.6)}) rotateX(90deg) scale(.8)`]) {
    const o = S.el("i", "kv-ring", world);
    o.style.cssText = `--c:${S.tone(world.childElementCount)};width:${px(S, r * 1.96)};height:${px(S, r * 1.96)};transform:${t}${MID}`;
  }
  const show = around(S, S.words.length, 7, 6, (j) => { const w = S.words[j], f = S.face(w.line); return tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 1, Math.min(4.4, S.mw * 0.5)), type(f) + "color:var(--a)"), j); }, (e, d, fresh, j) => {
    e.classList.toggle("kv-px-active", d === 0);
    move(S, e, `rotateY(${lon(j)}deg) rotateX(${lat(j)}deg) translateZ(${px(S, d ? r : r * 1.12)}) scale(${d ? 1 : 1.78})${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 480), d ? OUT : BACK);
    e.style.opacity = d ? (Math.abs(d) < 3 ? 0.7 : Math.abs(d) < 5 ? 0.36 : 0.15) : 1;
  });
  return { step(i) { show(i); move(S, world, `${at(S, 0, 0, -r)} rotateX(${-lat(i)}deg) rotateY(${-lon(i)}deg)`, quick(S.words[i], 560)); } };
};

const helix = (S) => {
  pxBack(S, 26);
  const r = tall(S) ? 2.7 : 3.9, a = 47, up = tall(S) ? 1.35 : 1.05, world = space(S, S.root, 10);
  const show = around(S, S.words.length, 6, 5, (j) => { const w = S.words[j], f = S.face(w.line); return tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, 1.15, S.mw * 0.42), type(f) + "color:var(--a)"), j); }, (e, d, fresh, j) => {
    e.classList.toggle("kv-px-active", d === 0);
    move(S, e, `rotateY(${j * a}deg) ${at(S, 0, j * up, r)} scale(${d ? 1 : 1.92})${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 480), d ? OUT : BACK);
    e.style.opacity = d ? (1 - Math.abs(d) * 0.13) * (Math.cos((d * a * Math.PI) / 180) > 0 ? 0.75 : 0.32) : 1;
  });
  return { step(i) { show(i); move(S, world, `${at(S, 0, 0, -r)} rotateX(-7deg) rotateY(${-i * a}deg) translateY(${px(S, -i * up)})`, quick(S.words[i], 560)); } };
};

const room = (S) => {
  const P = 6.2, d = 8, world = space(S, S.root, P), W = tall(S) ? 9.6 : 14, H = tall(S) ? 11 : 7;
  for (const t of ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"]) {
    const w = S.el("i", "kv-wallgrid", world);
    w.style.cssText = `--c:${S.tone(world.childElementCount)};width:${px(S, d)};height:${px(S, d)};--g:${px(S, d / 8)};transform:${t} translateZ(${px(S, -d)}) scale(1.985)${MID}`; // walls that touch exactly make Chrome lose parts of them
  }
  let cur = -1, page, es;
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const far = cur < 0;
        cur = w.line;
        // wall, ceiling, next wall, floor, and so on around the room
        const kind = cur % 4, yaw = 90 * (Math.floor(cur / 4) * 2 + (kind > 1 ? 1 : 0)), p = [0, -90, 0, 90][kind];
        if (page) { const o = page; o.style.transition = "opacity .5s"; o.style.opacity = 0; S.later(() => o.remove(), 520); }
        const f = S.face(cur), line = S.lines[cur], long = Math.max(...line.words.map((x) => wide(S, f, x.text)));
        const n = line.words.reduce((sum, x) => sum + wide(S, f, x.text) + 0.26, 0) / 0.57;
        page = S.el("div", "kv-p kv-page3", world);
        page.style.cssText = `${type(f)}width:${px(S, W)};font-size:${px(S, Math.min(3 * (f.k || 1), W / long, Math.sqrt((W * H) / (n * 0.74))))};transform:rotateY(${-yaw}deg) rotateX(${p}deg) translateZ(${px(S, -d)})${MID}`;
        es = line.words.map((x, k) => { const e = tint(S, S.el("span", "", page, say(f, x.text)), cur + k); e.style.opacity = 0; e.style.color = "var(--a)"; return e; });
        move(S, world, `${at(S, 0, 0, P)} rotateX(${-p}deg) rotateY(${yaw}deg)`, far ? 0 : 620, INOUT);
      }
      es.forEach((e, k) => {
        if (k <= w.k && !e.on) { e.on = true; e.style.opacity = 1; S.anim(e, [{ transform: `${at(S, 0, 0, 6)} rotateX(95deg)`, opacity: 0 }, { transform: `${at(S, 0, 0, 0)} rotateX(0deg)`, opacity: 1 }], { duration: quick(w, 480), easing: "cubic-bezier(.3,1.3,.5,1)" }); }
      });
    },
  };
};

export const DEEP = [
  { id: "3d-block", name: { en: "Block", de: "Block" }, make: block },
  { id: "3d-cube", name: { en: "Cube", de: "Würfel" }, make: cube },
  { id: "3d-crawl", name: { en: "Crawl", de: "Vorspann" }, make: crawl },
  { id: "3d-carousel", name: { en: "Carousel", de: "Karussell" }, make: carousel },
  { id: "3d-drum", name: { en: "Drum", de: "Walze" }, make: drum },
  { id: "3d-flight", name: { en: "Flight", de: "Flug" }, make: flight },
  { id: "3d-globe", name: { en: "Globe", de: "Globus" }, make: globe },
  { id: "3d-helix", name: { en: "Helix", de: "Wendel" }, make: helix },
  { id: "3d-room", name: { en: "Room", de: "Raum" }, make: room },
  { id: "3d-fold", name: { en: "Fold", de: "Faltung" }, make: fold },
  { id: "3d-shatter", name: { en: "Shatter", de: "Splitter" }, make: shatter },
  { id: "3d-split-flap", name: { en: "Split-flap", de: "Klapptafel" }, make: board },
];
