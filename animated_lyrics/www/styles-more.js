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
    inbox: "INBOX",
    newMail: "NEW MAIL",
    from: "From",
    subj: "Subject",
    toYou: "To: You · Live",
    sideA: "SIDE A · 60",
    pixelTape: "HI-BIAS · PIXEL",
    vinylRpm: "33⅓ RPM · STEREO",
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
    inbox: "POSTEINGANG",
    newMail: "NEUE MAIL",
    from: "Von",
    subj: "Betreff",
    toYou: "An: Du · Live",
    sideA: "SEITE A · 60",
    pixelTape: "HI-BIAS · PIXEL",
    vinylRpm: "33⅓ U/MIN · STEREO",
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
  const rays = S.el("div", "kv-m-tun-rays", S.root);
  for (let k = 0; k < 4; k++) {
    const ray = S.el("i", "", rays);
    ray.style.setProperty("--rc", S.tone(k));
    ray.style.transform = `translate(0,-50%) rotate(${45 + k * 90}deg)`;
  }
  const world = space(S, S.root, 9);
  const N = 8, D = 3.2, span = N * D;
  const gw = tall(S) ? 7.8 : 11.8, gh = tall(S) ? 9.6 : 7.0;
  const gates = Array.from({ length: N }, (_, k) => {
    const g = S.el("div", "kv-m-gate", world);
    const col = S.tone(k);
    g.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};border-color:${col};box-shadow:0 0 ${px(S, 0.55)} ${col},inset 0 0 ${px(S, 0.42)} ${col};border-radius:${px(S, k % 2 ? 1.8 : 0.35)};`;
    g.prevZ = null;
    return g;
  });
  const show = around(S, S.words.length, 1, 0, (j) => {
    const w = S.words[j], f = S.face(w.line);
    const e = tint(S, put(S, world, say(f, w.text), fit(S, f, w.text, tall(S) ? 2.35 : 2.85, S.mw * 0.8), type(f)), j);
    e.classList.add("kv-m-tun-w");
    e.style.opacity = "0";
    return e;
  }, (e, d, fresh, j) => {
    const col = S.tone(j);
    const depth = [1, 2, 3, 4].map((n) => `0 ${px(S, n * 0.04)} ${px(S, n * 0.015)} color-mix(in srgb,${col} ${75 - n * 12}%,#000)`).join(",");
    e.style.color = "#ffffff";
    e.style.textShadow = `${depth},0 0 ${px(S, 0.14)} #fff,0 0 ${px(S, 0.46)} ${col},0 0 ${px(S, 0.9)} ${col}`;
    const z = d < 0 ? 5.5 : 0;
    move(S, e, `${at(S, 0, 0, z)} rotateZ(${d < 0 ? (j % 2 ? 12 : -12) : 0}deg)${MID}`, fresh ? 0 : quick(S.words[Math.max(0, j - d)], 420));
    e.style.opacity = d < 0 ? "0" : "1";
  });
  return {
    step(i) {
      const shift = i * D * 0.58;
      gates.forEach((g, k) => {
        const z = ((k * D + shift) % span) - (N - 1.5) * D;
        const wrapped = g.prevZ !== null && z < g.prevZ - D;
        g.prevZ = z;
        const op = Math.max(0.12, Math.min(0.95, (z + (N - 1.5) * D) / (span * 0.8)));
        g.style.opacity = op.toFixed(2);
        move(S, g, `${at(S, 0, 0, z)} rotateZ(${(k * 9 + (i % 8) * 3) % 360 * (k % 2 ? 0.15 : -0.15)}deg)${MID}`, wrapped ? 0 : 480, OUT);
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
  S.el("div", "kv-m-book-glow", rig).style.transform = `translateZ(${px(S, -0.18)})`;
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
  const cw = isTall ? 4.6 : 4.5, ch = isTall ? 2.8 : 3.1;
  const dx = isTall ? 2.1 : 5.1, dz = isTall ? 2.4 : 2.1;
  floor.style.cssText = `width:${px(S, 42)};height:${px(S, 42)};--g:${px(S, 1.4)};transform:translate3d(0,${px(S, ch * 0.56)},${px(S, -line.words.length * dz * 0.5)}) rotateX(78deg)${MID}`;

  const cards = line.words.map((w, k) => {
    const col = S.tone(id + k);
    const e = S.el("div", "kv-m-slab", world);
    const sz = fit(S, f, w.text, isTall ? 1.35 : 1.55, cw * 0.82);
    e.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch / 2)};background:linear-gradient(135deg,color-mix(in srgb,${col} 85%,#fff) 0%,${col} 48%,color-mix(in srgb,${col} 78%,#000) 100%);color:var(--ton);border-color:color-mix(in srgb,${col} 55%,#fff);border-bottom-color:color-mix(in srgb,${col} 50%,#000);box-shadow:0 ${px(S, 0.35)} ${px(S, 0.9)} rgba(0,0,0,.5),0 0 ${px(S, 0.5)} color-mix(in srgb,${col} 55%,transparent);${type(f)}font-size:${px(S, sz)}`;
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
        const sc = cur ? 1.08 : past ? 0.94 : 0.96;
        const lift = cur ? 0.55 : 0;
        move(S, c, `${at(S, c.px, 0, c.pz + lift)} rotateX(${rot}deg) scale(${sc})`, ms, cur ? BACK : OUT);
        c.style.opacity = cur ? "1" : past ? "0.6" : "0.88";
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
  const flare = S.el("div", "kv-m-flare", S.root);
  const beam = S.el("div", "kv-m-beam", S.root);
  const beam2 = S.el("div", "kv-m-beam kv-m-beam2", S.root);
  const beam3 = S.el("div", "kv-m-beam kv-m-beam3", S.root);
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} translateY(-.22em) scale(1.06)`, filter: `blur(${px(S, 0.1)})` }], 130);
      }
      trail.textContent = trailText(S, w, i, 2);
      const colA = S.tone(i), colB = S.tone(i + 2), colC = S.tone(i + 4);
      const ang = (i % 2 ? 1 : -1) * (14 + (i % 3) * 5);
      beam.style.background = `linear-gradient(90deg, transparent, ${colA} 28%, #fff 50%, ${colB} 72%, transparent)`;
      beam2.style.background = `linear-gradient(90deg, transparent, ${colC} 38%, transparent 78%)`;
      beam3.style.background = `linear-gradient(90deg, transparent, ${colB} 45%, #fff 50%, ${colA} 55%, transparent)`;
      flare.style.background = `radial-gradient(closest-side, #ffffff 0%, ${colA} 32%, transparent 72%)`;
      S.pose(beam, { r: ang, o: 0.62 }, 420);
      S.pose(beam2, { r: -ang * 1.15, o: 0.42 }, 420);
      S.pose(beam3, { r: ang * 0.25, o: 0.36 }, 420);
      S.pose(flare, { s: 1.05 + (i % 3) * 0.12, o: 0.38 }, 380);

      const text = say(f, w.text);
      const ic = S.icon(w);
      const boost = f.id === "handwriting" ? 1.15 : 1;
      const sz = fit(S, f, w.text, (isTall ? 2.45 : 3.25) * boost, ic ? S.mw * 0.72 : S.mw * 0.88);
      const wrap = (old = S.el("div", "kv-w kv-m-prism", S.root));
      wrap.style.cssText = `${type(f)}font-size:${px(S, sz)}`;
      const c1 = S.el("span", "kv-m-prism-g", wrap, text);
      const c2 = S.el("span", "kv-m-prism-g", wrap, text);
      const c3 = S.el("span", "kv-m-prism-g", wrap, text);
      const main = S.el("span", "kv-m-prism-main", wrap, text);
      if (ic) main[w.i % 2 ? "append" : "prepend"](ic);
      c1.style.color = colA;
      c2.style.color = colB;
      c3.style.color = colC;
      S.pose(wrap, { r: (i % 2 ? -2.2 : 2.2) }, 0);
      const ms = quick(w, 460);
      S.anim(c1, [
        { transform: "translate(-.55em,-.08em) skewX(-10deg)", opacity: 0.78 },
        { transform: "translate(-.07em,.02em)", opacity: 0.72 },
      ], { duration: ms, easing: BACK });
      S.anim(c2, [
        { transform: "translate(.55em,.08em) skewX(10deg)", opacity: 0.78 },
        { transform: "translate(.07em,-.02em)", opacity: 0.72 },
      ], { duration: ms, easing: BACK });
      S.anim(c3, [
        { transform: "translate(0,-.24em)", opacity: 0.48 },
        { transform: "translate(0,-.045em)", opacity: 0.4 },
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
  const wallGlow = S.el("div", "kv-m-neon-glow", S.root);
  const board = S.el("div", "kv-m-neon-board", S.root);
  board.style.cssText = `width:${px(S, Math.min(S.vw * 0.9, isTall ? 8.1 : 12.6))};height:${px(S, Math.min(S.vh * 0.56, isTall ? 5.6 : 5.0))}`;
  S.el("i", "kv-m-neon-hang l", board);
  S.el("i", "kv-m-neon-hang r", board);
  for (const pos of ["tl", "tr", "bl", "br"]) S.el("i", `kv-m-rivet ${pos}`, board);
  const inner = S.el("div", "kv-m-neon-inner", board);
  const trail = S.el("div", "kv-m-neon-trail", inner);
  const slot = S.el("div", "kv-m-neon-slot", inner);
  const maxW = Math.min(S.vw * 0.78, isTall ? 7.0 : 11.2);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), col = S.tone(i), frameCol = S.tone(i + 3);
      wallGlow.style.background = `radial-gradient(50% 48% at 50% 50%, color-mix(in srgb,${col} 36%,transparent), color-mix(in srgb,${frameCol} 16%,transparent) 52%, transparent 78%)`;
      board.style.borderColor = col;
      board.style.boxShadow = `0 0 ${px(S, 0.36)} ${col},inset 0 0 ${px(S, 0.32)} ${col},0 ${px(S, 0.4)} ${px(S, 1.3)} rgba(0,0,0,.7)`;
      inner.style.borderColor = frameCol;
      inner.style.boxShadow = `0 0 ${px(S, 0.24)} ${frameCol},inset 0 0 ${px(S, 0.2)} ${frameCol}`;
      trail.textContent = trailText(S, w, i, 2);
      trail.style.color = frameCol;
      old?.remove();
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.1 : 2.65, ic ? maxW * 0.72 : maxW);
      const e = (old = S.el("div", "kv-m-neon-w", slot, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:#ffffff;text-shadow:0 0 ${px(S, 0.05)} #fff,0 0 ${px(S, 0.18)} ${col},0 0 ${px(S, 0.44)} ${col},0 0 ${px(S, 0.85)} ${col}`;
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
  const blooms = [];
  const colors = paletteHex(S);
  const burst = (cx, cy, count, baseHueIdx) => {
    const col0 = colors[baseHueIdx % colors.length];
    blooms.push({ x: cx, y: cy, r: Math.min(S.W, S.H) * 0.22, life: 0, max: 0.55, col: col0 });
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const spd = (0.2 + Math.random() * 0.58) * Math.min(S.W, S.H);
      parts.push({
        x: cx, y: cy, trail: [[cx, cy]],
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.09,
        life: 0, max: 0.95 + Math.random() * 0.65,
        col: colors[(baseHueIdx + k) % colors.length],
        sz: Math.max(2.2, (0.045 + Math.random() * 0.055) * S.u),
        kind: k % 7 === 0 ? 2 : k % 4 === 0 ? 1 : 0,
      });
    }
  };
  S.canvas((ctx, dt) => {
    for (let k = blooms.length - 1; k >= 0; k--) {
      const b = blooms[k];
      b.life += dt;
      if (b.life >= b.max) { blooms.splice(k, 1); continue; }
      const p = b.life / b.max;
      const rad = b.r * (0.4 + p * 0.9);
      const grad = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, rad);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.28, b.col);
      grad.addColorStop(1, "transparent");
      ctx.globalAlpha = (1 - p) * 0.42;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      p.life += dt;
      if (p.life >= p.max) { parts.splice(k, 1); continue; }
      p.vx *= Math.pow(0.28, dt);
      p.vy = p.vy * Math.pow(0.32, dt) + S.H * 0.25 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.trail.push([p.x, p.y]);
      if (p.trail.length > 6) p.trail.shift();
      const a = Math.max(0, 1 - p.life / p.max);
      ctx.globalAlpha = a * 0.95;
      if (p.kind === 2) {
        // 4-point star glint
        ctx.fillStyle = "#fff";
        ctx.save();
        ctx.translate(p.x, p.y);
        const s = p.sz * 2.1 * (0.6 + 0.4 * Math.sin(p.life * 28));
        ctx.fillRect(-s, -s * 0.2, s * 2, s * 0.4);
        ctx.fillRect(-s * 0.2, -s, s * 0.4, s * 2);
        ctx.restore();
      } else if (p.kind === 1) {
        ctx.fillStyle = p.col;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 9);
        ctx.fillRect(-p.sz * 1.5, -p.sz * 0.6, p.sz * 3, p.sz * 1.2);
        ctx.restore();
      } else {
        ctx.strokeStyle = p.col;
        ctx.lineCap = "round";
        for (let t = 1; t < p.trail.length; t++) {
          const frac = t / p.trail.length;
          ctx.globalAlpha = a * frac * 0.95;
          ctx.lineWidth = p.sz * frac;
          ctx.beginPath();
          ctx.moveTo(p.trail[t - 1][0], p.trail[t - 1][1]);
          ctx.lineTo(p.trail[t][0], p.trail[t][1]);
          ctx.stroke();
        }
      }
    }
  });
  const ring = S.el("div", "kv-m-fw-ring", S.root);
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
      ring.style.borderColor = col;
      ring.style.boxShadow = `0 0 ${px(S, 0.35)} ${col}`;
      S.anim(ring, [
        { transform: "translate(-50%,-50%) scale(.2)", opacity: 0.9 },
        { transform: "translate(-50%,-50%) scale(2.8)", opacity: 0 },
      ], { duration: 640, easing: OUT });
      const sx = S.W * (i % 2 ? 0.32 : 0.68), sy = S.H * 0.36;
      burst(S.W * 0.5, S.H * 0.48, 36, i);
      burst(sx, sy, 26, i + 2);
      if (parts.length > 320) parts.splice(0, parts.length - 320);
      if (blooms.length > 6) blooms.splice(0, blooms.length - 6);
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.5 : 3.25, ic ? S.mw * 0.72 : S.mw * 0.88);
      const e = (old = S.el("div", "kv-w kv-m-fw", S.root, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:${col};text-shadow:0 0 ${px(S, 0.42)} ${col},0 0 ${px(S, 0.85)} ${col}`;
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
    S.el("span", "kv-m-pdots", p, "•••");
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
  const motes = Array.from({ length: 24 }, (_, k) => ({ x: Math.random(), y: 0.25 + Math.random() * 0.55, v: 0.015 + Math.random() * 0.025, s: 1.5 + Math.random() * 2.5, c: colors[k % colors.length] }));
  let phase = 0, ampKick = 0;
  S.canvas((ctx, dt, w, h) => {
    phase += dt * 1.4;
    ampKick = Math.max(0, ampKick - dt * 1.8);
    const amp = h * (0.055 + ampKick * 0.055);
    for (let b = 0; b < 4; b++) {
      const base = h * (0.38 + b * 0.09);
      const col = colors[b % colors.length];
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const y = base + Math.sin((x / w) * Math.PI * 2.2 + phase + b * 1.1) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, base - amp, 0, Math.min(h, base + h * 0.36));
      grad.addColorStop(0, col);
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.22 + (b === 1 ? 0.1 : 0);
      ctx.fill();

      // Bright crest line on top of each aurora ribbon
      ctx.beginPath();
      for (let x = 0; x <= w; x += 16) {
        const y = base + Math.sin((x / w) * Math.PI * 2.2 + phase + b * 1.1) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2, S.u * 0.055);
      ctx.globalAlpha = 0.68;
      ctx.stroke();
    }
    for (const m of motes) {
      m.x = (m.x + dt * m.v * (1 + ampKick * 2)) % 1;
      ctx.globalAlpha = 0.55;
      ctx.fillStyle = m.c;
      ctx.beginPath();
      ctx.arc(m.x * w, (m.y + Math.sin(phase * 1.3 + m.x * 8) * 0.04) * h, m.s, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  const lines = byLine((S, line, box, id) => {
    const isTall = tall(S), n = line.words.length, f = S.face(id);
    const twoRows = isTall ? n > 3 : n > 5;
    const cut = twoRows ? Math.ceil(n / 2) : n;
    const rows = twoRows ? [line.words.slice(0, cut), line.words.slice(cut)] : [line.words];
    const gap = 0.44;
    const rowSize = rows.map((r) => {
      const total = r.reduce((a, w) => a + wide(S, f, say(f, w.text)), 0);
      const avail = S.vw * 0.86 - gap * Math.max(0, r.length - 1);
      return Math.min(isTall ? 1.7 : 1.95, avail / Math.max(0.2, total));
    });
    const sz = Math.min(...rowSize);
    const es = [];
    rows.forEach((r, ri) => {
      const totalW = r.reduce((a, w) => a + wide(S, f, say(f, w.text)) * sz, 0) + gap * Math.max(0, r.length - 1);
      let x = -totalW / 2;
      const yBase = rows.length === 1 ? 0 : ri === 0 ? -1.55 : 1.55;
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
          e.style.color = cur ? e.col : "var(--fg)";
          e.style.textShadow = cur ? `0 0 ${px(S, 0.35)} ${e.col}` : "";
          S.pose(e, { x: e.cx, y: e.wy + (cur ? -0.45 : 0), s: cur ? 1.2 : 1, o: cur ? 1 : past ? 0.9 : 0.32, r: cur ? -3 : 0 }, ms, cur ? BACK : OUT);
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
  S.el("i", "kv-m-mag-spine", card).style.background = `linear-gradient(${S.tone(id)}, ${S.tone(id + 2)})`;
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
        e.style.opacity = cur ? "1" : past ? "0.9" : "0.28";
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
    for (let s = 0; s < 30; s++) {
      const dot = S.el("i", s % 6 === 0 ? "big" : "", stars);
      dot.style.cssText = `left:${(rnd(id * 11 + s) * 96).toFixed(1)}%;top:${(rnd(s * 7 + id) * 84).toFixed(1)}%;background:${S.tone(s)};box-shadow:0 0 6px ${S.tone(s)}`;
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
  S.el("div", "kv-m-strobe", vinyl);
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
        e.style.opacity = j <= k ? "1" : "0.34";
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

const escXml = (s) => String(s || "").replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const cassette3d = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const W = 160, H = 104;
  const cw = isTall ? Math.min(S.vw * 0.88, 8.2) : Math.min(S.vw * 0.62, 8.8);
  const ch = cw * (H / W);
  const stars = Array.from({ length: 34 }, (_, k) => ({
    x: rnd(k * 3 + 1),
    y: rnd(k * 7 + 2) * 0.62,
    s: k % 4 === 0 ? 4 : 2,
    c: colors[k % colors.length],
    ph: rnd(k * 11 + 5) * 6.28,
  }));

  let spinAngle = 0, progress = 0, beat = 0, curLine = -1, clock = 0;
  let lineEs = [];

  const world = space(S, S.root, 12);
  const rig = S.el("div", "kv-m-cas-rig", world);
  rig.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch * (isTall ? 0.56 : 0.64))}`;

  // 4 chunky extruded depth slices behind the cassette front
  for (let d = 4; d >= 1; d--) {
    const sl = S.el("div", "kv-m-cas-slice", rig);
    sl.style.transform = `translateZ(${px(S, -d * 0.14)})`;
    sl.style.background = d === 4 ? "#0b0816" : d === 3 ? "#130f24" : "#1c1633";
    sl.style.borderColor = d === 1 ? colors[0] : "#2b2447";
  }

  const front = S.el("div", "kv-m-cas-front", rig);
  const pxCanvas = document.createElement("canvas");
  pxCanvas.width = W;
  pxCanvas.height = H;
  pxCanvas.className = "kv-m-cas-px";
  front.append(pxCanvas);
  const pctx = pxCanvas.getContext("2d");

  const paintCas = () => {
    const c = pctx;
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, W, H);
    const colA = colors[0] || "#ff4d6d";
    const colB = colors[1] || "#ffc400";
    const colC = colors[2] || "#2ee6a6";
    const colD = colors[3] || "#29b6ff";

    // Outer pixel shell silhouette (chamfered corners)
    c.fillStyle = "#1f1a33";
    c.fillRect(4, 2, W - 8, H - 4);
    c.fillRect(2, 4, W - 4, H - 8);
    // Crisp 2px pixel highlight & shadow bevels
    c.fillStyle = "#483f6b";
    c.fillRect(4, 2, W - 8, 2);
    c.fillRect(2, 4, 2, H - 10);
    c.fillStyle = "#0e0a1a";
    c.fillRect(4, H - 4, W - 8, 2);
    c.fillRect(W - 4, 4, 2, H - 8);
    // Inner shell recess
    c.fillStyle = "#292242";
    c.fillRect(6, 6, W - 12, H - 12);
    // Top subtle grip notches
    for (let x = 28; x < W - 28; x += 6) {
      c.fillStyle = "#18132a";
      c.fillRect(x, 3, 3, 2);
    }

    // Retro striped cassette sticker band across upper half
    c.fillStyle = "#f5efe0";
    c.fillRect(12, 10, W - 24, 34);
    c.fillStyle = colA; c.fillRect(12, 10, W - 24, 6);
    c.fillStyle = colB; c.fillRect(12, 16, W - 24, 4);
    c.fillStyle = colC; c.fillRect(12, 40, W - 24, 4);
    c.fillStyle = "#18132a"; c.fillRect(12, 10, W - 24, 1); c.fillRect(12, 43, W - 24, 1);
    // Corner tape label blocks
    c.fillStyle = "#18132a";
    c.fillRect(16, 12, 2, 2);
    c.fillStyle = colD;
    c.fillRect(W - 30, 12, 14, 2);

    // Dark recessed pixel tape window
    c.fillStyle = "#0a0713";
    c.fillRect(20, 48, W - 40, 28);
    c.fillStyle = "#3f365c";
    c.fillRect(20, 48, W - 40, 2);
    c.fillRect(20, 74, W - 40, 2);
    c.fillRect(20, 48, 2, 28);
    c.fillRect(W - 22, 48, 2, 28);

    // Magnetic tape ribbon connecting the two spools
    const lx = 48, rx = W - 48, cy = 62;
    const lRad = Math.round(13 - progress * 4);
    const rRad = Math.round(9 + progress * 4);
    c.fillStyle = "#4d2c36";
    c.fillRect(lx, cy + lRad - 2, rx - lx, 2);

    const drawSpool = (cx, rad) => {
      // Tape mass ring (pixel circle)
      c.fillStyle = "#3d222c";
      for (let dy = -rad; dy <= rad; dy += 2) {
        const hw = Math.floor(Math.sqrt(Math.max(0, rad * rad - dy * dy)) / 2) * 2;
        c.fillRect(cx - hw, cy + dy, hw * 2, 2);
      }
      c.fillStyle = "#5c3442";
      for (let dy = -rad + 2; dy <= rad - 2; dy += 4) {
        const hw = Math.max(0, Math.floor(Math.sqrt(Math.max(0, (rad - 2) ** 2 - dy * dy)) / 2) * 2);
        c.fillRect(cx - hw, cy + dy, hw * 2, 1);
      }
      // White pixel hub
      c.fillStyle = "#e8e2f2";
      c.fillRect(cx - 7, cy - 5, 14, 10);
      c.fillRect(cx - 5, cy - 7, 10, 14);
      // Rotating 6 teeth around hub
      c.fillStyle = "#18132a";
      for (let t = 0; t < 6; t++) {
        const a = spinAngle + (t * Math.PI) / 3;
        const tx = Math.round(cx + Math.cos(a) * 5) - 1;
        const ty = Math.round(cy + Math.sin(a) * 5) - 1;
        c.fillRect(tx, ty, 2, 2);
      }
      c.fillStyle = "#080510";
      c.fillRect(cx - 3, cy - 3, 6, 6);
    };
    drawSpool(lx, lRad);
    drawSpool(rx, rRad);

    // Center window measurement ticks + diagonal glass shine
    c.fillStyle = "#f5efe0";
    for (let x = 68; x <= 92; x += 6) c.fillRect(x, 60, 1, x % 12 === 0 ? 5 : 3);
    c.fillStyle = "rgba(255,255,255,0.14)";
    for (let k = 0; k < 14; k++) {
      c.fillRect(28 + k * 2, 50 + k, 3, 1);
      c.fillRect(W - 44 + k, 50 + k, 2, 1);
    }

    // Bottom trapezoidal capstan bridge
    c.fillStyle = "#171229";
    c.fillRect(30, 82, W - 60, 16);
    c.fillRect(34, 79, W - 68, 3);
    c.fillStyle = "#3b3259";
    c.fillRect(34, 79, W - 68, 2);
    // 2 alignment holes + 2 guide pins
    c.fillStyle = "#06040d";
    c.fillRect(44, 87, 8, 8);
    c.fillRect(W - 52, 87, 8, 8);
    c.fillRect(68, 89, 5, 5);
    c.fillRect(W - 73, 89, 5, 5);
    c.fillStyle = "#625885";
    c.fillRect(46, 87, 4, 2);
    c.fillRect(W - 50, 87, 4, 2);

    // 4 corner screws with pixel cross-slots
    for (const [sx, sy] of [[8, 8], [W - 14, 8], [8, H - 14], [W - 14, H - 14]]) {
      c.fillStyle = "#7a7396"; c.fillRect(sx, sy, 6, 6);
      c.fillStyle = "#120e1f"; c.fillRect(sx + 2, sy + 1, 2, 4); c.fillRect(sx + 1, sy + 2, 4, 2);
      c.fillStyle = "#b8b2d4"; c.fillRect(sx, sy, 2, 2);
    }

    // Corner mini pixel EQ bars + blinking PLAY LED
    const ledOn = Math.floor(clock * 2.5) % 2 === 0;
    c.fillStyle = ledOn ? colC : "#2b5247";
    c.fillRect(14, 86, 4, 4);
    c.fillStyle = ledOn ? "#ffffff" : colC;
    c.fillRect(15, 87, 1, 1);
    for (let b = 0; b < 3; b++) {
      const h = 2 + Math.floor(Math.abs(Math.sin(clock * 5 + b * 1.4 + beat * 2)) * 8);
      c.fillStyle = colors[(b + 1) % colors.length];
      c.fillRect(W - 26 + b * 4, 94 - h, 3, h);
    }
  };

  paintCas();

  // Sticker meta bar + lyric box positioned cleanly over the upper label
  const sticker = S.el("div", "kv-m-cas-label", front);
  const meta = S.el("div", "kv-m-cas-meta", sticker);
  S.el("span", "", meta, T.sideA);
  S.el("span", "", meta, T.pixelTape);
  const txtBox = S.el("div", "kv-m-cas-txt-box", sticker);
  const txtEl = S.el("div", "kv-m-cas-txt", txtBox);

  // Floating 3D extruded active word pop badge sitting below the tape window
  const pop = S.el("div", "kv-m-cas-pop", rig);
  pop.style.transform = `translate3d(-50%, 0, ${px(S, 0.85)})`;

  S.canvas((ctx, dt, w, h) => {
    clock += dt;
    spinAngle += dt * (2.6 + beat * 2.2);
    beat = Math.max(0, beat - dt * 2.8);
    ctx.imageSmoothingEnabled = false;

    // Retro pixel horizon grid
    const horizon = h * 0.64;
    ctx.fillStyle = colors[0] || "#ff4d6d";
    ctx.globalAlpha = 0.16;
    for (let r = 0; r < 6; r++) {
      const y = Math.floor(horizon + Math.pow((r + (clock * 0.7) % 1) / 6, 1.8) * (h - horizon));
      ctx.fillRect(0, y, w, 2);
    }
    ctx.globalAlpha = 0.11;
    for (let k = -6; k <= 6; k++) {
      const bx = w / 2 + k * (w * 0.12);
      ctx.strokeStyle = colors[2] || "#2ee6a6";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w / 2 + k * (w * 0.025), horizon);
      ctx.lineTo(bx, h);
      ctx.stroke();
    }

    // Twinkling pixel stars
    for (const s of stars) {
      ctx.globalAlpha = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(clock * 2.4 + s.ph));
      ctx.fillStyle = s.c;
      const sx = Math.floor(s.x * w), sy = Math.floor(s.y * h);
      ctx.fillRect(sx, sy, s.s, s.s);
    }
    ctx.globalAlpha = 1;
    paintCas();
  });

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      progress = S.words.length > 1 ? i / (S.words.length - 1) : 0.5;
      beat = 1;

      if (w.line !== curLine) {
        curLine = w.line;
        txtEl.replaceChildren();
        txtEl.style.cssText = type(f);
        const [bw, bh] = room(S, txtBox);
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), bw * 0.94, bh * 0.88, isTall ? 0.62 : 0.78, 1.24, 0.22, 0.18);
        txtEl.style.fontSize = px(S, sz);
        lineEs = line.words.map((lw) => S.el("span", "kv-m-cas-w", txtEl, say(f, lw.text)));
        shrinkToFit(S, txtBox, txtEl, sz);
      }

      lineEs.forEach((el, j) => {
        const cur = j === localIdx;
        el.style.opacity = j <= localIdx ? "1" : "0.28";
        el.style.background = cur ? S.tone(w.line + j) : "transparent";
        el.style.color = cur ? "var(--ton)" : "#14101d";
      });

      const col = S.tone(i);
      const pSz = fit(S, f, w.text, isTall ? 1.05 : 1.12, cw * 0.8);
      pop.textContent = say(f, w.text);
      pop.style.cssText = `transform:translate3d(-50%, 0, ${px(S, 0.85)});${type(f)}font-size:${px(S, pSz)};background:${col};color:var(--ton);box-shadow:${px(S, 0.12)} ${px(S, 0.12)} 0 #090612, 0 0 ${px(S, 0.4)} color-mix(in srgb,${col} 55%,transparent)`;
      if (!S.jump) {
        S.anim(pop, [
          { transform: `translate3d(-50%, ${px(S, 0.28)}, ${px(S, 0.45)}) scale(.82)` },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1.06)`, offset: 0.65 },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1)` },
        ], { duration: quick(w, 340), easing: BACK });
      }

      const ry = (localIdx % 2 ? 1 : -1) * (isTall ? 9 : 13) + Math.sin(w.line * 1.1) * 4;
      const rx = 10 + (w.line % 2) * 3;
      move(S, rig, `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${((localIdx % 2 ? 1 : -1) * 1.5).toFixed(1)}deg)`, quick(w, 520), OUT);
    },
  };
};

const vinylFly = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const discSize = isTall ? Math.min(S.vw * 0.9, 8.2) : Math.min(S.vh * 0.84, 8.6);
  const uid = Math.random().toString(36).slice(2, 8);
  const rings = [];
  const sparks = [];

  const world = space(S, S.root, 14);
  const stage = S.el("div", "kv-m-vfly-stage", world);
  stage.style.cssText = `width:${px(S, discSize)};height:${px(S, discSize)};transform:translate(-50%,-50%) rotateX(12deg)`;

  const disc = S.el("div", "kv-m-vfly-disc", stage);
  disc.style.boxShadow = `0 0 0 ${px(S, 0.08)} color-mix(in srgb, ${colors[0]} 65%, transparent), 0 ${px(S, 0.45)} ${px(S, 1.5)} rgba(0,0,0,.78), 0 0 ${px(S, 1.1)} color-mix(in srgb, ${colors[1]} 32%, transparent)`;
  S.el("div", "kv-m-vfly-strobe", disc);

  // Curved label engraving along the outer vinyl groove
  const svgWrap = S.el("div", "kv-m-vfly-svg", disc);
  const grooveLabel = `${[S.song?.artist, S.song?.title].filter(Boolean).join("  ·  ") || "VINYL"}  ·  ${T.vinylRpm}  ·  `;
  svgWrap.innerHTML = `<svg viewBox="0 0 200 200"><defs><path id="kv-vg-${uid}" d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"/></defs><text fill="rgba(255,255,255,0.42)" font-size="7.4" font-weight="700" letter-spacing="2.4"><textPath href="#kv-vg-${uid}">${escXml(grooveLabel.repeat(2))}</textPath></text></svg>`;

  const label = S.el("div", "kv-m-vfly-label", disc);
  label.style.background = S.song?.cover ? `center/cover url("${S.song.cover}")` : `radial-gradient(circle, ${colors[1]}, ${colors[0]} 68%)`;
  S.el("i", "kv-m-vfly-hole", label);

  const arm = S.el("div", "kv-m-vfly-arm", stage);
  S.el("b", "kv-m-vfly-pivot", arm);
  S.el("i", "kv-m-vfly-rod", arm);
  const head = S.el("em", "kv-m-vfly-head", arm);
  head.style.background = colors[0];

  const layer = S.el("div", "kv-m-vfly-layer", S.root);
  let curLine = -1, box = null, es = [];

  S.canvas((ctx, dt, w, h) => {
    const cx = w / 2, cy = h / 2;
    const baseR = (discSize * S.u) * 0.42;
    for (let k = rings.length - 1; k >= 0; k--) {
      const r = rings[k];
      r.life += dt;
      if (r.life >= r.max) { rings.splice(k, 1); continue; }
      const p = r.life / r.max;
      ctx.globalAlpha = (1 - p) * 0.65;
      ctx.strokeStyle = r.col;
      ctx.lineWidth = Math.max(2, (1 - p) * S.u * 0.1);
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * (0.35 + p * 0.95), 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let k = sparks.length - 1; k >= 0; k--) {
      const sp = sparks[k];
      sp.life += dt;
      if (sp.life >= sp.max) { sparks.splice(k, 1); continue; }
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      ctx.globalAlpha = 1 - sp.life / sp.max;
      ctx.fillStyle = sp.col;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  });

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      const pct = line.words.length < 2 ? 0.5 : localIdx / (line.words.length - 1);
      arm.style.transform = `rotate(${(18 + pct * 14).toFixed(1)}deg)`;

      const col = S.tone(i);
      rings.push({ life: 0, max: 0.72, col });
      for (let s = 0; s < 6; s++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (0.14 + Math.random() * 0.25) * Math.min(S.W, S.H);
        sparks.push({ x: S.W / 2, y: S.H / 2, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, s: Math.max(2, 0.045 * S.u), life: 0, max: 0.5, col: colors[(i + s) % colors.length] });
      }

      if (w.line !== curLine) {
        if (box) {
          const old = box;
          S.leave(old, [
            { opacity: 1, transform: "translate(-50%,-50%) rotate(0deg) scale(1)" },
            { opacity: 0, transform: "translate(-50%,-50%) rotate(-18deg) scale(.72)" },
          ], 260);
        }
        curLine = w.line;
        box = S.el("div", "kv-m-vfly-words", layer);
        box.style.cssText = `width:${px(S, Math.min(S.vw * 0.88, discSize * 1.15))};max-height:${px(S, discSize * 0.82)};${type(f)}`;
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), Math.min(S.vw * 0.84, discSize * 1.05), discSize * 0.68, isTall ? 1.55 : 1.9, 1.32, 0.26, 0.22);
        box.style.fontSize = px(S, sz);
        es = line.words.map((lw) => {
          const e = S.el("span", "kv-m-vfly-w", box, say(f, lw.text));
          e.style.opacity = "0";
          return e;
        });
        shrinkToFit(S, layer, box, sz);
      }

      es.forEach((el, j) => {
        const cur = j === localIdx, past = j < localIdx;
        if (j > localIdx) {
          el.style.opacity = "0";
          el.style.background = "transparent";
          return;
        }
        el.style.opacity = "1";
        el.style.color = cur ? "var(--ton)" : "#fffaf0";
        el.style.background = cur ? S.tone(w.line + j) : "transparent";
        el.style.boxShadow = cur ? `0 0 ${px(S, 0.45)} color-mix(in srgb,${S.tone(w.line + j)} 70%,transparent)` : "none";
        el.style.textShadow = cur ? "none" : "0 3px 16px rgba(0,0,0,.95), 0 0 8px rgba(0,0,0,.9)";
        if (cur && !S.jump) {
          const dir = (j % 2 === 0 ? -1 : 1);
          const dy = (j % 3 === 0 ? -1.4 : 0.9);
          S.anim(el, [
            { transform: `translate3d(${dir * 4.2}em, ${dy}em, 0) rotate(${dir * 16}deg) scale(1.42)`, opacity: 0, filter: `blur(${px(S, 0.14)})` },
            { transform: `translate3d(${-dir * 0.14}em, 0, 0) rotate(${-dir * 2}deg) scale(1.06)`, opacity: 1, filter: "blur(0)", offset: 0.72 },
            { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1, filter: "blur(0)" },
          ], { duration: quick(w, 410), easing: BACK });
        } else if (past && el.style.transform !== "") {
          el.style.transform = "";
        }
      });
    },
  };
};

const emailInbox = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const maxRows = isTall ? 2 : 4;
  const winW = isTall ? Math.min(S.vw * 0.92, 8.6) : Math.min(S.vw * 0.9, 13.8);
  const winH = isTall ? Math.min(S.vh * 0.8, 12.6) : Math.min(S.vh * 0.82, 7.8);

  const win = S.el("div", `kv-m-mail ${isTall ? "tall" : "wide"}`, S.root);
  win.style.cssText = `width:${px(S, winW)};height:${px(S, winH)}`;

  // Title bar
  const bar = S.el("div", "kv-m-mail-bar", win);
  const dots = S.el("div", "kv-m-mail-dots", bar);
  ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((bg) => { S.el("i", "", dots).style.background = bg; });
  const titleWrap = S.el("div", "kv-m-mail-title", bar);
  const icon = S.el("span", "kv-m-mail-ico", titleWrap);
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`;
  S.el("b", "", titleWrap, T.inbox);
  const rightBar = S.el("div", "kv-m-mail-right", bar);
  const toast = S.el("span", "kv-m-mail-toast", rightBar, `✉ ${T.newMail}`);
  const badge = S.el("span", "kv-m-mail-badge", rightBar, "1");

  const body = S.el("div", "kv-m-mail-body", win);
  const list = S.el("div", "kv-m-mail-list", body);
  const pane = S.el("div", "kv-m-mail-pane", body);
  const head = S.el("div", "kv-m-mail-head", pane);
  const headMeta = S.el("div", "kv-m-mail-hmeta", head);
  const fromEl = S.el("div", "kv-m-mail-from", headMeta);
  const subjEl = S.el("div", "kv-m-mail-subj", headMeta);
  const tagEl = S.el("span", "kv-m-mail-tag", head, "#01");
  const msgArea = S.el("div", "kv-m-mail-msg-area", pane);
  const msgEl = S.el("div", "kv-m-mail-msg", msgArea);

  const artist = S.song?.artist || "Live Mail";
  const songTitle = S.song?.title || "Lyrics";
  const initial = (artist.trim()[0] || "♪").toUpperCase();

  let curLine = -1, wordEs = [];

  const launchFlyer = (text, col) => {
    const fl = S.el("div", "kv-m-mail-flyer", S.root);
    fl.style.borderColor = col;
    fl.style.boxShadow = `0 ${px(S, 0.25)} ${px(S, 0.8)} rgba(0,0,0,.55), 0 0 ${px(S, 0.45)} color-mix(in srgb,${col} 55%,transparent)`;
    const env = S.el("div", "kv-m-mail-env", fl);
    env.style.background = col;
    env.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`;
    const info = S.el("div", "kv-m-mail-fltxt", fl);
    S.el("b", "", info, T.newMail);
    S.el("span", "", info, text);
    S.leave(fl, [
      { transform: "translate(72%, -125%) rotate(-20deg) scale(.62)", opacity: 0.95 },
      { transform: "translate(-18%, -14%) rotate(4deg) scale(1.04)", opacity: 1, offset: 0.68 },
      { transform: "translate(-32%, -18%) rotate(0deg) scale(.86)", opacity: 0 },
    ], 560);
  };

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      const col = S.tone(w.line);

      if (w.line !== curLine) {
        curLine = w.line;
        const count = w.line + 1;
        badge.textContent = String(count);
        badge.style.background = col;
        tagEl.textContent = `#${String(count).padStart(2, "0")}`;
        tagEl.style.background = `color-mix(in srgb, ${col} 22%, transparent)`;
        tagEl.style.color = col;
        tagEl.style.borderColor = col;

        fromEl.textContent = `${T.from}: ${artist}  ·  ${T.toYou}`;
        subjEl.textContent = `${T.subj}: ${songTitle}`;

        // Rebuild visible inbox stack newest first
        list.replaceChildren();
        const start = Math.max(0, w.line - maxRows + 1);
        for (let li = w.line; li >= start; li--) {
          const item = S.lines[li];
          const isNew = li === w.line;
          const rCol = S.tone(li);
          const row = S.el("div", `kv-m-mail-row ${isNew ? "now" : ""}`, list);
          if (isNew) row.style.borderLeftColor = rCol;
          const av = S.el("div", "kv-m-mail-av", row, initial);
          av.style.background = rCol;
          const meta = S.el("div", "kv-m-mail-rmeta", row);
          const top = S.el("div", "kv-m-mail-rtop", meta);
          S.el("b", "", top, artist);
          S.el("small", "", top, fmtTime(item.t));
          const preview = (item.text || item.words?.map((x) => x.text).join(" ") || "").trim();
          S.el("div", "kv-m-mail-rsubj", meta, preview);
          if (isNew) {
            const dot = S.el("i", "kv-m-mail-dot", row);
            dot.style.background = rCol;
            if (!S.jump) {
              S.anim(row, [
                { transform: "translateX(-1.4em) scale(.94)", opacity: 0.2 },
                { transform: "none", opacity: 1 },
              ], { duration: 360, easing: BACK });
            }
          }
        }

        // Reading pane lyric text
        msgEl.replaceChildren();
        msgEl.style.cssText = type(f);
        const [pw, ph] = room(S, msgArea);
        const sz = fillBox(S, line.words.map((x) => ({ text: x.text, f })), pw * 0.94, ph * 0.86, isTall ? 1.45 : 1.7, 1.38, 0.24, 0.24);
        msgEl.style.fontSize = px(S, sz);
        wordEs = line.words.map((lw) => S.el("span", "kv-m-mail-w", msgEl, say(f, lw.text)));
        shrinkToFit(S, msgArea, msgEl, sz);

        if (!S.jump) {
          const preview = (line.text || line.words.map((x) => x.text).join(" ") || "").trim();
          launchFlyer(preview, col);
          S.anim(badge, [{ transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 320, easing: BACK });
          S.anim(toast, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 1, offset: 0.72 }, { opacity: 0.38, transform: "translateY(-1px)" }], { duration: 900, easing: OUT });
        }
        toast.style.color = col;
      }

      wordEs.forEach((el, j) => {
        const cur = j === localIdx;
        const wc = S.tone(w.line + j);
        el.style.opacity = j <= localIdx ? "1" : "0.24";
        el.style.background = cur ? wc : "transparent";
        el.style.color = cur ? "var(--ton)" : "#f6f4ff";
        if (cur && !S.jump) {
          S.anim(el, [
            { transform: "translateX(.75em) scale(.92)", opacity: 0.35 },
            { transform: "none", opacity: 1 },
          ], { duration: quick(w, 290), easing: BACK });
        }
      });
    },
  };
};

export const MORE_3D = [
  { id: "3d-tunnel", name: { en: "Tunnel", de: "Tunnel" }, make: tunnel },
  { id: "3d-book", name: { en: "Book", de: "Buch" }, make: book },
  { id: "3d-domino", name: { en: "Domino", de: "Domino" }, make: domino },
  { id: "3d-cassette", name: { en: "Pixel Tape", de: "Pixel-Kassette" }, make: cassette3d },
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
  { id: "vinyl-fly", name: { en: "Vinyl Groove", de: "Schallplatte" }, make: vinylFly },
];
export const MORE_SCENES = [
  { id: "arcade", name: { en: "Arcade", de: "Spielhalle" }, make: arcade },
  { id: "cinema", name: { en: "Cinema", de: "Kino" }, make: cinema },
  { id: "turntable", name: { en: "Record player", de: "Plattenspieler" }, make: turntable },
  { id: "email-inbox", name: { en: "Inbox", de: "Posteingang" }, make: emailInbox },
];
