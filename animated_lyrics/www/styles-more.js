// 12 additional lyric animations: 3 each in 3D, single words, whole lines and scenes.
// Same rules as in styles.js: every style returns { step(i) }, lengths are in units.
import { BACK, INOUT, OUT, byLine, px, rnd } from "./styles.js";
import { LANG } from "./texts.js";

const T = {
  en: {
    page: "PAGE",
    issue: "ISSUE",
    stage: "STAGE",
    coin: "INSERT COIN",
    bonus: "★ BONUS STAGE ★",
    ready: "READY — GO!",
    now: "★ NOW SHOWING ★",
    scene: "SCENE",
    deck: "33⅓ RPM · STEREO",
  },
  de: {
    page: "SEITE",
    issue: "AUSGABE",
    stage: "LEVEL",
    coin: "MÜNZE EINWERFEN",
    bonus: "★ BONUS-RUNDE ★",
    ready: "BEREIT — LOS!",
    now: "★ JETZT IM KINO ★",
    scene: "SZENE",
    deck: "33⅓ U/MIN · STEREO",
  },
}[LANG];

const MID = " translate(-50%,-50%)";
const at = (S, x, y, z) => `translate3d(${x * S.u}px,${y * S.u}px,${z * S.u}px)`;
const quick = (w, ms) => Math.min(ms, Math.max(180, w.dur * 850));
const tall = (S) => S.vw < 11;
const say = (f, t) => (f.up ? t.toLocaleUpperCase("de") : t);
const type = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};letter-spacing:${f.ls || "-.02em"};`;
const fit = (S, f, text, size, max = S.mw) => S.fs(say(f, text), size * (f.k || 1), { ...f, max });
const wide = (S, f, text) => 1 / fit(S, f, text, 1e9, 1);
const tint = (S, e, n) => { e.style.setProperty("--a", S.tone(n)); e.style.setProperty("--b", S.tone(n + 1)); return e; };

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
  e.style.transition = !ms || S.jump ? "none" : `transform ${ms}ms ${ease}, opacity ${Math.round(ms * 0.6)}ms ease, color ${ms}ms ease`;
  e.style.transform = t;
};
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
const room = (S, e) => {
  const c = getComputedStyle(e), n = (k) => parseFloat(c[k]) || 0;
  return [
    Math.max(1, (e.clientWidth - n("paddingLeft") - n("paddingRight")) / S.u),
    Math.max(1, (e.clientHeight - n("paddingTop") - n("paddingBottom")) / S.u),
  ];
};
/** Largest font size at which `items` ({ text, f }) wrap comfortably inside w x h units. */
const fillBox = (S, items, w, h, max = 1.6, lh = 1.38, gapEm = 0.28, padEm = 0.16) => {
  const ws = items.map((x) => (wide(S, x.f, say(x.f, x.text)) + padEm) * (x.k || 1));
  const maxW = Math.max(0.1, ...ws);
  for (let s = max; s > 0.2; s *= 0.94) {
    let rows = 1, x = 0;
    for (const v of ws) {
      const adv = v * s, gap = gapEm * s;
      if (x && x + gap + adv > w) { rows++; x = adv; } else x += (x ? gap : 0) + adv;
    }
    if (rows * s * lh <= h && maxW * s <= w) return s;
  }
  return 0.2;
};
/** Shrinks `el` in layout space until it fits cleanly inside `box` without clipping. */
const shrinkToFit = (S, box, el, sz) => {
  const c = getComputedStyle(box);
  const maxW = Math.max(1, box.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0) + 1);
  const maxH = Math.max(1, box.clientHeight - (parseFloat(c.paddingTop) || 0) - (parseFloat(c.paddingBottom) || 0) + 1);
  let s = sz;
  for (let n = 0; n < 24 && s > 0.2; n++) {
    if (el.scrollHeight <= maxH && el.scrollWidth <= maxW) break;
    s *= 0.92;
    el.style.fontSize = px(S, s);
  }
  return s;
};
const trailText = (S, w, i, n = 2) => S.words.slice(Math.max(w.first, i - n), i).map((x) => x.text).join(" ");
const paletteHex = (S) => [0, 1, 2, 3, 4, 5].map((k) => S.css(`--t${k}`) || ["#ff4d6d", "#ffc400", "#2ee6a6", "#29b6ff", "#a66bff", "#ff6ad5"][k]);

/* ---------- 3D ---------- */

const tunnel = (S) => {
  S.el("div", "kv-m-tun-bg", S.root);
  const world = space(S, S.root, 9);
  const N = 8, D = 3.2, span = N * D;
  const gw = tall(S) ? 7.8 : 11.8, gh = tall(S) ? 9.6 : 7.0;
  const gates = Array.from({ length: N }, (_, k) => {
    const g = S.el("div", "kv-m-gate", world);
    const col = S.tone(k);
    g.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};border-color:${col};box-shadow:0 0 ${px(S, 0.45)} ${col},inset 0 0 ${px(S, 0.35)} ${col};border-radius:${px(S, k % 2 ? 1.8 : 0.35)};`;
    g.prevZ = null;
    return g;
  });
  const show = around(S, S.words.length, 1, 2, (j) => {
    const w = S.words[j], f = S.face(w.line);
    const e = tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, tall(S) ? 2.15 : 2.55, S.mw * 0.8), type(f)), j);
    e.classList.add("kv-m-tun-w");
    e.style.opacity = "0";
    return e;
  }, (e, d, fresh, j) => {
    const col = S.tone(j);
    e.style.color = d === 0 ? "#ffffff" : col;
    e.style.textShadow = d === 0 ? `0 0 ${px(S, 0.12)} #fff,0 0 ${px(S, 0.42)} ${col},0 ${px(S, 0.08)} 0 color-mix(in srgb,${col} 65%,#000)` : `0 0 ${px(S, 0.25)} ${col}`;
    const z = d < 0 ? 4.8 : -d * 5.2;
    const y = d < 0 ? 0.6 : d === 0 ? 0.45 : d === 1 ? (tall(S) ? -3.6 : -3.1) : (tall(S) ? -6.2 : -5.4);
    const r = d === 0 ? 0 : (j % 2 ? 5 : -5) * Math.min(1, Math.abs(d));
    move(S, e, `${at(S, 0, y, z)} rotateZ(${r}deg)${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 480));
    e.style.opacity = d < 0 ? "0" : d === 0 ? "1" : d === 1 ? "0.48" : "0.2";
  });
  return {
    step(i) {
      const shift = i * D * 0.58;
      gates.forEach((g, k) => {
        const z = ((k * D + shift) % span) - (N - 1.5) * D;
        const wrapped = g.prevZ !== null && z < g.prevZ - D;
        g.prevZ = z;
        const op = Math.max(0.08, Math.min(0.92, (z + (N - 1.5) * D) / (span * 0.8)));
        g.style.opacity = op.toFixed(2);
        move(S, g, `${at(S, 0, 0, z)} rotateZ(${(k * 7 + (i % 6) * 2) % 360 * (k % 2 ? 0.15 : -0.15)}deg)${MID}`, wrapped ? 0 : 480, OUT);
      });
      show(i);
    },
  };
};

const book = (S) => {
  const isTall = tall(S);
  const bw = isTall ? Math.min(8.5, S.vw * 0.94) : Math.min(13.0, S.vw * 0.86);
  const bh = isTall ? Math.min(8.4, S.vh * 0.56) : Math.min(7.1, S.vh * 0.78);
  const pw = bw / 2;
  const world = space(S, S.root, 14);
  const rig = S.el("div", "kv-m-book", world);
  rig.style.cssText = `width:${px(S, bw)};height:${px(S, bh)};transform:${MID} rotateX(${isTall ? 9 : 14}deg) rotateY(${isTall ? 0 : -4}deg)`;
  const cover = S.el("div", "kv-m-cover", rig);
  cover.style.transform = `translateZ(${px(S, -0.09)})`;
  S.el("div", "kv-m-ribbon", rig).style.transform = `translateZ(${px(S, -0.04)})`;
  const left = S.el("div", "kv-m-pg kv-m-pg-l", rig);
  const right = S.el("div", "kv-m-pg kv-m-pg-r", rig);
  left.style.width = right.style.width = px(S, pw);
  left.style.height = right.style.height = px(S, bh);
  left.style.transform = `translateZ(${px(S, 0)})`;
  right.style.transform = `translateZ(${px(S, 0)})`;

  const paintPage = (el, line, id, isRight, hi = -1, num = 1) => {
    el.textContent = "";
    const head = S.el("div", "kv-m-pg-hd", el);
    head.textContent = `${T.page} ${String(num).padStart(2, "0")}`;
    const body = S.el("div", "kv-m-pg-body", el);
    const f = S.face(Math.max(0, id));
    if (!line) {
      const ttl = S.song?.title || "Lyrics";
      const art = S.song?.artist || "";
      const b = S.el("div", "kv-m-pg-title", body);
      b.style.cssText = `${type(f)}font-size:${px(S, fit(S, f, ttl, isTall ? 0.8 : 1.05, pw * 0.78))}`;
      b.textContent = ttl;
      if (art) {
        const s = S.el("div", "kv-m-pg-art", body, art);
        s.style.fontSize = px(S, fit(S, f, art, 0.48, pw * 0.78));
      }
      return [];
    }
    const items = line.words.map((w) => ({ text: w.text, f }));
    const sz = fillBox(S, items, pw * 0.72, bh * 0.56, isTall ? 0.88 : 1.18, 1.44, 0.24, 0.28);
    const wrap = S.el("div", "kv-m-pg-text", body);
    wrap.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
    const spans = line.words.map((w, k) => {
      const sp = S.el("span", "kv-m-pg-w", wrap, say(f, w.text));
      if (isRight) {
        sp.style.opacity = k <= hi ? "1" : "0.22";
        if (k === hi) {
          sp.style.background = S.tone(id + k);
          sp.style.color = "var(--ton)";
        }
      } else sp.style.opacity = "0.78";
      return sp;
    });
    const rule = S.el("div", "kv-m-pg-rule", el);
    rule.style.background = S.tone(Math.max(0, id));
    shrinkToFit(S, body, wrap, sz);
    return spans;
  };

  let cur = -1, spans = [];
  return {
    step(i) {
      const w = S.words[i];
      if (w.line !== cur) {
        const prev = cur;
        cur = w.line;
        const oldLine = prev >= 0 ? S.lines[prev] : null;
        const newLeftLine = cur > 0 ? S.lines[cur - 1] : null;
        const newRightLine = S.lines[cur];
        const lNum = cur * 2 + 1, rNum = cur * 2 + 2;
        if (!S.jump && prev >= 0) {
          const leaf = S.el("div", "kv-m-leaf", rig);
          leaf.style.cssText = `width:${px(S, pw)};height:${px(S, bh)};left:${px(S, pw)};transform:translateZ(${px(S, 0.06)})`;
          const front = S.el("div", "kv-m-pg kv-m-leaf-f", leaf);
          const back = S.el("div", "kv-m-pg kv-m-leaf-b", leaf);
          front.style.cssText = `width:100%;height:100%;transform:translateZ(${px(S, 0.02)})`;
          back.style.cssText = `width:100%;height:100%;transform:rotateY(180deg) translateZ(${px(S, 0.02)})`;
          paintPage(front, oldLine, prev, true, (oldLine?.words.length || 1) - 1, prev * 2 + 2);
          paintPage(back, newLeftLine, cur - 1, false, -1, lNum);
          S.anim(leaf, [
            { transform: `translateZ(${px(S, 0.06)}) rotateY(0deg)` },
            { transform: `translateZ(${px(S, 0.14)}) rotateY(-90deg)`, offset: 0.5 },
            { transform: `translateZ(${px(S, 0.06)}) rotateY(-180deg)` },
          ], { duration: 560, easing: INOUT, fill: "forwards" });
          S.later(() => leaf.remove(), 600);
        }
        paintPage(left, newLeftLine, cur - 1, false, -1, lNum);
        spans = paintPage(right, newRightLine, cur, true, w.k, rNum);
        cover.style.background = `color-mix(in srgb, ${S.tone(cur)} 38%, #181022)`;
      }
      spans.forEach((sp, k) => {
        const on = k === w.k;
        sp.style.opacity = k <= w.k ? "1" : "0.22";
        sp.style.background = on ? S.tone(cur + k) : "transparent";
        sp.style.color = on ? "var(--ton)" : "#1d1620";
        if (on && !S.jump) S.anim(sp, [{ transform: "scale(1.12)" }, { transform: "scale(1)" }], 260);
      });
    },
  };
};

const domino = byLine((S, line, box, id) => {
  const isTall = tall(S), f = S.face(id);
  const world = space(S, box, 11);
  const floor = S.el("div", "kv-m-floor", world);
  const cw = isTall ? 4.4 : 3.9, ch = isTall ? 2.6 : 2.8;
  const dx = isTall ? 1.55 : 3.65, dz = isTall ? 2.1 : 1.75;
  floor.style.cssText = `width:${px(S, 38)};height:${px(S, 38)};--g:${px(S, 1.4)};transform:translate3d(0,${px(S, ch * 0.56)},${px(S, -line.words.length * dz * 0.5)}) rotateX(78deg)${MID}`;

  const cards = line.words.map((w, k) => {
    const col = S.tone(id + k);
    const e = S.el("div", "kv-m-slab", world);
    const sz = fit(S, f, w.text, isTall ? 1.25 : 1.35, cw * 0.82);
    e.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch / 2)};background:${col};color:var(--ton);border-color:color-mix(in srgb,${col} 55%,#fff);box-shadow:0 ${px(S, 0.25)} ${px(S, 0.8)} rgba(0,0,0,.45),0 0 ${px(S, 0.35)} color-mix(in srgb,${col} 50%,transparent);${type(f)}font-size:${px(S, sz)}`;
    S.el("small", "kv-m-slab-n", e, String(k + 1).padStart(2, "0"));
    S.el("span", "kv-m-slab-t", e, say(f, w.text));
    e.px = k * dx;
    e.pz = -k * dz;
    return e;
  });
  let last = null;
  return {
    say(k, w) {
      const ms = last === null ? 0 : quick(w, 480);
      const act = cards[k];
      cards.forEach((c, j) => {
        const past = j < k, cur = j === k;
        const rot = past ? -62 : cur ? 0 : -6;
        const sc = cur ? 1.08 : past ? 0.96 : 0.94;
        const lift = cur ? 0.45 : 0;
        move(S, c, `${at(S, c.px, 0, c.pz + lift)} rotateX(${rot}deg) scale(${sc})`, ms, cur ? BACK : OUT);
        c.style.opacity = cur ? "1" : past ? "0.62" : "0.78";
      });
      const yaw = isTall ? (k % 2 ? 7 : -7) : (k % 2 ? 12 : -12);
      move(S, world, `${at(S, 0, isTall ? -0.35 : -0.15, 0.8)} rotateX(-13deg) rotateY(${yaw}deg) ${at(S, -act.px, 0, -act.pz)}`, ms);
      last = k;
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.88)" }], 280),
  };
});

/* ---------- single words ---------- */

const prismSplit = (S) => {
  const beam = S.el("div", "kv-m-beam", S.root);
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} scale(1.18)`, filter: `blur(${px(S, 0.14)})` }], 190);
      }
      trail.textContent = trailText(S, w, i, 2);
      const colA = S.tone(i), colB = S.tone(i + 2);
      beam.style.background = `linear-gradient(90deg, transparent, ${colA} 32%, #fff 50%, ${colB} 68%, transparent)`;
      S.pose(beam, { r: (i % 2 ? 1 : -1) * (16 + (i % 3) * 5), y: (rnd(i) - 0.5) * 0.6, o: 0.45 }, 420);

      const text = say(f, w.text);
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.2 : 2.9, ic ? S.mw * 0.72 : S.mw * 0.86);
      const wrap = (old = S.el("div", "kv-w kv-m-prism", S.root));
      wrap.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
      const c1 = S.el("span", "kv-m-prism-g", wrap, text);
      const c2 = S.el("span", "kv-m-prism-g", wrap, text);
      const main = S.el("span", "kv-m-prism-main", wrap, text);
      if (ic) main[w.i % 2 ? "append" : "prepend"](ic);
      c1.style.color = colA;
      c2.style.color = colB;
      S.pose(wrap, { r: (i % 2 ? -2.5 : 2.5) }, 0);
      const ms = quick(w, 460);
      S.anim(c1, [
        { transform: "translate(-1.35em,-.28em) skewX(-18deg)", opacity: 0.9 },
        { transform: "translate(-.06em,.015em)", opacity: 0.85 },
      ], { duration: ms, easing: BACK });
      S.anim(c2, [
        { transform: "translate(1.35em,.28em) skewX(18deg)", opacity: 0.9 },
        { transform: "translate(.06em,-.015em)", opacity: 0.85 },
      ], { duration: ms, easing: BACK });
      S.anim(main, [
        { transform: "scale(.72)", opacity: 0 },
        { transform: "scale(1.04)", opacity: 1, offset: 0.65 },
        { transform: "scale(1)", opacity: 1 },
      ], { duration: ms * 0.9, easing: OUT });
    },
  };
};

const neonSign = (S) => {
  const isTall = tall(S);
  const board = S.el("div", "kv-m-neon-board", S.root);
  board.style.cssText = `width:${px(S, Math.min(S.vw * 0.9, isTall ? 8.1 : 12.6))};height:${px(S, Math.min(S.vh * 0.56, isTall ? 5.6 : 5.0))}`;
  S.el("i", "kv-m-neon-hang l", board);
  S.el("i", "kv-m-neon-hang r", board);
  const inner = S.el("div", "kv-m-neon-inner", board);
  const trail = S.el("div", "kv-m-neon-trail", inner);
  const slot = S.el("div", "kv-m-neon-slot", inner);
  const maxW = Math.min(S.vw * 0.78, isTall ? 7.0 : 11.2);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), col = S.tone(i), frameCol = S.tone(i + 3);
      board.style.borderColor = col;
      board.style.boxShadow = `0 0 ${px(S, 0.32)} ${col},inset 0 0 ${px(S, 0.28)} ${col},0 ${px(S, 0.4)} ${px(S, 1.2)} rgba(0,0,0,.65)`;
      inner.style.borderColor = frameCol;
      inner.style.boxShadow = `0 0 ${px(S, 0.2)} ${frameCol},inset 0 0 ${px(S, 0.16)} ${frameCol}`;
      trail.textContent = trailText(S, w, i, 2);
      trail.style.color = frameCol;
      old?.remove();
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 1.9 : 2.35, ic ? maxW * 0.72 : maxW);
      const e = (old = S.el("div", "kv-m-neon-w", slot, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:#ffffff;text-shadow:0 0 ${px(S, 0.04)} #fff,0 0 ${px(S, 0.16)} ${col},0 0 ${px(S, 0.38)} ${col},0 0 ${px(S, 0.7)} ${col}`;
      if (!S.jump) {
        S.anim(e, [
          { opacity: 0.15 }, { opacity: 1, offset: 0.18 }, { opacity: 0.35, offset: 0.3 },
          { opacity: 1, offset: 0.48 }, { opacity: 0.7, offset: 0.62 }, { opacity: 1 },
        ], { duration: 300, easing: "linear" });
      }
    },
  };
};

const fireworks = (S) => {
  const parts = [];
  const colors = paletteHex(S);
  const burst = (cx, cy, count, baseHueIdx) => {
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const spd = (0.18 + Math.random() * 0.55) * Math.min(S.W, S.H);
      parts.push({
        x: cx, y: cy, px: cx, py: cy,
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.08,
        life: 0, max: 0.9 + Math.random() * 0.65,
        col: colors[(baseHueIdx + k) % colors.length],
        sz: Math.max(2, (0.04 + Math.random() * 0.05) * S.u),
        kind: k % 5 === 0 ? 1 : 0,
      });
    }
  };
  S.canvas((ctx, dt) => {
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      p.life += dt;
      if (p.life >= p.max) { parts.splice(k, 1); continue; }
      p.px = p.x; p.py = p.y;
      p.vx *= Math.pow(0.28, dt);
      p.vy = p.vy * Math.pow(0.32, dt) + S.H * 0.28 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      const a = Math.max(0, 1 - p.life / p.max);
      ctx.globalAlpha = a * 0.95;
      if (p.kind) {
        ctx.fillStyle = p.col;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 8);
        ctx.fillRect(-p.sz * 1.4, -p.sz * 0.55, p.sz * 2.8, p.sz * 1.1);
        ctx.restore();
      } else {
        ctx.strokeStyle = p.col;
        ctx.lineWidth = p.sz;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      }
    }
  });
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S), col = S.tone(i);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} scale(1.4)` }], 220);
      }
      trail.textContent = trailText(S, w, i, 2);
      const sx = S.W * (i % 2 ? 0.34 : 0.66), sy = S.H * 0.38;
      burst(S.W * 0.5, S.H * 0.48, 34, i);
      burst(sx, sy, 22, i + 2);
      if (parts.length > 260) parts.splice(0, parts.length - 260);
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.25 : 2.95, ic ? S.mw * 0.72 : S.mw * 0.86);
      const e = (old = S.el("div", "kv-w kv-m-fw", S.root, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:${col};text-shadow:0 0 ${px(S, 0.35)} ${col}`;
      S.enter(e, { s: 0.28, o: 0, r: i % 2 ? -10 : 10 }, { s: 1, o: 1, r: i % 2 ? -2.5 : 2.5 }, quick(w, 420), BACK);
    },
  };
};

/* ---------- whole lines ---------- */

const comicStrip = byLine((S, line, box, id) => {
  S.el("div", "kv-m-comic-bg", box);
  const isTall = tall(S), n = line.words.length, f = S.face(id);
  const cols = isTall ? (n <= 2 ? 1 : 2) : (n <= 2 ? n : n <= 4 ? 2 : n <= 6 ? 3 : 4);
  const rows = Math.ceil(n / cols);
  const gw = isTall ? Math.min(S.vw * 0.9, 8.2) : Math.min(S.vw * 0.88, 13.4);
  const gh = isTall ? Math.min(S.vh * 0.62, 10.6) : Math.min(S.vh * 0.72, 6.4);
  const grid = S.el("div", "kv-m-comic", box);
  grid.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr)`;
  const gap = 0.24;
  const cellH = (gh - gap * (rows - 1)) / rows;

  const panels = line.words.map((w, k) => {
    const p = S.el("div", "kv-m-panel empty", grid);
    const isLast = k === n - 1, rem = n % cols;
    const span = isLast && rem > 0 ? cols - rem + 1 : 1;
    if (span > 1) p.style.gridColumn = `span ${span}`;
    const cellW = ((gw - gap * (cols - 1)) / cols) * span + gap * (span - 1);
    const col = S.tone(id + k);
    p.style.setProperty("--pcol", col);
    S.el("span", "kv-m-pnum", p, String(k + 1).padStart(2, "0"));
    const t = S.el("div", "kv-m-ptxt", p, say(f, w.text));
    const sz = fit(S, f, w.text, Math.min(cellH * 0.56, 1.85), cellW * 0.8);
    t.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
    if (isLast || /[!?]$/.test(w.text)) S.el("i", "kv-m-burst", p, "!");
    p.tilt = ((rnd(id * 5 + k) - 0.5) * 3.2).toFixed(1);
    return p;
  });
  return {
    say(k, w) {
      panels.forEach((p, j) => {
        const shown = j <= k, cur = j === k;
        p.classList.toggle("empty", !shown);
        p.classList.toggle("now", cur);
        if (shown) p.style.transform = `rotate(${p.tilt}deg) scale(${cur ? 1.04 : 1})`;
        if (cur && !S.jump) {
          S.anim(p, [
            { transform: `rotate(${p.tilt * 2}deg) scale(.35)`, opacity: 0 },
            { transform: `rotate(${p.tilt}deg) scale(1.08)`, opacity: 1, offset: 0.68 },
            { transform: `rotate(${p.tilt}deg) scale(1.04)`, opacity: 1 },
          ], { duration: quick(w, 380), easing: BACK });
        }
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.94) rotate(-2deg)" }], 260),
  };
});

const waveRibbon = (S) => {
  const colors = paletteHex(S);
  let phase = 0, ampKick = 0;
  S.canvas((ctx, dt, w, h) => {
    phase += dt * 1.4;
    ampKick = Math.max(0, ampKick - dt * 1.9);
    const amp = h * (0.045 + ampKick * 0.045);
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      const base = h * (0.4 + b * 0.075);
      for (let x = 0; x <= w; x += 18) {
        const y = base + Math.sin((x / w) * Math.PI * 2.2 + phase + b * 1.1) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = colors[b % colors.length];
      ctx.lineWidth = Math.max(3, S.u * (0.12 + (b === 1 ? 0.08 : 0)));
      ctx.globalAlpha = 0.24 + (b === 1 ? 0.14 : 0);
      ctx.stroke();
    }
  });
  const lines = byLine((S, line, box, id) => {
    const isTall = tall(S), n = line.words.length, f = S.face(id);
    const twoRows = isTall ? n > 3 : n > 5;
    const cut = twoRows ? Math.ceil(n / 2) : n;
    const rows = twoRows ? [line.words.slice(0, cut), line.words.slice(cut)] : [line.words];
    const gap = 0.42;
    const rowSize = rows.map((r) => {
      const total = r.reduce((a, w) => a + wide(S, f, say(f, w.text)), 0);
      const avail = S.vw * 0.84 - gap * Math.max(0, r.length - 1);
      return Math.min(isTall ? 1.55 : 1.75, avail / Math.max(0.2, total));
    });
    const sz = Math.min(...rowSize);
    const es = [];
    rows.forEach((r, ri) => {
      const totalW = r.reduce((a, w) => a + wide(S, f, say(f, w.text)) * sz, 0) + gap * Math.max(0, r.length - 1);
      let x = -totalW / 2;
      const yBase = rows.length === 1 ? 0 : ri === 0 ? -1.45 : 1.45;
      r.forEach((w) => {
        const ww = wide(S, f, say(f, w.text)) * sz;
        const cx = x + ww / 2;
        x += ww + gap;
        const e = S.el("div", "kv-w kv-m-wave-w", box, say(f, w.text));
        const col = S.tone(id + w.k);
        e.style.cssText = `${type(f)}font-size:${px(S, sz)};--wcol:${col}`;
        e.bar = S.el("i", "kv-m-wave-bar", e);
        e.cx = cx;
        e.wy = yBase + Math.sin((cx / (S.vw * 0.44)) * Math.PI + id * 0.7) * 0.45;
        e.col = col;
        S.pose(e, { x: cx, y: e.wy + 0.35, o: 0 }, 0);
        es.push(e);
      });
    });
    return {
      say(k, w) {
        ampKick = 1;
        const ms = quick(w, 420);
        es.forEach((e, j) => {
          const cur = j === k, past = j < k;
          e.classList.toggle("now", cur);
          e.style.color = cur ? e.col : past ? "var(--fg)" : "var(--fg)";
          S.pose(e, { x: e.cx, y: e.wy + (cur ? -0.45 : 0), s: cur ? 1.16 : 1, o: cur ? 1 : past ? 0.86 : 0.28, r: cur ? -3 : 0 }, ms, cur ? BACK : OUT);
        });
      },
      leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "translateY(-10%)" }], 280),
    };
  })(S);
  return { step: (i) => lines.step(i) };
};

const magazine = byLine((S, line, box, id) => {
  const isTall = tall(S);
  const card = S.el("div", "kv-m-mag", box);
  card.style.cssText = `width:${px(S, isTall ? Math.min(S.vw * 0.92, 8.3) : Math.min(S.vw * 0.88, 12.8))};height:${px(S, isTall ? Math.min(S.vh * 0.68, 11.2) : Math.min(S.vh * 0.74, 6.8))}`;
  const head = S.el("div", "kv-m-mag-hd", card);
  S.el("span", "", head, `${T.issue} № ${String(id + 1).padStart(2, "0")}`);
  const sw = S.el("div", "kv-m-mag-sw", head);
  for (let k = 0; k < 4; k++) S.el("i", "", sw).style.background = S.tone(id + k);
  const body = S.el("div", "kv-m-mag-body", card);
  const foot = S.el("div", "kv-m-mag-ft", card);
  S.el("span", "", foot, S.song?.title || "Lyrics");
  const prog = S.el("div", "kv-m-mag-prog", foot), bar = S.el("i", "", prog);

  const editFaces = [
    { family: '"KV Bodoni", serif', wt: 800, k: 1.06, ls: "-.02em" },
    { family: '"KV Archivo", sans-serif', wt: 900, stretch: "extra-condensed", up: true, k: 1.18, ls: "0" },
    { family: '"KV Tech", sans-serif', wt: 700, k: 0.96, ls: "-.03em" },
  ];
  const wf = (k) => (S.base ? S.base : editFaces[(id + k) % editFaces.length]);
  const items = line.words.map((w, k) => ({ text: w.text, f: wf(k), k: wf(k).k || 1 }));
  const [rw, rh] = room(S, body);
  const sz = fillBox(S, items, rw * 0.94, rh * 0.92, isTall ? 1.55 : 1.95, 1.18, 0.24, 0.14);
  const wrap = S.el("div", "kv-m-mag-words", body);
  const es = line.words.map((w, k) => {
    const f = wf(k);
    const e = S.el("span", "kv-m-mag-w", wrap, say(f, w.text));
    e.style.cssText = `${type(f)}font-size:${px(S, sz * (f.k || 1))};opacity:0.2`;
    return e;
  });
  return {
    say(k, w) {
      bar.style.width = `${((k + 1) / line.words.length) * 100}%`;
      bar.style.background = S.tone(id + k);
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = cur ? "1" : past ? "0.88" : "0.18";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : "#161219";
        if (cur && !S.jump) S.anim(e, [{ transform: "translateY(.16em) scale(.92)" }, { transform: "none" }], quick(w, 340));
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "translateY(5%)" }], 260),
  };
});

/* ---------- scenes ---------- */

const arcade = byLine((S, line, box, id) => {
  const mode = id % 3; // 0: bonus, 1: space shooter, 2: boss alert
  const wrap = S.el("div", `kv-m-arc kv-m-arc-${mode}`, box);
  const crt = S.el("div", "kv-m-crt", wrap);
  const hud = S.el("div", "kv-m-hud", crt);
  const score = S.el("span", "", hud, `1UP ${String((id + 1) * 1200).padStart(6, "0")}`);
  S.el("span", "mid", hud, `${T.stage} ${String((id % 99) + 1).padStart(2, "0")}`);
  const hearts = S.el("span", "hp", hud, "♥♥♥");

  const field = S.el("div", "kv-m-arc-field", crt);
  if (mode === 0) {
    S.el("div", "kv-m-arc-banner", field, T.bonus);
  } else if (mode === 2) {
    S.el("div", "kv-m-hazard top", field);
    S.el("div", "kv-m-hazard bot", field);
    S.el("div", "kv-m-arc-ready", field, T.ready);
  } else {
    const stars = S.el("div", "kv-m-arc-stars", field);
    for (let s = 0; s < 22; s++) {
      const dot = S.el("i", "", stars);
      dot.style.cssText = `left:${(rnd(id * 11 + s) * 96).toFixed(1)}%;top:${(rnd(s * 7 + id) * 84).toFixed(1)}%;background:${S.tone(s)}`;
    }
  }
  const f = S.base ? S.base : { family: '"KV Tech", "Courier New", monospace', wt: 700, up: true, ls: ".02em" };
  const [fw, fh] = room(S, field);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), fw * 0.9, fh * (mode === 1 ? 0.56 : 0.62), tall(S) ? 1.45 : 1.75, 1.24, 0.3, 0.08);
  const textBox = S.el("div", "kv-m-arc-txt", field);
  textBox.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-arc-w", textBox, say(f, w.text));
    e.style.opacity = "0";
    return e;
  });

  let ship, laser, popEl;
  if (mode === 1) {
    ship = S.el("div", "kv-m-ship", field);
    ship.innerHTML = '<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M14 1L18 10L27 16L27 21L18 18L16 23L12 23L10 18L1 21L1 16L10 10Z" fill="#fff"/><path d="M14 5L16.5 11H11.5Z" fill="#29b6ff"/></svg>';
    laser = S.el("i", "kv-m-laser", field);
  }
  const foot = S.el("div", "kv-m-arc-ft", crt);
  S.el("span", "tit", foot, S.song?.title || "ARCADE");
  S.el("span", "coin", foot, T.coin);
  S.el("div", "kv-m-scan", crt);

  return {
    say(k, w) {
      const col = S.tone(id + k);
      score.textContent = `1UP ${String((id + 1) * 1200 + (k + 1) * 500).padStart(6, "0")}`;
      hearts.style.color = mode === 2 ? "#ffbe2e" : "#ff4d6d";
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = j <= k ? "1" : "0";
        e.style.color = cur ? col : past ? "#f4f2ff" : "#fff";
        e.style.textShadow = cur
          ? `0 ${px(S, 0.08)} 0 #000,0 0 ${px(S, 0.35)} ${col}`
          : `0 ${px(S, 0.06)} 0 #000`;
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.45) translateY(-.2em)" }, { transform: "none" }], quick(w, 280));
      });
      if (mode === 1 && ship && laser) {
        const leftPct = 18 + (line.words.length < 2 ? 32 : (k / (line.words.length - 1)) * 64);
        ship.style.left = laser.style.left = `${leftPct}%`;
        laser.style.background = `linear-gradient(to top, #fff, ${col}, transparent)`;
        laser.style.boxShadow = `0 0 ${px(S, 0.25)} ${col}`;
        if (!S.jump) S.anim(laser, [{ opacity: 1, transform: "translateX(-50%) scaleX(1.8)" }, { opacity: 0.45, transform: "translateX(-50%) scaleX(1)" }], 260);
      } else if (mode === 0) {
        popEl?.remove();
        popEl = S.el("b", "kv-m-plus", field, "+500");
        popEl.style.cssText = `color:${col};left:${(22 + rnd(id + k) * 56).toFixed(1)}%;top:${(24 + rnd(k * 3) * 16).toFixed(1)}%`;
        if (!S.jump) S.anim(popEl, [{ transform: "translate(-50%,0) scale(.6)", opacity: 1 }, { transform: "translate(-50%,-1.1em) scale(1.15)", opacity: 0 }], 560);
      }
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 220),
  };
});

const cinema = byLine((S, line, box, id) => {
  const boardMode = id % 2 === 1;
  const wrap = S.el("div", `kv-m-cin ${boardMode ? "marq" : "scr"}`, box);
  S.el("div", "kv-m-curtain l", wrap);
  const center = S.el("div", "kv-m-cin-mid", wrap);
  S.el("div", "kv-m-curtain r", wrap);

  const head = S.el("div", "kv-m-marquee", center);
  S.el("div", "kv-m-bulbs", head);
  S.el("b", "", head, T.now);
  S.el("div", "kv-m-bulbs", head);

  const frame = S.el("div", boardMode ? "kv-m-board" : "kv-m-screen", center);
  if (!boardMode) {
    S.el("div", "kv-m-proj", frame);
    S.el("div", "kv-m-clap", frame, `${T.scene} ${String(id + 1).padStart(2, "0")}`);
  }
  const f = S.base ? S.base : boardMode
    ? { family: '"KV Archivo", sans-serif', wt: 900, stretch: "condensed", up: true, ls: ".02em" }
    : { family: '"KV Bodoni", serif', wt: 800, ls: "-.01em" };
  const [fw, fh] = room(S, frame);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), fw * 0.88, fh * (boardMode ? 0.78 : 0.68), tall(S) ? 1.35 : 1.75, 1.36, 0.28, 0.14);
  const wordsBox = S.el("div", "kv-m-cin-txt", frame);
  wordsBox.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-cin-w", wordsBox, say(f, w.text));
    e.style.opacity = boardMode ? "0.18" : "0";
    return e;
  });
  const foot = S.el("div", "kv-m-cin-ft", center, [S.song?.title, S.song?.artist].filter(Boolean).join("  ·  ") || "CINEMA");

  return {
    say(k, w) {
      const col = S.tone(id + k);
      foot.style.color = "#f6dfb0";
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        if (boardMode) {
          e.style.opacity = j <= k ? "1" : "0.16";
          e.style.background = cur ? col : "transparent";
          e.style.color = cur ? "var(--ton)" : "#181018";
        } else {
          e.style.opacity = j <= k ? (cur ? "1" : "0.84") : "0";
          e.style.color = cur ? col : "#faf4e8";
          e.style.textShadow = cur ? `0 0 ${px(S, 0.35)} ${col}` : "0 2px 8px rgba(0,0,0,.7)";
        }
        if (cur && !S.jump) S.anim(e, [{ transform: "translateY(.18em) scale(.92)" }, { transform: "none" }], quick(w, 340));
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 280),
  };
});

const turntable = byLine((S, line, box, id) => {
  const isTall = tall(S);
  const deck = S.el("div", `kv-m-tt ${isTall ? "tall" : "wide"}`, box);
  const main = S.el("div", "kv-m-tt-main", deck);

  const discWrap = S.el("div", "kv-m-disc-wrap", main);
  const discSize = isTall ? Math.min(S.vw * 0.56, 4.9) : Math.min(S.vh * 0.62, 5.8);
  discWrap.style.cssText = `width:${px(S, discSize)};height:${px(S, discSize)}`;
  const vinyl = S.el("div", "kv-m-vinyl", discWrap);
  const label = S.el("div", "kv-m-label", vinyl);
  label.style.background = S.song?.cover ? `center/cover url("${S.song.cover}")` : `radial-gradient(circle, ${S.tone(id + 1)}, ${S.tone(id)} 68%)`;
  S.el("i", "kv-m-hole", label);
  const arm = S.el("div", "kv-m-arm", discWrap);
  S.el("b", "kv-m-pivot", arm);
  S.el("i", "kv-m-rod", arm);
  S.el("em", "kv-m-head", arm).style.background = S.tone(id);

  const sleeve = S.el("div", "kv-m-sleeve", main);
  sleeve.style.borderTopColor = S.tone(id);
  const meta = S.el("div", "kv-m-tt-meta", sleeve);
  S.el("b", "", meta, S.song?.artist || "Hi-Fi");
  S.el("span", "", meta, T.deck);
  const txtArea = S.el("div", "kv-m-tt-body", sleeve);
  const f = S.face(id);
  const [sw, sh] = room(S, txtArea);
  const sz = fillBox(S, line.words.map((w) => ({ text: w.text, f })), sw * 0.9, sh * 0.84, isTall ? 1.4 : 1.55, 1.42, 0.24, 0.28);
  const txt = S.el("div", "kv-m-tt-txt", txtArea);
  txt.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
  const es = line.words.map((w) => {
    const e = S.el("span", "kv-m-tt-w", txt, say(f, w.text));
    e.style.opacity = "0.2";
    return e;
  });
  shrinkToFit(S, txtArea, txt, sz);

  const vu = S.el("div", "kv-m-vu", deck);
  const rows = ["L", "R"].map((ch) => {
    const r = S.el("div", "kv-m-vu-row", vu);
    S.el("small", "", r, ch);
    const leds = Array.from({ length: 16 }, (_, j) => {
      const i = S.el("i", "", r);
      i.style.background = j > 12 ? "#ff4d6d" : j > 9 ? "#ffc400" : "#2ee6a6";
      return i;
    });
    return leds;
  });

  return {
    say(k, w) {
      const pct = line.words.length < 2 ? 0.5 : k / (line.words.length - 1);
      arm.style.transform = `rotate(${(18 + pct * 14).toFixed(1)}deg)`;
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = j <= k ? "1" : "0.2";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : past ? "#f4f1ea" : "#f4f1ea";
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.1)" }, { transform: "scale(1)" }], quick(w, 280));
      });
      rows.forEach((leds, ri) => {
        const lit = 8 + Math.floor(rnd(id * 7 + k * 3 + ri * 11) * 8);
        leds.forEach((led, j) => { led.style.opacity = j < lit ? "1" : "0.18"; });
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0 }], 260),
  };
});

export const MORE_3D = [
  { id: "3d-tunnel", name: { en: "Tunnel", de: "Tunnel" }, make: tunnel },
  { id: "3d-book", name: { en: "Book", de: "Buch" }, make: book },
  { id: "3d-domino", name: { en: "Domino", de: "Domino" }, make: domino },
];
export const MORE_WORDS = [
  { id: "prism-split", name: { en: "Prism", de: "Prisma" }, make: prismSplit },
  { id: "neon-sign", name: { en: "Neon sign", de: "Leuchtschrift" }, make: neonSign },
  { id: "fireworks", name: { en: "Fireworks", de: "Feuerwerk" }, make: fireworks },
];
export const MORE_LINES = [
  { id: "comic-strip", name: { en: "Comic", de: "Comic" }, make: comicStrip },
  { id: "wave-ribbon", name: { en: "Wave", de: "Welle" }, make: waveRibbon },
  { id: "magazine", name: { en: "Magazine", de: "Magazin" }, make: magazine },
];
export const MORE_SCENES = [
  { id: "arcade", name: { en: "Arcade", de: "Spielhalle" }, make: arcade },
  { id: "cinema", name: { en: "Cinema", de: "Kino" }, make: cinema },
  { id: "turntable", name: { en: "Record player", de: "Plattenspieler" }, make: turntable },
];
