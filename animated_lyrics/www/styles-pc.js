// A desktop from the early 2000s. Every line opens a program that shows it.
// Drawn from scratch with CSS, no original artwork. Lengths are in units, see styles.js.
import { icon as drawing } from "./icons.js";
import { OUT, px, rnd } from "./styles.js";
import { LANG } from "./texts.js";

const W = {
  en: {
    file: "File", edit: "Edit", format: "Format", view: "View", help: "Help", actions: "Actions", extras: "Tools", image: "Image", colors: "Colors", favorites: "Favorites", insert: "Insert", table: "Table",
    editor: "Notes", error: "Error", music: "Music", cancel: "Cancel", chat: "Conversation", says: "says:", writes: "is writing a message …", send: "Send", paint: "untitled - Paint", prompt: "Command prompt", folder: "C:\\Music>",
    home: "My homepage", net: "Internet", welcome: "Welcome to my homepage", guestbook: "Please sign my guestbook", visitor: "You are visitor no.", best: "best viewed in 800 x 600",
    player: "Music player", writer: "Document1 - Word processor", copy: "Copying earworm …", computer: "My computer", myMusic: "My music", bin: "Recycle bin", news: "New message",
    crash: "An earworm has been detected. The song goes on so that the good mood is not damaged.", stop: "TURN_IT_UP, SING_ALONG, DANCE",
  },
  de: {
    file: "Datei", edit: "Bearbeiten", format: "Format", view: "Ansicht", help: "Hilfe", actions: "Aktionen", extras: "Extras", image: "Bild", colors: "Farben", favorites: "Favoriten", insert: "Einfügen", table: "Tabelle",
    editor: "Editor", error: "Fehler", music: "Musik", cancel: "Abbrechen", chat: "Unterhaltung", says: "sagt:", writes: "schreibt gerade eine Nachricht …", send: "Senden", paint: "unbenannt - Malen", prompt: "Eingabeaufforderung", folder: "C:\\Musik>",
    home: "Meine Homepage", net: "Internet", welcome: "Willkommen auf meiner Homepage", guestbook: "Bitte ins Gästebuch eintragen", visitor: "Sie sind Besucher Nr.", best: "optimiert für 800 x 600",
    player: "Musikspieler", writer: "Dokument1 - Textverarbeitung", copy: "Kopiere Ohrwurm …", computer: "Arbeitsplatz", myMusic: "Meine Musik", bin: "Papierkorb", news: "Neue Nachricht",
    crash: "Es wurde ein Ohrwurm festgestellt. Der Song wird fortgesetzt, damit die gute Laune keinen Schaden nimmt.", stop: "LAUTER_DREHEN, MITSINGEN, TANZEN",
  },
}[LANG];

const PAINT = ["#e01010", "#1230e0", "#0a8a1c", "#d812c8", "#f07800", "#7a12a8", "#0090a8"];
// each with a stand-in for devices that do not have it
const UI = 'Tahoma, "DejaVu Sans Condensed", Verdana, sans-serif', MONO = '"Lucida Console", "Courier New", monospace', COMIC = '"Comic Sans MS", "Comic Neue", "KV Outfit", sans-serif', FAT = 'Impact, "Arial Black", "KV Outfit", sans-serif';
const small = (S) => S.vw < 11;
const wide = (S, t, f) => 1 / S.fs(t, 1e9, { ...f, max: 1 });
const css = (f) => `font-family:${f.family};font-weight:${f.wt};font-stretch:${f.stretch || "normal"};`;
/** The typeface chosen by the user, or the one that belongs to the program. */
const font = (S, family, wt = 400) => (S.base ? { family: S.base.family, wt: S.base.wt, stretch: S.base.stretch } : { family, wt });
/** Largest size at which a line wraps inside w x h, found by wrapping it. */
const fill = (S, line, f, w, h, max = 1.5) => {
  const ws = line.words.map((x) => wide(S, x.text, f) * 1.03), gap = Math.max(0.2, wide(S, "nn nn", f) - wide(S, "nnnn", f));
  for (let s = max; s > 0.2; s *= 0.96) {
    let rows = 1, x = 0;
    for (const v of ws) {
      if (x && x + (gap + v) * s > w) { rows++; x = 0; }
      x += (x ? gap * s : 0) + v * s;
    }
    if (rows * s * 1.3 <= h && Math.max(...ws) * s <= w) return s;
  }
  return 0.2;
};
/** Free space inside an element, in units. */
const room = (S, e) => {
  const c = getComputedStyle(e), n = (k) => parseFloat(c[k]) || 0;
  return [(e.clientWidth - n("paddingLeft") - n("paddingRight")) / S.u, (e.clientHeight - n("paddingTop") - n("paddingBottom")) / S.u];
};
/** Puts a text block into an element, as large as the whole line allows. */
const block = (S, parent, line, f, max) => {
  const e = S.el("div", "pc-in", parent);
  e.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, ...room(S, parent), max))}`;
  return e;
};
const icon = (S, parent, name, color, size = 1.1) => {
  const e = drawing(name);
  parent.append(e);
  e.style.cssText = `color:${color};font-size:${size}em;line-height:1`;
  return e;
};
/** Writes a word letter by letter while it is sung. */
const typing = (S, e, w) => {
  const ls = [...w.text], step = Math.min(55, (w.dur * 650) / ls.length);
  ls.forEach((c, j) => S.later(() => { e.textContent += c; }, j * step));
};
const typed = (S, box) => {
  const at = S.el("span", "pc-caret");
  box.append(at);
  return (k, w) => { const e = document.createElement("span"); if (k) at.before(" "); at.before(e); typing(S, e, w); return e; };
};
const menu = (S, body, names) => { const m = S.el("div", "pc-menu", body); for (const n of names) S.el("span", "", m, n); };
const pop = (S, e, ms = 200) => S.anim(e, [{ transform: "scale(.2)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1, offset: 0.7 }, { transform: "none", opacity: 1 }], ms);

/* Programs: w x h in units, build(S, body, line, box, id) returns say(k, word). */
const APPS = {
  editor: {
    name: (s) => `${s.title || "Lyrics"}.txt - ${W.editor}`, icon: ["note-text", "#6fb7ff"], w: 10, h: 5,
    build(S, body, line, box) {
      menu(S, body, [W.file, W.edit, W.format, W.view, "?"]);
      return typed(S, block(S, S.el("div", "pc-paper", body), line, font(S, MONO), 1.15));
    },
  },
  error: {
    name: (s) => s.artist || W.error, icon: ["alert", "#ffd800"], w: 8.4, h: 3.7,
    build(S, body, line, box) {
      const row = S.el("div", "pc-ask", body);
      icon(S, row, "close-circle", "#e02a1c", 4.4);
      const t = S.el("div", "pc-hold", row);
      const ok = S.el("div", "pc-btns", body);
      const b = S.el("b", "pc-btn", ok, "OK");
      S.el("b", "pc-btn", ok, W.cancel);
      const say = typed(S, block(S, t, line, font(S, UI), 0.95));
      return (k, w) => { say(k, w); if (k === line.words.length - 1) { b.classList.add("down"); box.point?.(b); } };
    },
  },
  chat: {
    name: (s) => `${s.artist || W.music} - ${W.chat}`, icon: ["account-multiple", "#4fc36a"], w: 9.4, h: 6,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.actions, W.extras, W.help]);
      const log = S.el("div", "pc-paper pc-chat", body), f = font(S, UI), who = S.song?.artist || W.music;
      for (const l of S.lines.slice(Math.max(0, id - 1), id)) { S.el("small", "", log, `${who} ${W.says}`); S.el("p", "", log, l.text); }
      S.el("small", "", log, `${who} ${W.says}`);
      const foot = S.el("div", "pc-send", body);
      S.el("span", "", foot, `${who} ${W.writes}`);
      S.el("b", "pc-btn", foot, W.send);
      const [w, h] = room(S, log), t = S.el("p", "new", log);
      t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, w - 0.7, h - 1, 1.05))};color:${PAINT[id % PAINT.length]}`;
      return typed(S, t);
    },
  },
  paint: {
    name: () => W.paint, icon: ["palette", "#ff9d3c"], w: 10.4, h: 6,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.image, W.colors, "?"]);
      const row = S.el("div", "pc-paint", body), tools = S.el("div", "pc-tools", row);
      ["selection", "eraser", "format-color-fill", "eyedropper", "magnify", "pencil", "brush", "spray", "format-text", "vector-line"].forEach((n, k) => { const b = S.el("span", k === 6 ? "on" : "", tools); icon(S, b, n, "#223", 0.95); });
      const page = S.el("div", "pc-paper pc-page", row), n = line.words.length;
            const bar = S.el("div", "pc-colors", body);
      ["#000", "#808080", "#800000", "#808000", "#008000", "#008080", "#000080", "#800080", "#fff", "#c0c0c0", "#f00", "#ff0", "#0f0", "#0ff", "#00f", "#f0f"].forEach((c) => { S.el("i", "", bar).style.background = c; });
      const [across, high] = room(S, page), size = Math.min(...[0, 1].map((k) => fill(S, line, S.face(id + k), across * 0.86, high * 0.9, 1.7)));
      return (k, w) => {
        const e = S.el("span", "", page, w.text), g = S.face(id + (k % 2));
        e.style.cssText = `${css(g)}font-size:${px(S, size * (0.9 + rnd(id + k) * 0.14))};color:${PAINT[(id + k) % PAINT.length]};rotate:${((rnd(id * 3 + k) - 0.5) * 12).toFixed(1)}deg`;
        S.anim(e, [{ clipPath: "inset(-20% 100% -20% -10%)" }, { clipPath: "inset(-20% -10% -20% -10%)" }], { duration: Math.min(420, w.dur * 700), easing: "linear" });
        box.point?.(e, k === n - 1 ? 0 : 1);
      };
    },
  },
  prompt: {
    name: () => W.prompt, icon: ["console", "#dcdcdc"], w: 10.4, h: 5,
    build(S, body, line, box, id) {
      const f = font(S, MONO), t = S.el("div", "pc-dos", body), prev = S.lines[id - 1];
      t.style.cssText = css(f);
      S.el("p", "", t, "Earworm XL [Version 5.1]");
      if (prev) S.el("p", "", t, W.folder + prev.text);
      const p = S.el("p", "new", t, W.folder), say = typed(S, p);
      const [wd, hg] = room(S, t);
      p.style.fontSize = px(S, fill(S, { words: [{ text: W.folder }, ...line.words] }, f, wd, hg - (prev ? 1.9 : 1.1), 1.05));
      return say;
    },
  },
  web: {
    name: (s) => `${s.title || W.home} - ${W.net}`, icon: ["web", "#58b3ff"], w: 10.8, h: 6.4,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.favorites, W.extras, "?"]);
      const nav = S.el("div", "pc-nav", body);
      for (const [n, c] of [["arrow-left-circle", "#2e9c35"], ["arrow-right-circle", "#8fc293"], ["close-box", "#d8402c"], ["refresh-circle", "#2e9c35"], ["home", "#e59a1c"]]) icon(S, nav, n, c, 1.6);
      S.el("span", "", nav, "http://www.my-homepage.example/lyrics.html");
      const page = S.el("div", "pc-paper pc-web", body);
      S.el("marquee", "", page, `+++ ${W.welcome} +++ ${S.song?.title || W.music} +++ ${W.guestbook} +++`);
      const hold = S.el("div", "pc-hold big", page);
      S.el("small", "", page, `${W.visitor} ${String(1337 + id * 7).padStart(6, "0")}  ·  ${W.best}`);
      const t = block(S, hold, line, font(S, COMIC, 700), 1.25);
      return (k, w) => { if (k) t.append(" "); const e = S.el("span", "", t, w.text); e.style.color = PAINT[(id + k) % PAINT.length]; pop(S, e, Math.min(260, w.dur * 700)); };
    },
  },
  player: {
    name: (s) => `${s.title || W.music} - ${W.player}`, icon: ["play-circle", "#ff9b2f"], w: 9.6, h: 6.2, cls: "pc-player",
    build(S, body, line, box, id) {
      const stage = S.el("div", "pc-vis", body), bars = S.el("div", "bars", stage);
      for (let k = 0; k < 26; k++) { const b = S.el("i", "", bars); b.style.cssText = `animation-duration:${(0.35 + rnd(k + id) * 0.55).toFixed(2)}s;animation-delay:-${rnd(k * 3).toFixed(2)}s;background:linear-gradient(${["#ff5fd2,#7a3cff", "#5dff8f,#0a9a6a", "#ffd23f,#ff5a1c"][id % 3]})`; }
      const hold = S.el("div", "pc-hold big", stage);
      const foot = S.el("div", "pc-keys", body), run = S.el("div", "run", foot), dot = S.el("i", "", run);
      for (const n of ["play-circle", "stop-circle", "skip-previous", "skip-next", "volume-high"]) icon(S, foot, n, "#e9f2ff", n === "play-circle" ? 2.1 : 1.4);
      const n = line.words.length, t = block(S, hold, line, font(S, UI, 700), 1.2);
      return (k, w) => { if (k) t.append(" "); const e = S.el("span", "", t, w.text); pop(S, e, 180); dot.style.left = `${((k + 1) / n) * 100}%`; };
    },
  },
  writer: {
    name: () => W.writer, icon: ["file-word-box", "#2b62c4"], w: 10.8, h: 6.2,
    build(S, body, line, box, id) {
      menu(S, body, [W.file, W.edit, W.view, W.insert, W.format, W.extras, W.table, "?"]);
      const tools = S.el("div", "pc-nav", body);
      for (const n of ["file-outline", "folder-open", "content-save", "printer", "content-cut", "content-copy", "content-paste", "format-bold", "format-italic", "format-underline", "format-align-center"]) icon(S, tools, n, "#2c4d86", 1.15);
      const sheet = S.el("div", "pc-sheet", body), hold = S.el("div", "pc-art", sheet), page = block(S, hold, { words: line.words.map((x) => ({ text: `${x.text}l` })) }, font(S, FAT), 1.6);
      const look = [["#ffe14a,#ff7a00", "#8a2b00"], ["#7ae0ff,#1440d8", "#0a1c66"], ["#ff8adf,#8a16d8", "#3f0a66"], ["#a8ff5e,#0f8f2a", "#064a16"]];
      return (k, w) => {
        const e = S.el("span", "", page, w.text), [grad, side] = look[(id + k) % look.length];
        e.style.cssText = `background-image:linear-gradient(${grad});filter:drop-shadow(.035em .035em 0 ${side}) drop-shadow(.035em .035em 0 ${side});transform:skewY(${k % 2 ? 5 : -5}deg)`;
        S.anim(e, [{ transform: "scale(2.2) skewY(20deg)", opacity: 0 }, { transform: `skewY(${k % 2 ? 5 : -5}deg)`, opacity: 1 }], { duration: Math.min(320, w.dur * 700), easing: OUT });
      };
    },
  },
  copy: {
    name: () => W.copy, icon: ["content-copy", "#f3c64b"], w: 8.8, h: 4.6,
    build(S, body, line, box) {
      const top = S.el("div", "pc-fly", body);
      icon(S, top, "folder-music", "#f3c64b", 3);
      icon(S, top, "file-music", "#5b8de8", 1.7).className += " page";
      icon(S, top, "head-cog", "#e88f5b", 3);
      const t = S.el("div", "pc-text", body);
      const bar = S.el("div", "pc-progress", body), run = S.el("i", "", bar), n = line.words.length, say = typed(S, block(S, t, line, font(S, UI), 0.95));
      return (k, w) => { say(k, w); run.style.width = `${((k + 1) / n) * 100}%`; };
    },
  },
};
const ORDER = ["editor", "chat", "paint", "error", "web", "prompt", "writer", "player", "copy"];

const oldPc = (S) => {
  const desk = S.el("div", "pc", S.root), ui = small(S) ? 0.4 : 0.36, foot = ui * 2.1;
  desk.style.fontSize = px(S, ui);
  S.el("div", "pc-hill far", desk); S.el("div", "pc-hill", desk);
  const icons = S.el("div", "pc-icons", desk);
  for (const [n, c, t] of [["laptop", "#dfe8f7", W.computer], ["folder-music", "#ffd766", W.myMusic], ["web", "#7cc4ff", W.net], ["delete", "#e8eef8", W.bin]]) { const e = S.el("div", "", icons); icon(S, e, n, c, 2.7); S.el("span", "", e, t); }
  const layer = S.el("div", "pc-layer", desk), bar = S.el("div", "pc-task", desk), start = S.el("b", "pc-start", bar);
  icon(S, start, "music-clef-treble", "#fff", 1.15); start.append("Start");
  const tabs = S.el("div", "pc-tabs", bar), tray = S.el("div", "pc-tray", bar);
  icon(S, tray, "volume-high", "#fff", 1.05);
  const clock = S.el("span", "", tray);
  const mouse = S.el("div", "pc-mouse", desk);
  mouse.innerHTML = '<svg viewBox="0 0 12 19"><path d="M.7.9v14.6l3.4-3.2 2.2 5.2 2.3-1-2.2-5h4.8z" fill="#fff" stroke="#000" stroke-width=".9"/></svg>';

  const song = S.song || {}, open = [], shift = S.app.dice || 0;
  let cur = -1, app, count = 0, top = 5;
  const go = (x, y, ms = 420) => { mouse.style.transition = S.jump ? "none" : `transform ${ms}ms cubic-bezier(.4,.1,.2,1)`; mouse.style.transform = `translate(${x}px,${y}px)`; };
  const point = (e, end) => {
    const a = e.getBoundingClientRect(), b = desk.getBoundingClientRect();
    go(a.left - b.left + a.width * (end ? 0.98 : 0.6), a.top - b.top + a.height * 0.6, 260);
  };
  const shut = (o) => {
    const at = open.indexOf(o);
    if (at >= 0) open.splice(at, 1);
    o.tab?.remove();
    S.anim(o.e, [{ transform: "none", opacity: 1 }, { transform: "translateY(12%) scale(.7)", opacity: 0 }], { duration: 170, easing: "ease-in" });
    S.later(() => o.e.remove(), 180);
  };
  const front = (o) => {
    for (const p of open) { p.e.classList.toggle("on", p === o); p.tab.classList.toggle("on", p === o); }
    o.e.style.zIndex = ++top;
  };
  /** Opens a window and returns its parts; at = place in units, or by chance. */
  const show = (kind, line, id, at) => {
    const a = APPS[kind], w = Math.min(a.w, S.vw * 0.94), h = small(S) ? a.h * 1.2 : Math.min(a.h, S.vh - foot - 0.5);
    const room = [S.vw - w, S.vh - foot - h], n = ++count;
    const x = at ? at[0] : room[0] * (0.12 + rnd(n * 3.7 + shift) * 0.76), y = at ? at[1] : room[1] * (0.08 + rnd(n * 5.3 + shift) * 0.84);
    const e = S.el("div", `pc-win ${a.cls || ""}`, layer), head = S.el("div", "pc-bar", e), title = a.name(song);
    e.style.cssText = `left:${px(S, x)};top:${px(S, y)};width:${px(S, w)};height:${px(S, h)}`;
    icon(S, head, ...a.icon); S.el("span", "", head, title);
    for (const c of ["min", "max", "close"]) S.el("i", c, head);
    const body = S.el("div", "pc-body", e), tab = S.el("div", "pc-tab", tabs);
    icon(S, tab, ...a.icon); S.el("span", "", tab, title);
    const o = { e, tab, x, y, w, h };
    open.push(o);
    front(o);
    while (open.length > (small(S) ? 4 : 5)) shut(open[0]);
    S.anim(e, [{ transform: `translate(${-x * S.u * 0.4}px,${(S.vh - y - h / 2) * S.u * 0.6}px) scale(.12)`, opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 190, easing: "ease-out" });
    o.say = a.build(S, body, line, { w, h, point }, id);
    if (!at) go((x + w * 0.55) * S.u, (y + ui) * S.u);
    return o;
  };
  /** Short lines: one message box per word, each a bit further down. */
  const cascade = (line, id) => {
    const n = line.words.length, w = Math.min(8.4, S.vw * 0.94), h = small(S) ? 3.7 * 1.2 : 3.7;
    const dx = Math.min(1.1, (S.vw - w - 0.3) / n), dy = Math.min(0.95, (S.vh - foot - h - 0.3) / n);
    const x0 = (S.vw - w - dx * (n - 1)) * (0.3 + rnd(id) * 0.4), y0 = (S.vh - foot - h - dy * (n - 1)) * 0.45;
    return { say: (k, x) => show("error", { words: [x] }, id, [x0 + dx * k, y0 + dy * k]).say(0, x) };
  };
  const balloon = (line, id) => {
    const e = S.el("div", "pc-balloon", layer), f = font(S, UI);
    e.style.zIndex = 9999;
    const head = S.el("b", "", e);
    icon(S, head, "information", "#2a62d8", 1.3); head.append(` ${song.artist || W.news}`);
    const t = S.el("div", "", e);
    t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, Math.min(9, S.vw * 0.86), 2.4, 1.25))}`;
    e.style.maxWidth = px(S, Math.min(10, S.vw * 0.94));
    S.anim(e, [{ transform: "scale(.1)", opacity: 0 }, { transform: "none", opacity: 1 }], 220);
    go((S.vw - 1.6) * S.u, (S.vh - foot * 0.6) * S.u);
    const words = line.words.map((w, k) => { if (k) t.append(" "); const s = S.el("span", "", t, w.text); s.style.opacity = 0; return s; });
    return { say: (k) => { words[k].style.opacity = 1; }, end: () => { S.anim(e, [{ opacity: 1 }, { opacity: 0 }], 160); S.later(() => e.remove(), 170); } };
  };
  const crash = (line, id) => {
    const e = S.el("div", "pc-blue", desk), f = font(S, MONO, 700);
    S.el("p", "", e, W.crash);
    const t = S.el("div", "", e), say = typed(S, t);
    t.style.cssText = `${css(f)}font-size:${px(S, fill(S, line, f, S.vw * 0.86, S.vh * 0.44, 1.8))}`;
    S.el("p", "", e, `*** STOP: 0x000000${(id * 13 + 16).toString(16).toUpperCase().padStart(2, "0")} (${W.stop})`);
    return { say, end: () => e.remove() };
  };
  return {
    step(i) {
      const w = S.words[i];
      clock.textContent = new Date().toLocaleTimeString(LANG, { hour: "2-digit", minute: "2-digit" });
      if (w.line !== cur) {
        cur = w.line;
        app?.end?.();
        const line = S.lines[cur], n = line.words.length, turn = cur + shift;
        if (turn % 13 === 12 && n > 2) app = crash(line, cur);
        else if (n <= 4 && turn % 3 === 0 && line.words.every((x) => x.dur > 0.16)) app = cascade(line, cur);
        else if (n <= 5 && turn % 4 === 1) app = balloon(line, cur);
        else app = show(ORDER[turn % ORDER.length], line, cur);
      }
      app.say(w.k, w);
    },
  };
};

export const PC = [{ id: "old-pc", name: { en: "Old PC", de: "Alter PC" }, make: oldPc }];
