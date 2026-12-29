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

const pxBackdrop = (S, count = 20) => {
  const colors = paletteHex(S);
  const pts = Array.from({ length: count }, (_, k) => ({
    x: rnd(k * 7 + 1), y: rnd(k * 11 + 3), s: k % 4 === 0 ? 4 : 2, c: k % 3 === 0 ? colors[k % colors.length] : "#f2efe8", ph: rnd(k * 5) * 6.28,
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
      g.globalAlpha = 0.22 + 0.5 * (0.5 + 0.5 * Math.sin(clock * 2.1 + p.ph));
      g.fillStyle = p.c;
      g.fillRect(Math.floor(p.x * w), Math.floor(p.y * h), p.s, p.s);
    }
    g.globalAlpha = 1;
  });
};

const tunnel = (S) => {
  S.el("div", "kv-m-tun-bg", S.root);
  pxBackdrop(S, 18);
  const world = space(S, S.root, 9);
  const N = 9, D = 3.0, span = N * D;
  const gw = tall(S) ? 7.8 : 12.2, gh = tall(S) ? 10.2 : 7.2;
  const gates = Array.from({ length: N }, (_, k) => {
    const g = S.el("div", "kv-m-gate", world);
    const accent = k % 3 === 0;
    const col = accent ? S.tone(k) : "rgba(236,232,224,0.48)";
    g.style.cssText = `width:${px(S, gw)};height:${px(S, gh)};color:${col};border-color:${col};border-width:${accent ? "4px" : "2px"};border-radius:0;`;
    if (accent) for (const c of ["tl", "tr", "bl", "br"]) S.el("i", `kv-m-gcor ${c}`, g);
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
    const depth = [1, 2, 3].map((n) => `0 ${n * 4}px 0 color-mix(in srgb,${col} ${78 - n * 18}%,#09080c)`).join(",");
    e.style.color = "#f6f3ec";
    e.style.textShadow = `${depth},0 16px 0 #09080c`;
    const z = d < 0 ? 7.5 : 0;
    if (d < 0) {
      move(S, e, `${at(S, 0, 0, z)}${MID}`, 90, "ease-in");
      e.style.opacity = "0";
    } else {
      e.style.transition = "none";
      e.style.transform = `${at(S, 0, 0, 0)}${MID}`;
      e.style.opacity = "1";
      if (!S.jump) {
        S.anim(e, [
          { transform: `${at(S, 0, 0, -4.5)}${MID}`, opacity: 0 },
          { transform: `${at(S, 0, 0, 0)}${MID}`, opacity: 1 },
        ], { duration: quick(S.words[j], 240), easing: OUT });
      }
    }
  });
  return {
    step(i) {
      const shift = i * D * 0.56;
      gates.forEach((g, k) => {
        const z = ((k * D + shift) % span) - (N - 1.5) * D;
        const wrapped = g.prevZ !== null && z < g.prevZ - D;
        g.prevZ = z;
        const op = Math.max(0.08, Math.min(0.88, (z + (N - 1.5) * D) / (span * 0.85)));
        g.style.opacity = op.toFixed(2);
        move(S, g, `${at(S, 0, 0, z)}${MID}`, wrapped ? 0 : 460, OUT);
      });
      show(i);
    },
  };
};

const book = (S) => {
  pxBackdrop(S, 20);
  const isTall = tall(S);
  const bw = isTall ? Math.min(8.5, S.vw * 0.94) : Math.min(13.0, S.vw * 0.86);
  const bh = isTall ? Math.min(8.4, S.vh * 0.56) : Math.min(7.1, S.vh * 0.78);
  const pw = bw / 2;
  const world = space(S, S.root, 14);
  const rig = S.el("div", "kv-m-book", world);
  rig.style.cssText = `width:${px(S, bw)};height:${px(S, bh)};transform:${MID} rotateX(${isTall ? 9 : 14}deg) rotateY(${isTall ? 0 : -4}deg)`;
  const cover = S.el("div", "kv-m-cover", rig);
  cover.style.transform = `translateZ(${px(S, -0.09)})`;
  for (const c of ["tl", "tr", "bl", "br"]) S.el("i", `kv-m-bclasp ${c}`, cover);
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
          sp.style.boxShadow = "3px 3px 0 #1b1610";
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
        sp.style.color = on ? "var(--ton)" : "#1b1610";
        sp.style.boxShadow = on ? "3px 3px 0 #1b1610" : "none";
        if (on && !S.jump) S.anim(sp, [{ transform: "scale(1.1)" }, { transform: "scale(1)" }], 240);
      });
    },
  };
};

const domino = (S) => {
  pxBackdrop(S, 20);
  return byLine((S, line, box, id) => {
    const isTall = tall(S), f = S.face(id);
    const world = space(S, box, 11);
    const floor = S.el("div", "kv-m-floor", world);
    const cw = isTall ? 4.6 : 4.5, ch = isTall ? 2.8 : 3.1;
    const dx = isTall ? 2.1 : 5.1, dz = isTall ? 2.4 : 2.1;
    floor.style.cssText = `width:${px(S, 42)};height:${px(S, 42)};--g:${px(S, 1.4)};transform:translate3d(0,${px(S, ch * 0.56)},${px(S, -line.words.length * dz * 0.5)}) rotateX(78deg)${MID}`;

    const cards = line.words.map((w, k) => {
      const col = S.tone(id + k);
      const e = S.el("div", "kv-m-slab", world);
      const sz = fit(S, f, w.text, isTall ? 1.35 : 1.52, cw * 0.8);
      e.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch / 2)};background:#f2ede2;color:#171514;box-shadow:inset 3px 3px 0 rgba(255,255,255,.45),inset -3px -3px 0 rgba(0,0,0,.22),6px 6px 0 rgba(0,0,0,.45);${type(f)}font-size:${px(S, sz)}`;
      e.col = col;
      S.el("small", "kv-m-slab-n", e, String(k + 1).padStart(2, "0"));
      S.el("i", "kv-m-slab-rule", e);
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
          const sc = cur ? 1.06 : past ? 0.94 : 0.96;
          const lift = cur ? 0.5 : 0;
          c.style.background = cur ? c.col : "#f2ede2";
          c.style.color = cur ? "var(--ton)" : "#171514";
          move(S, c, `${at(S, c.px, 0, c.pz + lift)} rotateX(${rot}deg) scale(${sc})`, ms, cur ? BACK : OUT);
          c.style.opacity = cur ? "1" : past ? "0.52" : "0.86";
        });
        const yaw = isTall ? (k % 2 ? 6 : -6) : (k % 2 ? 10 : -10);
        move(S, world, `${at(S, 0, isTall ? -0.35 : -0.15, 0.8)} rotateX(-13deg) rotateY(${yaw}deg) ${at(S, -act.px, 0, -act.pz)}`, ms);
        last = k;
      },
      leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "scale(.88)" }], 280),
    };
  })(S);
};

/* ---------- single words ---------- */

const prismSplit = (S) => {
  const optics = S.el("div", "kv-m-optics", S.root);
  const inRay = S.el("i", "kv-m-inray", optics);
  const tri = S.el("div", "kv-m-prism-tri", optics);
  tri.innerHTML = `<svg viewBox="0 0 120 104" aria-hidden="true"><polygon points="60,6 114,98 6,98" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.42)" stroke-width="2"/><line x1="60" y1="6" x2="60" y2="98" stroke="rgba(255,255,255,0.12)" stroke-width="1"/></svg>`;
  const rayA = S.el("i", "kv-m-outray", optics);
  const rayB = S.el("i", "kv-m-outray", optics);
  const rayC = S.el("i", "kv-m-outray", optics);
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} translateY(-.2em) scale(1.04)` }], 130);
      }
      trail.textContent = trailText(S, w, i, 2);
      const colA = S.tone(i), colB = S.tone(i + 2), colC = S.tone(i + 4);
      const tilt = (i % 2 ? 1 : -1) * 4;
      inRay.style.background = "linear-gradient(90deg, transparent, rgba(255,255,255,0.85))";
      rayA.style.background = `linear-gradient(90deg, ${colA}, transparent 90%)`;
      rayB.style.background = `linear-gradient(90deg, ${colB}, transparent 92%)`;
      rayC.style.background = `linear-gradient(90deg, ${colC}, transparent 88%)`;
      rayA.style.transform = `translate(0,-50%) rotate(${-11 + tilt * 0.4}deg)`;
      rayB.style.transform = `translate(0,-50%) rotate(${tilt * 0.4}deg)`;
      rayC.style.transform = `translate(0,-50%) rotate(${11 + tilt * 0.4}deg)`;
      tri.style.transform = `translate(-50%,-50%) rotate(${tilt}deg)`;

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
      S.pose(wrap, { r: (i % 2 ? -1.4 : 1.4) }, 0);
      const ms = quick(w, 420);
      S.anim(c1, [
        { transform: "translate(-.48em,-.06em) skewX(-8deg)", opacity: 0.75 },
        { transform: "translate(-.06em,.015em)", opacity: 0.7 },
      ], { duration: ms, easing: BACK });
      S.anim(c2, [
        { transform: "translate(.48em,.06em) skewX(8deg)", opacity: 0.75 },
        { transform: "translate(.06em,-.015em)", opacity: 0.7 },
      ], { duration: ms, easing: BACK });
      S.anim(c3, [
        { transform: "translate(0,-.2em)", opacity: 0.42 },
        { transform: "translate(0,-.04em)", opacity: 0.34 },
      ], { duration: ms, easing: BACK });
      S.anim(main, [
        { transform: "scale(.84)", opacity: 0 },
        { transform: "scale(1.03)", opacity: 1, offset: 0.65 },
        { transform: "scale(1)", opacity: 1 },
      ], { duration: ms * 0.85, easing: OUT });
    },
  };
};

const neonSign = (S) => {
  const isTall = tall(S);
  S.el("div", "kv-m-brick-wall", S.root);
  const spill = S.el("div", "kv-m-neon-spill", S.root);
  const mount = S.el("div", "kv-m-neon-mount", S.root);
  mount.style.width = px(S, Math.min(S.vw * 0.88, isTall ? 8.0 : 12.2));
  S.el("i", "kv-m-neon-rail top", mount);
  S.el("i", "kv-m-neon-rail bot", mount);
  const trail = S.el("div", "kv-m-neon-trail", mount);
  const slot = S.el("div", "kv-m-neon-slot", mount);
  const tube = S.el("div", "kv-m-neon-tube", mount);
  S.el("i", "kv-m-boot l", tube);
  S.el("i", "kv-m-boot r", tube);
  const maxW = Math.min(S.vw * 0.82, isTall ? 7.4 : 11.4);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), col = S.tone(i), subCol = S.tone(i + 2);
      spill.style.background = `radial-gradient(46% 38% at 50% 50%, color-mix(in srgb,${col} 32%,transparent), color-mix(in srgb,${col} 10%,transparent) 50%, transparent 78%)`;
      tube.style.background = "#fff";
      tube.style.boxShadow = `0 0 ${px(S, 0.08)} #fff, 0 0 ${px(S, 0.24)} ${subCol}, 0 0 ${px(S, 0.52)} ${subCol}`;
      trail.textContent = trailText(S, w, i, 2);
      trail.style.color = `color-mix(in srgb, ${subCol} 80%, #fff)`;
      trail.style.textShadow = `0 0 ${px(S, 0.2)} ${subCol}`;
      old?.remove();
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.25 : 2.95, ic ? maxW * 0.72 : maxW);
      const e = (old = S.el("div", "kv-m-neon-w", slot, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:#fffdf9;text-shadow:0 0 ${px(S, 0.04)} #fff,0 0 ${px(S, 0.16)} ${col},0 0 ${px(S, 0.42)} ${col},0 0 ${px(S, 0.78)} color-mix(in srgb,${col} 80%,transparent)`;
      if (!S.jump) {
        S.anim(e, [
          { opacity: 0.22 }, { opacity: 1, offset: 0.16 }, { opacity: 0.4, offset: 0.28 },
          { opacity: 1, offset: 0.46 }, { opacity: 0.75, offset: 0.6 }, { opacity: 1 },
        ], { duration: 280, easing: "linear" });
      }
    },
  };
};

const fireworks = (S) => {
  const parts = [];
  const colors = paletteHex(S);
  const warmGold = ["#ffe8b3", "#ffd166", "#ffad60", "#fff4d9"];
  const burst = (cx, cy, count, baseHueIdx, willow = false) => {
    const baseCol = willow ? warmGold[baseHueIdx % warmGold.length] : colors[baseHueIdx % colors.length];
    for (let k = 0; k < count; k++) {
      const ang = (k / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
      const spd = (willow ? 0.14 + Math.random() * 0.34 : 0.18 + Math.random() * 0.44) * Math.min(S.W, S.H);
      parts.push({
        x: cx, y: cy, trail: [[cx, cy]],
        vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - S.H * 0.05,
        life: 0, max: (willow ? 1.2 : 0.9) + Math.random() * 0.55,
        col: k % 3 === 0 ? warmGold[k % warmGold.length] : baseCol,
        w: willow ? 1.3 : 1.7,
        crackle: k % 5 === 0,
      });
    }
  };
  S.canvas((ctx, dt) => {
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      p.life += dt;
      if (p.life >= p.max) { parts.splice(k, 1); continue; }
      p.vx *= Math.pow(0.32, dt);
      p.vy = p.vy * Math.pow(0.34, dt) + S.H * 0.2 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.trail.push([p.x, p.y]);
      if (p.trail.length > 10) p.trail.shift();
      const a = Math.max(0, 1 - p.life / p.max);
      ctx.lineCap = "round";
      for (let t = 1; t < p.trail.length; t++) {
        const frac = t / p.trail.length;
        ctx.globalAlpha = a * frac * 0.92;
        ctx.strokeStyle = t === p.trail.length - 1 ? "#fffaf0" : p.col;
        ctx.lineWidth = Math.max(0.7, p.w * frac);
        ctx.beginPath();
        ctx.moveTo(p.trail[t - 1][0], p.trail[t - 1][1]);
        ctx.lineTo(p.trail[t][0], p.trail[t][1]);
        ctx.stroke();
      }
      if (p.crackle && a < 0.65 && Math.sin(p.life * 45) > 0.3) {
        ctx.globalAlpha = a * 0.95;
        ctx.fillStyle = "#fff6de";
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
  });
  const trail = S.el("div", "kv-m-trail", S.root);
  let old;
  return {
    step(i) {
      const w = S.words[i], f = S.face(w.line), isTall = tall(S), col = S.tone(i);
      if (old) {
        const o = old;
        S.leave(o, [{ opacity: 1, transform: o.style.transform }, { opacity: 0, transform: `${o.style.transform} translateY(-.18em) scale(1.06)` }], 200);
      }
      trail.textContent = trailText(S, w, i, 2);
      burst(S.W * 0.5, S.H * 0.44, 42, i, false);
      burst(S.W * (i % 2 ? 0.28 : 0.72), S.H * 0.32, 30, i + 1, true);
      if (parts.length > 360) parts.splice(0, parts.length - 360);
      const ic = S.icon(w);
      const sz = fit(S, f, w.text, isTall ? 2.4 : 3.15, ic ? S.mw * 0.72 : S.mw * 0.88);
      const e = (old = S.el("div", "kv-w kv-m-fw", S.root, say(f, w.text)));
      if (ic) e[w.i % 2 ? "append" : "prepend"](ic);
      e.style.cssText = `${type(f)}font-size:${px(S, sz)};color:${col}`;
      S.enter(e, { s: 0.72, o: 0, y: 0.3 }, { s: 1, o: 1, y: 0 }, quick(w, 380), OUT);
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
    phase += dt * 1.45;
    ampKick = Math.max(0, ampKick - dt * 1.8);
    const linesCount = 12;
    const spanY = h * 0.44;
    const topY = h * 0.34;
    for (let b = 0; b < linesCount; b++) {
      const frac = b / (linesCount - 1);
      const base = topY + frac * spanY;
      const isCenter = b === 5;
      const amp = h * (0.018 + (isCenter ? 0.042 : 0.022) + ampKick * (isCenter ? 0.045 : 0.018));
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const nx = x / w;
        const env = Math.pow(Math.sin(nx * Math.PI), 1.7);
        const y = base - env * (Math.sin(nx * Math.PI * 3.5 + phase + b * 0.52) * 0.5 + Math.cos(nx * Math.PI * 7.2 - phase * 0.8 + b * 0.35) * 0.32 + 0.35) * amp;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isCenter ? colors[0] : "rgba(235,232,226,0.3)";
      ctx.lineWidth = isCenter ? Math.max(1.8, S.u * 0.032) : 1.15;
      ctx.globalAlpha = isCenter ? 0.92 : 0.24 + (1 - Math.abs(frac - 0.46) * 2) * 0.22;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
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
          e.style.textShadow = "";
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
  const head = S.el("div", "kv-m-mag-hd", card);
  S.el("span", "", head, `${T.issue} № ${String(id + 1).padStart(2, "0")}`);
  S.el("span", "kv-m-mag-art", head, (S.song?.artist || "EDITION").toLocaleUpperCase("de"));
  const body = S.el("div", "kv-m-mag-body", card);
  S.el("i", "kv-m-mag-quote", body, "“");
  const foot = S.el("div", "kv-m-mag-ft", card);
  S.el("span", "", foot, S.song?.title || "Lyrics");
  S.el("span", "kv-m-mag-pg", foot, String((id + 1) * 2).padStart(2, "0"));

  const editFaces = [
    { family: '"KV Bodoni", serif', wt: 800, k: 1.06, ls: "-.02em" },
    { family: '"KV Archivo", sans-serif', wt: 900, stretch: "extra-condensed", up: true, k: 1.18, ls: "0" },
    { family: '"KV Tech", sans-serif', wt: 700, k: 0.96, ls: "-.03em" },
  ];
  const wf = (k) => (S.base ? S.base : editFaces[(id + k) % editFaces.length]);
  const items = line.words.map((w, k) => ({ text: w.text, f: wf(k), k: wf(k).k || 1 }));
  const [rw, rh] = room(S, body);
  const sz = fillBox(S, items, rw * 0.92, rh * 0.9, isTall ? 1.55 : 1.95, 1.18, 0.24, 0.14);
  const wrap = S.el("div", "kv-m-mag-words", body);
  const es = line.words.map((w, k) => {
    const f = wf(k);
    const e = S.el("span", "kv-m-mag-w", wrap, say(f, w.text));
    e.style.cssText = `${type(f)}font-size:${px(S, sz * (f.k || 1))};opacity:0.2`;
    return e;
  });
  return {
    say(k, w) {
      es.forEach((e, j) => {
        const cur = j === k, past = j < k;
        e.style.opacity = cur ? "1" : past ? "0.92" : "0.24";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : "#161412";
        if (cur && !S.jump) S.anim(e, [{ transform: "translateY(.12em) scale(.95)" }, { transform: "none" }], quick(w, 300));
      });
    },
    leave: (b) => S.leave(b, [{ opacity: 1 }, { opacity: 0, transform: "translateY(4%)" }], 260),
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
    const starPalette = ["#f4f6ff", "#8be9fd", "#ffd166"];
    for (let s = 0; s < 28; s++) {
      const dot = S.el("i", s % 6 === 0 ? "big" : "", stars);
      dot.style.cssText = `left:${(rnd(id * 11 + s) * 96).toFixed(1)}%;top:${(rnd(s * 7 + id) * 76).toFixed(1)}%;background:${starPalette[s % starPalette.length]}`;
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
    ship.innerHTML = '<svg viewBox="0 0 11 9" shape-rendering="crispEdges" aria-hidden="true"><rect x="5" y="0" width="1" height="2" fill="#fff"/><rect x="4" y="2" width="3" height="2" fill="#fff"/><rect x="2" y="4" width="7" height="2" fill="#e6ecf5"/><rect x="0" y="6" width="11" height="2" fill="#d3dce8"/><rect x="5" y="3" width="1" height="2" fill="#4cc9f0"/><rect x="0" y="5" width="1" height="3" fill="#ff595e"/><rect x="10" y="5" width="1" height="3" fill="#ff595e"/><rect x="4" y="8" width="1" height="1" fill="#ffd166"/><rect x="6" y="8" width="1" height="1" fill="#ffd166"/></svg>';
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
        e.style.textShadow = `0 3px 0 #000`;
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.38) translateY(-.18em)" }, { transform: "none" }], quick(w, 260));
      });
      if (mode === 1 && ship && laser) {
        const leftPct = 18 + (line.words.length < 2 ? 32 : (k / (line.words.length - 1)) * 64);
        ship.style.left = laser.style.left = `${leftPct}%`;
        laser.style.background = col;
        if (!S.jump) S.anim(laser, [{ opacity: 1, transform: "translateX(-50%) scaleY(1.2)" }, { opacity: 0.65, transform: "translateX(-50%) scaleY(1)" }], 220);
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
  arm.innerHTML = `<svg viewBox="0 0 60 150" aria-hidden="true"><circle cx="38" cy="18" r="13" fill="#2e2d2c" stroke="#9ea0a4" stroke-width="2"/><rect x="31" y="2" width="14" height="10" rx="2" fill="#4f4e4c"/><circle cx="38" cy="18" r="5" fill="#d9dbde"/><path d="M38 26 C38 64, 48 80, 32 108 L20 128" fill="none" stroke="#cfd2d6" stroke-width="4.5" stroke-linecap="round"/><path d="M38 26 C38 64, 48 80, 32 108 L20 128" fill="none" stroke="#f5f6f8" stroke-width="1.4" stroke-linecap="round"/><g transform="translate(17,130) rotate(30)"><rect x="-6" y="-5" width="12" height="20" rx="1.5" fill="#181716" stroke="#6d6b68" stroke-width="1"/><rect x="-3" y="10" width="6" height="5" fill="${S.tone(id)}"/></g></svg>`;

  const sleeve = S.el("div", "kv-m-sleeve", main);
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
    e.style.opacity = "0.22";
    return e;
  });
  shrinkToFit(S, txtArea, txt, sz);

  const vu = S.el("div", "kv-m-vu", deck);
  const rows = ["L", "R"].map((ch) => {
    const r = S.el("div", "kv-m-vu-row", vu);
    S.el("small", "", r, ch);
    const leds = Array.from({ length: 16 }, (_, j) => {
      const i = S.el("i", "", r);
      i.style.background = j > 12 ? "#e85d3f" : "#f5a623";
      return i;
    });
    return leds;
  });

  return {
    say(k, w) {
      const pct = line.words.length < 2 ? 0.5 : k / (line.words.length - 1);
      arm.style.transform = `rotate(${(6 + pct * 12).toFixed(1)}deg)`;
      es.forEach((e, j) => {
        const cur = j === k;
        e.style.opacity = j <= k ? "1" : "0.26";
        e.style.background = cur ? S.tone(id + j) : "transparent";
        e.style.color = cur ? "var(--ton)" : "#181614";
        if (cur && !S.jump) S.anim(e, [{ transform: "scale(1.06)" }, { transform: "scale(1)" }], quick(w, 260));
      });
      rows.forEach((leds, ri) => {
        const lit = 8 + Math.floor(rnd(id * 7 + k * 3 + ri * 11) * 8);
        leds.forEach((led, j) => { led.style.opacity = j < lit ? "1" : "0.14"; });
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

  let spinAngle = 0, progress = 0, beat = 0, curLine = -1, clock = 0;
  let lineEs = [];

  const world = space(S, S.root, 12);
  const rig = S.el("div", "kv-m-cas-rig", world);
  rig.style.cssText = `width:${px(S, cw)};height:${px(S, ch)};margin-left:${px(S, -cw / 2)};margin-top:${px(S, -ch * (isTall ? 0.56 : 0.64))}`;

  // 4 matte charcoal extruded depth slices behind the cassette front
  for (let d = 4; d >= 1; d--) {
    const sl = S.el("div", "kv-m-cas-slice", rig);
    sl.style.transform = `translateZ(${px(S, -d * 0.14)})`;
    sl.style.background = d === 4 ? "#0c0b0f" : d === 3 ? "#131218" : "#1c1b22";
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
    const accent = colors[0] || "#d95f2c";

    // Authentic 90s TDK/Sony matte charcoal cassette shell
    c.fillStyle = "#27252d";
    c.fillRect(4, 2, W - 8, H - 4);
    c.fillRect(2, 4, W - 4, H - 8);
    c.fillStyle = "#43404e";
    c.fillRect(4, 2, W - 8, 2);
    c.fillRect(2, 4, 2, H - 10);
    c.fillStyle = "#121116";
    c.fillRect(4, H - 4, W - 8, 2);
    c.fillRect(W - 4, 4, 2, H - 8);
    c.fillStyle = "#302d38";
    c.fillRect(6, 6, W - 12, H - 12);
    // Molded grip ridges along top edge
    for (let x = 28; x < W - 28; x += 6) {
      c.fillStyle = "#1b1920";
      c.fillRect(x, 3, 3, 2);
    }

    // Classic warm cream label with tasteful double stripe
    c.fillStyle = "#f2ebdb";
    c.fillRect(12, 10, W - 24, 34);
    c.fillStyle = accent; c.fillRect(12, 10, W - 24, 6);
    c.fillStyle = "#222026"; c.fillRect(12, 16, W - 24, 2);
    c.fillStyle = accent; c.fillRect(12, 41, W - 24, 3);
    c.fillStyle = "#18171b"; c.fillRect(12, 10, W - 24, 1); c.fillRect(12, 43, W - 24, 1);
    // Tiny cassette index marks
    c.fillStyle = "#f2ebdb";
    c.fillRect(16, 12, 2, 2);
    c.fillRect(W - 22, 12, 6, 2);

    // Recessed smoked tape window
    c.fillStyle = "#0e0d12";
    c.fillRect(20, 48, W - 40, 28);
    c.fillStyle = "#4c4957";
    c.fillRect(20, 48, W - 40, 2);
    c.fillRect(20, 74, W - 40, 2);
    c.fillRect(20, 48, 2, 28);
    c.fillRect(W - 22, 48, 2, 28);

    // Magnetic tape ribbon connecting spools
    const lx = 48, rx = W - 48, cy = 62;
    const lRad = Math.round(13 - progress * 4);
    const rRad = Math.round(9 + progress * 4);
    c.fillStyle = "#3f261e";
    c.fillRect(lx, cy + lRad - 2, rx - lx, 2);

    const drawSpool = (cx, rad) => {
      c.fillStyle = "#331e18";
      for (let dy = -rad; dy <= rad; dy += 2) {
        const hw = Math.floor(Math.sqrt(Math.max(0, rad * rad - dy * dy)) / 2) * 2;
        c.fillRect(cx - hw, cy + dy, hw * 2, 2);
      }
      c.fillStyle = "#4f3026";
      for (let dy = -rad + 2; dy <= rad - 2; dy += 4) {
        const hw = Math.max(0, Math.floor(Math.sqrt(Math.max(0, (rad - 2) ** 2 - dy * dy)) / 2) * 2);
        c.fillRect(cx - hw, cy + dy, hw * 2, 1);
      }
      c.fillStyle = "#e8e3d8";
      c.fillRect(cx - 7, cy - 5, 14, 10);
      c.fillRect(cx - 5, cy - 7, 10, 14);
      c.fillStyle = "#19181e";
      for (let t = 0; t < 6; t++) {
        const a = spinAngle + (t * Math.PI) / 3;
        const tx = Math.round(cx + Math.cos(a) * 5) - 1;
        const ty = Math.round(cy + Math.sin(a) * 5) - 1;
        c.fillRect(tx, ty, 2, 2);
      }
      c.fillStyle = "#0b0a0e";
      c.fillRect(cx - 3, cy - 3, 6, 6);
    };
    drawSpool(lx, lRad);
    drawSpool(rx, rRad);

    // Window gauge marks & subtle matte glass reflection
    c.fillStyle = "#d8d1c2";
    for (let x = 68; x <= 92; x += 6) c.fillRect(x, 60, 1, x % 12 === 0 ? 5 : 3);
    c.fillStyle = "rgba(255,255,255,0.08)";
    for (let k = 0; k < 12; k++) c.fillRect(28 + k * 2, 50 + k, 2, 1);

    // Bottom capstan bridge with copper pressure pad & alignment holes
    c.fillStyle = "#1b1a20";
    c.fillRect(30, 82, W - 60, 16);
    c.fillRect(34, 79, W - 68, 3);
    c.fillStyle = "#43404c";
    c.fillRect(34, 79, W - 68, 2);
    c.fillStyle = "#a36c3e";
    c.fillRect(76, 82, 8, 3);
    c.fillStyle = "#09080b";
    c.fillRect(44, 87, 8, 8);
    c.fillRect(W - 52, 87, 8, 8);
    c.fillRect(68, 89, 5, 5);
    c.fillRect(W - 73, 89, 5, 5);

    // 4 matte slotted corner screws
    for (const [sx, sy] of [[8, 8], [W - 14, 8], [8, H - 14], [W - 14, H - 14]]) {
      c.fillStyle = "#6e6a77"; c.fillRect(sx, sy, 6, 6);
      c.fillStyle = "#161519"; c.fillRect(sx + 2, sy + 1, 2, 4); c.fillRect(sx + 1, sy + 2, 4, 2);
      c.fillStyle = "#9e9aa6"; c.fillRect(sx, sy, 2, 2);
    }

    // Subtle amber/red PLAY LED on bottom left
    const ledOn = Math.floor(clock * 2.2) % 2 === 0;
    c.fillStyle = ledOn ? "#d94f3a" : "#4a221c";
    c.fillRect(14, 86, 4, 4);
    c.fillStyle = ledOn ? "#ffb4a2" : "#703229";
    c.fillRect(15, 87, 1, 1);
    // Subtle monochrome peak meter bars bottom right
    for (let b = 0; b < 3; b++) {
      const h = 2 + Math.floor(Math.abs(Math.sin(clock * 4.5 + b * 1.4 + beat * 1.8)) * 7);
      c.fillStyle = b === 2 ? "#d94f3a" : "#d8d0be";
      c.fillRect(W - 26 + b * 4, 94 - h, 3, h);
    }
  };

  paintCas();

  const sticker = S.el("div", "kv-m-cas-label", front);
  const meta = S.el("div", "kv-m-cas-meta", sticker);
  S.el("span", "", meta, T.sideA);
  S.el("span", "", meta, T.pixelTape);
  const txtBox = S.el("div", "kv-m-cas-txt-box", sticker);
  const txtEl = S.el("div", "kv-m-cas-txt", txtBox);

  const pop = S.el("div", "kv-m-cas-pop", rig);
  pop.style.transform = `translate3d(-50%, 0, ${px(S, 0.85)})`;

  S.canvas((ctx, dt, w, h) => {
    clock += dt;
    spinAngle += dt * (2.6 + beat * 2.0);
    beat = Math.max(0, beat - dt * 2.8);
    ctx.imageSmoothingEnabled = false;

    // Clean 16-bit pixel-dithered dark-studio backdrop (zero synthwave laser grid)
    const bandH = Math.max(12, Math.floor(h / 18));
    for (let row = 0; row * bandH < h; row++) {
      const shade = row < 12 ? 0.045 : 0.095;
      ctx.fillStyle = row % 2 === 0 ? `rgba(255,255,255,${shade * 0.35})` : `rgba(0,0,0,${shade})`;
      ctx.fillRect(0, row * bandH, w, bandH);
    }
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
        el.style.color = cur ? "var(--ton)" : "#19181c";
      });

      const col = S.tone(i);
      const pSz = fit(S, f, w.text, isTall ? 1.05 : 1.12, cw * 0.8);
      pop.textContent = say(f, w.text);
      pop.style.cssText = `transform:translate3d(-50%, 0, ${px(S, 0.85)});${type(f)}font-size:${px(S, pSz)};background:${col};color:var(--ton);box-shadow:6px 6px 0 #09080c`;
      if (!S.jump) {
        S.anim(pop, [
          { transform: `translate3d(-50%, ${px(S, 0.26)}, ${px(S, 0.45)}) scale(.86)` },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1.04)`, offset: 0.68 },
          { transform: `translate3d(-50%, 0, ${px(S, 0.85)}) scale(1)` },
        ], { duration: quick(w, 320), easing: BACK });
      }

      const ry = (localIdx % 2 ? 1 : -1) * (isTall ? 8 : 11) + Math.sin(w.line * 1.1) * 3;
      const rx = 9 + (w.line % 2) * 3;
      move(S, rig, `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg) rotateZ(${((localIdx % 2 ? 1 : -1) * 1.2).toFixed(1)}deg)`, quick(w, 500), OUT);
    },
  };
};

const vinylFly = (S) => {
  const isTall = tall(S);
  const colors = paletteHex(S);
  const discSize = isTall ? Math.min(S.vw * 0.9, 8.2) : Math.min(S.vh * 0.84, 8.6);
  const uid = Math.random().toString(36).slice(2, 8);
  const rings = [];

  const world = space(S, S.root, 14);
  const stage = S.el("div", "kv-m-vfly-stage", world);
  stage.style.cssText = `width:${px(S, discSize)};height:${px(S, discSize)};transform:translate(-50%,-50%) rotateX(10deg)`;

  const disc = S.el("div", "kv-m-vfly-disc", stage);
  S.el("div", "kv-m-vfly-deadwax", disc);

  // Crisp silver-etched curved label engraving along outer vinyl groove
  const svgWrap = S.el("div", "kv-m-vfly-svg", disc);
  const grooveLabel = `${[S.song?.artist, S.song?.title].filter(Boolean).join("  ·  ") || "VINYL"}  ·  ${T.vinylRpm}  ·  `;
  svgWrap.innerHTML = `<svg viewBox="0 0 200 200"><defs><path id="kv-vg-${uid}" d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"/></defs><text fill="rgba(225,220,210,0.44)" font-size="7.2" font-weight="600" letter-spacing="2.2"><textPath href="#kv-vg-${uid}">${escXml(grooveLabel.repeat(2))}</textPath></text></svg>`;

  const label = S.el("div", "kv-m-vfly-label", disc);
  label.style.background = S.song?.cover ? `center/cover url("${S.song.cover}")` : `linear-gradient(180deg, #ede5d4 0 54%, ${colors[0]} 54% 100%)`;
  if (!S.song?.cover) S.el("b", "kv-m-vfly-rpm", label, "33⅓");
  S.el("i", "kv-m-vfly-hole", label);

  const layer = S.el("div", "kv-m-vfly-layer", S.root);
  let curLine = -1, box = null, es = [];

  S.canvas((ctx, dt, w, h) => {
    const cx = w / 2, cy = h / 2;
    const rimR = (discSize * S.u) * 0.5;
    for (let k = rings.length - 1; k >= 0; k--) {
      const r = rings[k];
      r.life += dt;
      if (r.life >= r.max) { rings.splice(k, 1); continue; }
      const p = r.life / r.max;
      ctx.globalAlpha = (1 - p) * 0.42;
      ctx.strokeStyle = "#e6e0d4";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, rimR * (0.98 + p * 0.24), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });

  return {
    step(i) {
      const w = S.words[i], line = S.lines[w.line], f = S.face(w.line);
      const localIdx = i - w.first;
      rings.push({ life: 0, max: 0.72 });

      if (w.line !== curLine) {
        if (box) {
          const old = box;
          S.leave(old, [
            { opacity: 1, transform: "translate(-50%,-50%) rotate(0deg) scale(1)" },
            { opacity: 0, transform: "translate(-50%,-50%) rotate(-16deg) scale(.76)" },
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
        el.style.color = cur ? "var(--ton)" : "#f7f3eb";
        el.style.background = cur ? S.tone(w.line + j) : "transparent";
        el.style.textShadow = cur ? "none" : "0 3px 16px rgba(0,0,0,.95), 0 0 8px rgba(0,0,0,.9)";
        if (cur && !S.jump) {
          const dir = j % 2 === 0 ? -1 : 1;
          const dy = j % 3 === 0 ? -1.4 : 0.9;
          S.anim(el, [
            { transform: `translate3d(${dir * 4.2}em, ${dy}em, 0) rotate(${dir * 14}deg) scale(1.38)`, opacity: 0 },
            { transform: `translate3d(${-dir * 0.12}em, 0, 0) rotate(${-dir * 1.8}deg) scale(1.04)`, opacity: 1, offset: 0.72 },
            { transform: "translate3d(0,0,0) rotate(0deg) scale(1)", opacity: 1 },
          ], { duration: quick(w, 400), easing: BACK });
        } else if (past && el.style.transform !== "") {
          el.style.transform = "";
        }
      });
    },
  };
};

const emailInbox = (S) => {
  const isTall = tall(S);
  const maxRows = isTall ? 2 : 4;
  const winW = isTall ? Math.min(S.vw * 0.92, 8.6) : Math.min(S.vw * 0.9, 13.8);
  const winH = isTall ? Math.min(S.vh * 0.8, 12.6) : Math.min(S.vh * 0.82, 7.8);

  const win = S.el("div", `kv-m-mail ${isTall ? "tall" : "wide"}`, S.root);
  win.style.cssText = `width:${px(S, winW)};height:${px(S, winH)}`;

  // Real desktop mail toolbar (brushed cool grey, monochrome icons, crisp count badge)
  const bar = S.el("div", "kv-m-mail-bar", win);
  const titleWrap = S.el("div", "kv-m-mail-title", bar);
  const icon = S.el("span", "kv-m-mail-ico", titleWrap);
  icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m22 7-10 6L2 7"/></svg>`;
  S.el("b", "", titleWrap, T.inbox);
  const tools = S.el("div", "kv-m-mail-tools", bar);
  tools.innerHTML = [
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3" y="4" width="18" height="4"/><path d="M5 8v11h14V8"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><polygon points="12 2 15 9 22 9.5 17 14 18.5 21 12 17.5 5.5 21 7 14 2 9.5 9 9 12 2"/></svg>`,
  ].join("");
  const rightBar = S.el("div", "kv-m-mail-right", bar);
  const badge = S.el("span", "kv-m-mail-badge", rightBar, "1");

  const body = S.el("div", "kv-m-mail-body", win);
  const list = S.el("div", "kv-m-mail-list", body);
  const pane = S.el("div", "kv-m-mail-pane", body);
  const head = S.el("div", "kv-m-mail-head", pane);
  const fromEl = S.el("div", "kv-m-mail-from", head);
  const subjEl = S.el("div", "kv-m-mail-subj", head);
  const msgArea = S.el("div", "kv-m-mail-msg-area", pane);
  const msgEl = S.el("div", "kv-m-mail-msg", msgArea);

  const artist = S.song?.artist || "Live Mail";
  const songTitle = S.song?.title || "Lyrics";
  let curLine = -1, wordEs = [];

  const launchFlyer = (text, col) => {
    const fl = S.el("div", "kv-m-mail-flyer", S.root);
    fl.innerHTML = `<svg class="kv-m-mail-flap" viewBox="0 0 240 84" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,0 120,58 240,0" fill="#ebe4d4" stroke="#c5bda9" stroke-width="1.5"/></svg>`;
    const stamp = S.el("span", "kv-m-mail-stamp", fl);
    stamp.style.background = col;
    const info = S.el("div", "kv-m-mail-fltxt", fl);
    S.el("b", "", info, T.newMail);
    S.el("span", "", info, text);
    S.leave(fl, [
      { transform: "translate(68%, -120%) rotate(-18deg) scale(.64)", opacity: 0.96 },
      { transform: "translate(-22%, -12%) rotate(3deg) scale(1.02)", opacity: 1, offset: 0.68 },
      { transform: "translate(-34%, -16%) rotate(0deg) scale(.84)", opacity: 0 },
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
        fromEl.textContent = `${T.from}: ${artist}  ·  ${T.toYou}  ·  #${String(count).padStart(2, "0")}`;
        subjEl.textContent = `${T.subj}: ${songTitle}`;

        list.replaceChildren();
        const start = Math.max(0, w.line - maxRows + 1);
        for (let li = w.line; li >= start; li--) {
          const item = S.lines[li];
          const isNew = li === w.line;
          const rCol = S.tone(li);
          const row = S.el("div", `kv-m-mail-row ${isNew ? "now" : ""}`, list);
          if (isNew) row.style.borderLeftColor = rCol;
          const top = S.el("div", "kv-m-mail-rtop", row);
          const who = S.el("div", "kv-m-mail-who", top);
          if (isNew) {
            const env = S.el("span", "kv-m-mail-renv", who);
            env.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="4" width="20" height="16" rx="1"/><path d="m22 7-10 6L2 7"/></svg>`;
          }
          S.el("b", "", who, artist);
          S.el("small", "", top, fmtTime(item.t));
          const preview = (item.text || item.words?.map((x) => x.text).join(" ") || "").trim();
          S.el("div", "kv-m-mail-rsubj", row, preview);
          if (isNew && !S.jump) {
            S.anim(row, [
              { transform: "translateX(-1.2em) scale(.96)", opacity: 0.25 },
              { transform: "none", opacity: 1 },
            ], { duration: 340, easing: BACK });
          }
        }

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
          S.anim(badge, [{ transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 280, easing: BACK });
        }
      }

      wordEs.forEach((el, j) => {
        const cur = j === localIdx;
        const wc = S.tone(w.line + j);
        el.style.opacity = j <= localIdx ? "1" : "0.24";
        el.style.background = cur ? wc : "transparent";
        el.style.color = cur ? "var(--ton)" : "#15171e";
        if (cur && !S.jump) {
          S.anim(el, [
            { transform: "translateX(.65em) scale(.94)", opacity: 0.35 },
            { transform: "none", opacity: 1 },
          ], { duration: quick(w, 270), easing: BACK });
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
