import { kRand, kIsHeldWord } from "./kinetic-core.js";
// Kinetic UI – Shared-Window GUI archetypes (Google autocomplete, VS Code Explorer, ChatGPT window,
// Wikipedia TOC article, YouTube feed, Terminal, Receipt, Mail, Blog, Swiss Sheet)
// + 3 spatial 3D archetypes (Boarding Pass Tickets, Popups, Stamps).
// All lyric font sizes are scaled in px directly to match each container's native UI text scale.

/** @typedef {{songId:string,lineIdx:number,section:KSection,repeatCount:number,nextText:string|null,side:number,timecode:string}} KCtx */

const K_STYLE_ID = "kv-k-art-css";
const K_STYLE_VER = "17";
const K_HIRES = 1.4;

const K_GF_AUTHORS = [
  "nina_09",
  "lukas.m",
  "KalleB",
  "jule_ffm",
  "derTyp42",
  "mira.wav",
  "tobi_hh",
  "svenjaK",
];

const K_GF_CATS = ["Musik", "Songtexte", "Kultur", "Frage", "Top-Thema"];

const K_DM_USERS = [
  { name: "mira", color: "#ff4d6d" },
  { name: "kalle", color: "#38bdf8" },
  { name: "jule", color: "#a3e635" },
  { name: "tobi", color: "#f59e0b" },
  { name: "nina", color: "#c084fc" },
];

const K_ROUTES = [
  ["DRS", "BER"],
  ["HAM", "TYO"],
  ["FRA", "NYC"],
  ["LEJ", "LON"],
  ["MUC", "LAX"],
  ["BER", "PAR"],
  ["CGN", "ROM"],
  ["STR", "SEO"],
];

const K_VSC_TYPES = [
  { ext: ".js", tag: "JS", bg: "#f7df1e", fg: "#111" },
  { ext: ".ts", tag: "TS", bg: "#3178c6", fg: "#fff" },
  { ext: ".css", tag: "#", bg: "#38bdf8", fg: "#06212a" },
  { ext: ".json", tag: "{}", bg: "#f59e0b", fg: "#111" },
  { ext: ".txt", tag: "T", bg: "#cbd5e1", fg: "#0f172a" },
  { ext: ".woff2", tag: "F", bg: "#f8fafc", fg: "#0f172a" },
  { ext: ".md", tag: "M", bg: "#60a5fa", fg: "#061926" },
];

const K_CG_REPLIES = [
  "Meinst du das wörtlich oder im Kontext des Tracks?",
  "Verstanden — schick die nächste Zeile.",
  "Notiert. Soll ich das weiter ausführen?",
  "Klingt eindeutig — weiter geht's.",
  "Okay, abgespeichert im Kontext.",
];

const K_BLOG_TAGS = ["ESSAY", "LOGBOOK", "DISPATCH", "FIELD NOTE", "ARCHIVE"];

function kSvg(doc, d, size = 16, fill = "currentColor") {
  const NS = "http://www.w3.org/2000/svg";
  const sz = Math.round(size * K_HIRES);
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(sz));
  svg.setAttribute("height", String(sz));
  svg.setAttribute("fill", fill);
  svg.style.flexShrink = "0";
  const p = doc.createElementNS(NS, "path");
  p.setAttribute("d", d);
  svg.append(p);
  return svg;
}

function kBarcodeSvg(doc, w = 54, h = 14) {
  const NS = "http://www.w3.org/2000/svg";
  const rw = Math.round(w * K_HIRES);
  const rh = Math.round(h * K_HIRES);
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 48 12");
  svg.setAttribute("width", String(rw));
  svg.setAttribute("height", String(rh));
  svg.setAttribute("fill", "currentColor");
  const bars = [
    [0, 3], [5, 1], [8, 4], [14, 2], [18, 1], [21, 3], [26, 2], [30, 4], [36, 1], [39, 2], [43, 5],
  ];
  for (const [x, bw] of bars) {
    const r = doc.createElementNS(NS, "rect");
    r.setAttribute("x", String(x));
    r.setAttribute("y", "0");
    r.setAttribute("width", String(bw));
    r.setAttribute("height", "12");
    svg.append(r);
  }
  return svg;
}

/**
 * Computes a container-matched pixel font size:
 * stays at `targetPx` (at most slightly larger than the container's UI text),
 * and scales smoothly down toward `minPx` only when a line or long word would otherwise overflow `availPx`.
 */
function kFitPx(text, targetPx, minPx, availPx, isMono = false) {
  const str = String(text || "").trim();
  if (!str) return targetPx;
  const charW = isMono ? 0.64 : 0.56;
  const longestWord = str.split(/\s+/).reduce((m, w) => Math.max(m, w.length), 1);
  // Fit longest single word within 92% of container width, and entire segment comfortably within ~1.45 lines
  const byWord = (availPx * 0.92) / (longestWord * charW);
  const bySeg = (availPx * 1.45) / (Math.max(1, str.length) * charW);
  const px = Math.min(targetPx, byWord, bySeg);
  return Math.round(Math.max(minPx, px) * 10) / 10;
}

/** Injects scoped CSS for shared-window GUIs, spatial archetypes, comma breaks, parens & slap overlays. */
export function kEnsureStyles(doc) {
  if (!doc) return;
  let style = doc.getElementById(K_STYLE_ID);
  if (style && style.dataset.v === K_STYLE_VER) return;
  if (!style) {
    style = doc.createElement("style");
    style.id = K_STYLE_ID;
    doc.head.append(style);
  }
  style.dataset.v = K_STYLE_VER;
  const rawCss = `
.kv-k-secwin, .kv-k-secwin *, .kv-k-line, .kv-k-line *{box-sizing:border-box}
.kv-k-secwin{
  position:absolute;left:0;top:0;
  font-size:16px;
  transform-origin:0 0;
  transform-style:preserve-3d;
  backface-visibility:hidden;
  opacity:1;
  visibility:visible;
  pointer-events:none;
  transition:opacity var(--k-fade-in, 620ms) cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-secwin > div,
.kv-k-line,
.kv-k-box,
.kv-k-row,
.kv-k-seg,
.kv-k-paren-row,
.kv-k-paren-inline,
.kv-k-w,
.kv-k-g,
.kv-k-gg-card,
.kv-k-gg-list,
.kv-k-gf-list,
.kv-k-gf-body,
.kv-k-dm-list,
.kv-k-dm-col,
.kv-k-vs-body,
.kv-k-vs-panel,
.kv-k-vs-tree,
.kv-k-cg-feed,
.kv-k-cg-dock,
.kv-k-cg-input,
.kv-k-wk-grid,
.kv-k-wk-side,
.kv-k-wk-toc,
.kv-k-yt-feed,
.kv-k-tm-list,
.kv-k-rc-list,
.kv-k-ml-list,
.kv-k-bg-list,
.kv-k-sh-list,
.kv-k-ticket-main{
  transform-style:preserve-3d;
}
.kv-k-secwin.kv-k-sec-wait{
  opacity:0;
  visibility:hidden;
  contain:layout style paint;
  transition:none;
}
.kv-k-secwin.kv-k-sec-out{
  opacity:0;
  visibility:visible;
  transition:opacity var(--k-fade-out, 580ms) cubic-bezier(0.32, 0, 0.2, 1);
}
.kv-k-sec-wait .kv-k-gg-caret,.kv-k-sec-out .kv-k-gg-caret,
.kv-k-sec-wait .kv-k-tm-cur,.kv-k-sec-out .kv-k-tm-cur{
  animation:none;
}
.kv-k-line.kv-k-sp-wait{
  opacity:0;
  visibility:hidden;
  transition:none;
}
.kv-k-line.kv-k-sp-active{
  opacity:1;
  visibility:visible;
  transition:opacity var(--k-fade-in, 540ms) cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-line.kv-k-sp-out{
  opacity:0;
  visibility:visible;
  transition:opacity var(--k-fade-out, 500ms) cubic-bezier(0.32, 0, 0.2, 1);
}
.kv-k-line{color:var(--k-fg,#f4f4f4);font-size:16px}
.kv-k-box{overflow:visible}

/* Collision-free stacked segment layout */
.kv-k-row{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:flex-start;
  flex:1 1 auto;
  min-width:0;
  gap:0.2em;
  line-height:1.25;
  max-width:100%;
}
.kv-k-seg{
  position:static;
  display:flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.32em;
  row-gap:0.14em;
  max-width:100%;
}
.kv-k-paren-row{
  position:static;
  display:flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.26em;
  row-gap:0.1em;
  font-size:max(10px, 0.54em);
  line-height:1.26;
  opacity:0.78;
  color:var(--k-muted,currentColor);
}
.kv-k-paren-top{margin-bottom:0.08em}
.kv-k-paren-bottom{margin-top:0.12em}
.kv-k-paren-only{font-size:max(11px, 0.62em);opacity:0.9;color:var(--k-fg,currentColor)}
.kv-k-paren-inline{
  position:static;
  display:inline-flex;
  flex-wrap:wrap;
  align-items:baseline;
  column-gap:0.22em;
  font-size:max(10px, 0.54em);
  line-height:1.2;
  opacity:0.78;
  align-self:flex-end;
  padding-bottom:0.08em;
  color:var(--k-muted,currentColor);
}

/* Word wrappers */
.kv-k-w{
  position:relative;
  z-index:1;
  display:inline-block;
  flex:0 0 auto;
  transform:translate3d(0,var(--ky,0em),var(--kz,11px))!important;
  transition:transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-w.kv-k-hot{z-index:3;color:inherit;--kz:17px}
.kv-k-paren-row .kv-k-w,.kv-k-paren-inline .kv-k-w{--kz:5px}
.kv-k-g{
  display:inline-block;
  white-space:nowrap;
  text-shadow:var(--k-text-shadow, 0 4px 10px rgba(0,0,0,.44), 0 1px 2px rgba(0,0,0,.3));
  transition:text-shadow 200ms ease-out;
}
.kv-k-w.kv-k-hot .kv-k-g{
  text-shadow:var(--k-text-shadow-hot, 0 7px 16px rgba(0,0,0,.52), 0 2px 4px rgba(0,0,0,.34));
}
.kv-k-row.kv-k-fs-italic .kv-k-g{padding-right:0.09em}
.kv-k-sel{
  position:absolute;left:0;top:0;
  z-index:0;pointer-events:none;
  transform-origin:0 0;
  border-radius:3px;
  background:var(--k-sel-bg,var(--k-accent,#d4ff00));
  opacity:0;
  transform:translate3d(0,0,0) scale(0,1);
  transition:transform 220ms cubic-bezier(0.22, 1, 0.36, 1),opacity 180ms ease-out;
}

/* Held / elongated words: unmistakably bold + gentle scale so it stays inside the container */
.kv-k-w.kv-k-held{font-size:1.1em;--kz:19px}
.kv-k-w.kv-k-held .kv-k-g{
  font-weight:var(--k-held-wt,900)!important;
  color:var(--k-accent,#d4ff00);
  letter-spacing:0.015em;
  padding:0 0.03em;
}
.kv-k-w.kv-k-accent .kv-k-g{color:var(--k-accent,#d4ff00)}
.kv-k-w.kv-k-outline .kv-k-g{
  color:var(--k-fg,#ffffff);
  border:1.5px solid var(--k-fg,#ffffff);
  padding:0 0.14em 0.02em;
}
.kv-k-w.kv-k-pill{margin:0 0.04em}
.kv-k-w.kv-k-pill .kv-k-g{
  background:var(--k-accent,#d4ff00);
  color:var(--k-accent-fg,#111111);
  padding:0.02em 0.18em 0.05em;
}
.kv-k-w.kv-k-end-hl{--kz:16px}
.kv-k-w.kv-k-end-hl::before{
  content:"";
  position:absolute;
  inset:-0.04em -0.14em;
  z-index:-1;
  border-radius:4px;
  background:var(--k-accent,#d4ff00);
  opacity:0;
  transition:opacity 220ms ease-out;
  pointer-events:none;
}
.kv-k-w.kv-k-end-hl.on::before{opacity:1}
.kv-k-w.kv-k-end-hl .kv-k-g{
  color:var(--k-accent-fg,#111111)!important;
  font-weight:var(--k-held-wt,900)!important;
  text-shadow:none;
}
.kv-k-fs-condensed{font-stretch:condensed}

/* Single word after comma at end of sentence: slapped bold on top */
.kv-k-w.kv-k-slap{
  position:absolute!important;
  right:-0.15em;
  top:-0.48em;
  z-index:20;
  font-size:1.24em;
  line-height:0.98;
  padding:0.08em 0.24em 0.1em;
  background:var(--k-accent,#d4ff00);
  color:var(--k-accent-fg,#111111);
  border:2px solid var(--k-bg,#0e100f);
  box-shadow:4px 4px 0 rgba(0,0,0,.48);
  pointer-events:none;
  transform:translate3d(0,0,24px) rotate(var(--k-slap-rot,-4deg))!important;
}
.kv-k-w.kv-k-slap.kv-k-slap-long{font-size:1.08em}
.kv-k-w.kv-k-slap .kv-k-g{
  font-weight:900!important;
  color:var(--k-accent-fg,#111111)!important;
  text-transform:uppercase;
}

/* Shared-window line container override so lines flow inside the window */
.kv-k-secwin .kv-k-line{
  position:relative!important;
  left:auto!important;top:auto!important;
  transform:none!important;
  width:100%;
  backface-visibility:visible;
  contain:none;
  transition:opacity 280ms cubic-bezier(0.22, 1, 0.36, 1);
}
.kv-k-secwin .kv-k-line.kv-k-past{opacity:0.78}
.kv-k-secwin .kv-k-line.kv-k-active{opacity:1}

@keyframes kv-k-blink{0%,49%{opacity:1}50%,100%{opacity:0}}

.kv-k-win-gutefrage,
.kv-k-win-wiki,
.kv-k-win-receipt,
.kv-k-win-blog,
.kv-k-box.kv-k-ticket{
  --k-text-shadow:0 3px 8px rgba(15,23,42,.22), 0 1px 2px rgba(15,23,42,.16);
  --k-text-shadow-hot:0 6px 14px rgba(15,23,42,.28), 0 2px 4px rgba(15,23,42,.18);
}

/* ================================================================
   0) GUTEFRAGE.NET Q&A CARD (white card + blue header + answers)
   ================================================================ */
.kv-k-win-gutefrage{
  width:740px;
  background:#ffffff;color:#1b2430;
  border:1px solid #cfd8e3;
  border-radius:12px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit","Helvetica Neue",Arial,sans-serif;
  --k-bg:#ffffff;--k-fg:#1b2430;--k-muted:#5c6b7c;--k-border:#d7e0ea;--k-accent:#0066cc;--k-accent-fg:#ffffff;--k-sel-bg:#0066cc;
}
.kv-k-gf-top{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding:10px 18px;
  border-radius:11px 11px 0 0;
  background:#0066cc;color:#ffffff;
}
.kv-k-gf-brand{
  display:inline-flex;align-items:center;gap:8px;
  font-size:17px;font-weight:800;letter-spacing:-0.02em;
}
.kv-k-gf-mark{
  display:inline-flex;align-items:center;justify-content:center;
  width:24px;height:24px;border-radius:6px;
  background:#ffffff;color:#0066cc;font-weight:900;font-size:14px;
}
.kv-k-gf-ask{
  background:#0052a3;color:#ffffff;border:1px solid rgba(255,255,255,.32);
  padding:5px 12px;border-radius:999px;font-size:11px;font-weight:700;
}
.kv-k-gf-qbox{
  padding:14px 20px 12px;border-bottom:1px solid #e4eaf1;background:#f8fbff;
}
.kv-k-gf-qmeta{
  display:flex;align-items:center;gap:8px;margin-bottom:6px;
  font-size:11px;color:#5c6b7c;font-weight:600;
}
.kv-k-gf-chip{
  background:#e1eefc;color:#0052a3;padding:2px 8px;border-radius:999px;font-size:10px;font-weight:700;
}
.kv-k-gf-qtitle{
  font-size:20px;font-weight:800;color:#111924;line-height:1.2;letter-spacing:-0.015em;
}
.kv-k-gf-list{display:flex;flex-direction:column;padding:6px 0 10px}
.kv-k-box.kv-k-gutefrage-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:10px 18px;border-left:4px solid transparent;border-bottom:1px solid #edf2f7;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-gutefrage-item{
  background:#eef5ff;border-left-color:#0066cc;
}
.kv-k-gf-av{
  flex:0 0 auto;width:30px;height:30px;border-radius:50%;
  background:#0066cc;color:#fff;font:800 12px/30px "KV Archivo",sans-serif;text-align:center;
  margin-top:2px;
}
.kv-k-gf-body{flex:1 1 auto;min-width:0}
.kv-k-gf-meta{
  font-size:11px;color:#5c6b7c;font-weight:600;margin-bottom:3px;
  display:flex;align-items:center;gap:8px;
}
.kv-k-gf-vote{
  flex:0 0 auto;align-self:center;
  padding:4px 9px;border-radius:6px;
  background:#edf2f7;color:#0052a3;
  font:800 11px/1 "KV Archivo",sans-serif;
}
.kv-k-line.kv-k-active .kv-k-gf-vote{background:#0066cc;color:#fff}

/* ================================================================
   0B) DM / LIVE MESSENGER FEED (dark rapid-fire channel)
   ================================================================ */
.kv-k-win-dm{
  width:700px;
  background:#14151a;color:#f1f3f9;
  border:1px solid #2b2e3a;border-radius:14px;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:"KV Outfit",system-ui,sans-serif;
  --k-bg:#14151a;--k-fg:#f1f3f9;--k-muted:#8a90a2;--k-border:#2b2e3a;--k-accent:#a3e635;--k-accent-fg:#111408;--k-sel-bg:#a3e635;
}
.kv-k-dm-head{
  display:flex;align-items:center;justify-content:space-between;
  padding:10px 16px;background:#1a1c24;border-bottom:1px solid #2b2e3a;
  border-radius:13px 13px 0 0;
  font-size:13px;font-weight:700;
}
.kv-k-dm-ch{display:inline-flex;align-items:center;gap:8px}
.kv-k-dm-live{width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block}
.kv-k-dm-sub{font-size:11px;color:#8a90a2;font-weight:500}
.kv-k-dm-list{display:flex;flex-direction:column;padding:6px 0 10px}
.kv-k-box.kv-k-dm-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:8px 16px;border-left:3px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-dm-item{
  background:rgba(163,230,53,.09);border-left-color:var(--k-accent,#a3e635);
}
.kv-k-dm-av{
  flex:0 0 auto;width:30px;height:30px;border-radius:7px;
  display:inline-flex;align-items:center;justify-content:center;
  font:900 13px/1 "KV Archivo",sans-serif;color:#101214;margin-top:2px;
}
.kv-k-dm-col{flex:1 1 auto;min-width:0}
.kv-k-dm-meta{
  display:flex;align-items:baseline;gap:8px;margin-bottom:2px;
  font-size:11px;color:#8a90a2;
}
.kv-k-dm-meta b{color:#eef0f6;font-weight:700}
.kv-k-dm-react{
  display:inline-flex;align-items:center;gap:4px;
  margin-top:4px;padding:2px 7px;border-radius:999px;
  background:#232633;border:1px solid #35394b;
  font:700 10px/1.2 ui-monospace,monospace;color:#d6ff70;
}

/* ================================================================
   1) GOOGLE SEARCH WINDOW (single dropdown, lines = suggestions)
   ================================================================ */
.kv-k-win-google{
  width:720px;
  padding:22px 28px 26px;
  background:#202124;
  border:1px solid #35373b;
  border-radius:18px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit","Arial",sans-serif;
  --k-bg:#303134;--k-fg:#e8eaed;--k-muted:#9aa0a6;--k-border:#3c4043;--k-accent:#8ab4f8;--k-accent-fg:#171717;--k-sel-bg:#8ab4f8;
}
.kv-k-gg-logo{
  text-align:center;font-size:48px;font-weight:700;letter-spacing:-0.04em;
  color:#ffffff;margin-bottom:14px;line-height:1;
}
.kv-k-gg-card{
  background:#303134;
  border:1px solid #3c4043;
  border-radius:24px;
  box-shadow:0 3px 0 rgba(0,0,0,.28);
  padding:0 0 14px;
}
.kv-k-gg-bar{
  display:flex;align-items:center;gap:12px;
  padding:11px 16px 11px 18px;
  border-bottom:1px solid #4a4d52;
  margin:0 12px 4px;
}
.kv-k-gg-stats{
  padding:2px 22px 6px;font-size:10px;color:#8e949b;letter-spacing:.01em;
}
.kv-k-gg-query{
  flex:1 1 auto;font-size:17px;font-weight:500;color:#e8eaed;
  display:flex;align-items:center;min-height:24px;
}
.kv-k-gg-caret{
  display:inline-block;width:2px;height:1.1em;margin-left:2px;
  background:#e8eaed;animation:kv-k-blink 1s infinite;
}
.kv-k-gg-ki{
  flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;
  padding:6px 12px;border-radius:999px;
  background:#3c4043;border:1px solid #52565c;
  color:#e8eaed;font-size:12px;font-weight:600;
}
.kv-k-gg-list{display:flex;flex-direction:column;padding:4px 0 10px}
.kv-k-box.kv-k-google-item{
  display:flex;align-items:flex-start;gap:14px;
  padding:8px 20px;color:#e8eaed;
  border-radius:0;background:transparent;border-left:3px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-google-item{
  background:#3c4043;border-left-color:#8ab4f8;
}
.kv-k-gg-ico{margin-top:4px;color:#9aa0a6}
.kv-k-gg-btns{
  display:flex;justify-content:center;gap:12px;padding:6px 16px 6px;
}
.kv-k-gg-btn{
  background:#3c4043;color:#e8eaed;border-radius:4px;
  padding:8px 16px;font-size:12px;font-weight:500;
}
.kv-k-gg-foot{
  text-align:right;padding:4px 20px 0;font-size:10px;color:#9aa0a6;
}

/* ================================================================
   2) VS CODE EXPLORER WINDOW (lines = filenames in tree)
   ================================================================ */
.kv-k-win-vscode{
  width:650px;
  background:#011d24;
  border:1px solid #0f3a46;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:Consolas,ui-monospace,monospace;
  --k-bg:#011d24;--k-fg:#d2f1f5;--k-muted:#6c9da6;--k-border:#0f3a46;--k-accent:#38bdf8;--k-accent-fg:#011d24;--k-sel-bg:#38bdf8;
}
.kv-k-vs-menu{
  display:flex;align-items:center;gap:16px;
  padding:7px 14px;background:#042630;border-bottom:1px solid #0e3844;
  font:500 12px/1 "KV Outfit",sans-serif;color:#a7d3db;
}
.kv-k-vs-body{display:flex;align-items:stretch}
.kv-k-vs-act{
  width:46px;flex:0 0 auto;background:#03212a;border-right:1px solid #0d3642;
  display:flex;flex-direction:column;align-items:center;gap:18px;padding:14px 0;
  color:#5f8f99;
}
.kv-k-vs-act-on{
  color:#e2f8fb;width:100%;display:flex;justify-content:center;
  border-left:2px solid #e2f8fb;padding:4px 0;
}
.kv-k-vs-panel{flex:1 1 auto;min-width:0;padding-bottom:14px}
.kv-k-vs-head{
  display:flex;justify-content:space-between;align-items:center;
  padding:10px 16px;font:600 11px/1 "KV Outfit",sans-serif;
  letter-spacing:.08em;color:#8cb8c2;border-bottom:1px solid #0a303b;
}
.kv-k-vs-proj{
  display:flex;align-items:center;justify-content:space-between;
  padding:8px 14px;font:700 12px/1 "KV Outfit",sans-serif;
  color:#cdebf0;background:#02242d;
}
.kv-k-vs-static{
  display:flex;align-items:center;gap:8px;padding:5px 14px;
  font-size:13px;color:#80aeb8;
}
.kv-k-vs-folder{
  display:inline-block;width:14px;height:11px;background:#c58b3a;
  border-top:2px solid #e5b262;flex-shrink:0;
}
.kv-k-vs-tree{display:flex;flex-direction:column;padding:2px 0}
.kv-k-box.kv-k-vscode-item{
  display:flex;align-items:center;gap:10px;
  padding:6px 16px 6px var(--vs-pad,28px);
  position:relative;border-left:2px solid transparent;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-vscode-item{
  background:#093744;border-left-color:var(--k-accent,#38bdf8);
}
.kv-k-vs-badge{
  flex:0 0 auto;min-width:20px;height:18px;padding:0 3px;
  display:inline-flex;align-items:center;justify-content:center;
  font:800 10px/1 "KV Archivo",sans-serif;border-radius:2px;
}
.kv-k-vs-ext{
  margin-left:auto;padding-left:10px;
  font-size:11px;color:#5c8e99;flex:0 0 auto;
}

/* ================================================================
   3) CHATGPT WINDOW (lines type in bottom bar -> sent as blue pills)
   ================================================================ */
.kv-k-win-chatgpt{
  width:720px;
  background:#070709;
  border:1px solid #22242b;
  border-radius:16px;
  padding:14px 22px 20px;
  box-shadow:8px 10px 0 rgba(0,0,0,.46);
  font-family:"KV Outfit",system-ui,sans-serif;
  --k-bg:#070709;--k-fg:#f2f3f5;--k-muted:#8e929f;--k-border:#252830;--k-accent:#3b82f6;--k-accent-fg:#ffffff;--k-sel-bg:#3b82f6;
}
.kv-k-cg-warn{
  text-align:center;font-size:11px;color:#787c88;margin-bottom:14px;
}
.kv-k-cg-feed{
  display:flex;flex-direction:column;gap:12px;
  min-height:110px;padding:4px 0 18px;
}
.kv-k-cg-sent{
  display:flex!important;justify-content:flex-end;
}
.kv-k-cg-sent .kv-k-box.kv-k-cg-msg{
  background:#1f4788;color:#ffffff;
  padding:10px 18px;border-radius:20px;
  max-width:82%;width:auto;
}
.kv-k-cg-reply{
  display:flex;flex-direction:column;gap:8px;
  align-self:flex-start;max-width:82%;padding:2px 4px;
  color:#d4d6dc;font-size:13px;line-height:1.4;
}
.kv-k-cg-icons{
  display:flex;align-items:center;gap:12px;color:#787c88;
}
.kv-k-cg-dock{
  display:flex;align-items:center;gap:12px;
  background:#1c1d22;border:1px solid #2f323b;border-radius:28px;
  padding:10px 12px 10px 18px;
}
.kv-k-cg-plus{font-size:20px;font-weight:400;color:#b4b8c4;line-height:1}
.kv-k-cg-input{
  flex:1 1 auto;min-width:0;min-height:28px;
  display:flex;align-items:center;
}
.kv-k-cg-ph{font-size:15px;color:#7b7f8d}
.kv-k-cg-live .kv-k-box.kv-k-cg-msg{
  background:transparent;padding:2px 0;color:#ffffff;width:100%;
}
.kv-k-cg-chip{
  flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;
  padding:6px 11px;border-radius:999px;
  border:1px solid #343742;color:#cfd3de;font-size:12px;font-weight:500;
}
.kv-k-cg-send{
  flex:0 0 auto;width:34px;height:34px;border-radius:50%;
  background:#2563eb;color:#ffffff;
  display:flex;align-items:center;justify-content:center;
}

/* ================================================================
   4) WIKIPEDIA ARTICLE (lines = chapters in Inhaltsverzeichnis)
   ================================================================ */
.kv-k-win-wiki{
  width:780px;
  background:#ffffff;color:#202122;
  border:1px solid #c8ccd1;
  box-shadow:8px 10px 0 rgba(0,0,0,.36);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#ffffff;--k-fg:#202122;--k-muted:#54595d;--k-border:#c8ccd1;--k-accent:#3366cc;--k-accent-fg:#ffffff;--k-sel-bg:#3366cc;
}
.kv-k-wk-top{
  display:flex;align-items:center;gap:16px;
  padding:12px 22px;border-bottom:1px solid #eaecf0;
}
.kv-k-wk-brand{display:flex;align-items:center;gap:10px}
.kv-k-wk-wordmark{
  font-family:Georgia,"Times New Roman",serif;
  font-size:18px;letter-spacing:.08em;line-height:1.05;color:#000;
}
.kv-k-wk-wordmark small{
  display:block;font-size:9px;letter-spacing:.02em;color:#54595d;
}
.kv-k-wk-search{
  margin-left:auto;width:270px;padding:7px 10px;
  border:1px solid #a2a9b1;color:#72777d;font-size:12px;
  display:flex;align-items:center;gap:8px;
}
.kv-k-wk-grid{display:flex;align-items:flex-start;gap:24px;padding:18px 24px 24px}
.kv-k-wk-side{
  flex:0 0 47%;min-width:0;padding-right:16px;border-right:1px solid #eaecf0;
}
.kv-k-wk-toc-head{
  display:flex;align-items:center;gap:10px;margin-bottom:10px;
  font-size:13px;font-weight:700;color:#202122;
}
.kv-k-wk-toc-head span{
  font-weight:400;font-size:11px;color:#54595d;
  background:#f8f9fa;padding:2px 6px;border-radius:2px;
}
.kv-k-wk-start{font-size:13px;font-weight:700;margin-bottom:6px;color:#202122}
.kv-k-wk-toc{display:flex;flex-direction:column;gap:4px}
.kv-k-box.kv-k-wiki-item{
  display:flex;align-items:baseline;gap:8px;
  padding:4px 8px 4px var(--wk-pad,6px);
  border-left:2px solid transparent;
  color:#3366cc;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-wiki-item{
  color:#111111;border-left-color:#3366cc;background:#eaf3ff;
}
.kv-k-wk-num{
  flex:0 0 auto;font:600 11px/1 sans-serif;color:#72777d;
}
.kv-k-wk-art{flex:1 1 auto;min-width:0}
.kv-k-wk-title{
  font-family:Georgia,"Times New Roman",serif;
  font-size:28px;font-weight:400;line-height:1.15;color:#000;
  border-bottom:1px solid #a2a9b1;padding-bottom:6px;margin-bottom:6px;
}
.kv-k-wk-tabs{
  display:flex;gap:16px;font-size:12px;margin-bottom:14px;
  border-bottom:1px solid #eaecf0;
}
.kv-k-wk-tabs b{padding-bottom:6px;border-bottom:2px solid #000;color:#000}
.kv-k-wk-tabs span{color:#3366cc}
.kv-k-wk-redir{font-size:11px;font-style:italic;color:#54595d;margin-bottom:10px}
.kv-k-wk-sub{
  font-family:Georgia,serif;font-size:16px;color:#000;
  border-bottom:1px solid #eaecf0;padding-bottom:4px;margin:10px 0 8px;
}
.kv-k-wk-p{font-size:12px;line-height:1.55;color:#202122}
.kv-k-wk-link{color:#3366cc}

/* ================================================================
   5) YOUTUBE PAGE (one video header + live comment/chapter feed)
   ================================================================ */
.kv-k-win-youtube{
  width:720px;background:#0f0f0f;color:#f1f1f1;
  border:1px solid #2b2b2b;border-radius:14px;padding:16px 20px 18px;
  box-shadow:8px 10px 0 rgba(0,0,0,.44);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#0f0f0f;--k-fg:#f1f1f1;--k-muted:#aaaaaa;--k-border:#2b2b2b;--k-accent:#ff0033;--k-accent-fg:#ffffff;--k-sel-bg:#ff0033;
}
.kv-k-yt-player{
  display:flex;align-items:center;gap:14px;
  padding-bottom:12px;margin-bottom:10px;border-bottom:1px solid #272727;
}
.kv-k-yt-scr{
  position:relative;width:112px;height:64px;background:#1d1d1d;border-radius:6px;
  display:flex;align-items:center;justify-content:center;flex:0 0 auto;
}
.kv-k-yt-bar{position:absolute;left:0;right:0;bottom:0;height:3px;background:#3a3a3a}
.kv-k-yt-bar i{display:block;height:100%;background:#ff0033}
.kv-k-yt-headtitle{font-size:16px;font-weight:700;color:#fff}
.kv-k-yt-sub{font-size:11px;color:#aaa;margin-top:4px;display:flex;gap:10px;align-items:center}
.kv-k-yt-red{background:#ff0033;color:#fff;padding:2px 6px;font-size:9px;font-weight:800;border-radius:3px}
.kv-k-yt-feed{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-youtube-item{
  display:flex;align-items:flex-start;gap:12px;
  padding:8px 10px;border-radius:8px;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-youtube-item{background:#1f1f1f}
.kv-k-yt-ts{
  flex:0 0 auto;padding:4px 7px;border-radius:4px;
  background:#263850;color:#3ea6ff;font:700 11px/1 ui-monospace,monospace;
  margin-top:3px;
}

/* ================================================================
   6) TERMINAL WINDOW (single shell buffer, lines = $ commands)
   ================================================================ */
.kv-k-win-terminal{
  width:700px;background:var(--k-bg,#0d100e);color:var(--k-fg,#eef4ee);
  border:1.5px solid var(--k-border,#29342d);
  box-shadow:8px 8px 0 var(--k-accent,#d4ff00);
  padding:0 20px 18px;
  font-family:Consolas,ui-monospace,monospace;
}
.kv-k-tm-bar{
  display:flex;align-items:center;justify-content:space-between;
  margin:0 -20px 12px;padding:8px 16px;
  border-bottom:1px solid var(--k-border,#29342d);
  font-size:11px;color:var(--k-muted,#7f9185);
}
.kv-k-tm-dots{display:flex;gap:6px}
.kv-k-tm-dots i{width:9px;height:9px;border:1px solid currentColor;display:block}
.kv-k-tm-list{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-terminal-item{
  display:flex;align-items:baseline;gap:10px;padding:4px 0;
}
.kv-k-tm-ps{color:var(--k-accent,#d4ff00);font-weight:800;font-size:15px;flex:0 0 auto}
.kv-k-tm-cur{
  display:none;width:0.55em;height:1.05em;margin-left:4px;vertical-align:-0.15em;
  background:var(--k-accent,#d4ff00);animation:kv-k-blink 0.9s steps(1) infinite;
}
.kv-k-line.kv-k-active .kv-k-tm-cur{display:inline-block}

/* ================================================================
   7) RECEIPT (single continuous paper strip)
   ================================================================ */
.kv-k-win-receipt{
  width:520px;background:#f4efe4;color:#141414;
  border:1.5px solid #181818;padding:18px 22px;
  box-shadow:8px 10px 0 rgba(0,0,0,.35);
  font-family:Consolas,ui-monospace,monospace;
  --k-bg:#f4efe4;--k-fg:#141414;--k-muted:#676157;--k-border:#181818;--k-accent:#d92d1c;--k-accent-fg:#ffffff;--k-sel-bg:#d92d1c;
}
.kv-k-rc-head{
  text-align:center;padding-bottom:10px;margin-bottom:10px;
  border-bottom:1.5px dashed #181818;font-size:11px;letter-spacing:.12em;
}
.kv-k-rc-head b{display:block;font-size:15px;letter-spacing:.06em;margin-bottom:3px}
.kv-k-rc-list{display:flex;flex-direction:column;gap:6px}
.kv-k-box.kv-k-receipt-item{
  display:flex;align-items:baseline;gap:10px;padding:4px 4px;
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-receipt-item{background:rgba(217,45,28,.08)}
.kv-k-rc-qty{font-size:11px;color:#676157;flex:0 0 auto}
.kv-k-rc-foot{
  display:flex;align-items:center;justify-content:space-between;
  padding-top:10px;margin-top:12px;border-top:1.5px dashed #181818;
  font-size:11px;color:#141414;
}

/* ================================================================
   8) EMAIL INBOX WINDOW (lines = email rows)
   ================================================================ */
.kv-k-win-mail{
  width:740px;background:var(--k-bg,#121318);color:var(--k-fg,#f1f2f6);
  border:1.5px solid var(--k-border,#2d303c);padding:0 0 12px;
  box-shadow:8px 10px 0 rgba(0,0,0,.42);
  font-family:"KV Outfit",sans-serif;
}
.kv-k-ml-top{
  display:flex;align-items:center;justify-content:space-between;
  padding:11px 18px;border-bottom:1.5px solid var(--k-border,#2d303c);
  font:700 12px/1 "KV Archivo",sans-serif;letter-spacing:.08em;text-transform:uppercase;
}
.kv-k-ml-cnt{
  background:var(--k-accent,#3d78ff);color:var(--k-accent-fg,#fff);
  padding:3px 8px;font-size:10px;
}
.kv-k-ml-list{display:flex;flex-direction:column}
.kv-k-box.kv-k-mail-item{
  display:flex;align-items:center;gap:12px;
  padding:9px 18px;border-bottom:1px solid var(--k-border,#262832);
}
.kv-k-line.kv-k-active .kv-k-box.kv-k-mail-item{
  border-left:4px solid var(--k-accent,#3d78ff);background:rgba(255,255,255,.04);
}
.kv-k-ml-dot{
  width:7px;height:7px;background:var(--k-accent,#3d78ff);flex:0 0 auto;
}
.kv-k-line.kv-k-past .kv-k-ml-dot{opacity:0.25}
.kv-k-ml-from{
  width:92px;flex:0 0 auto;font:700 11px/1 ui-monospace,monospace;
  color:var(--k-muted,#8e93a4);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
}

/* ================================================================
   9) EDITORIAL BLOG ARTICLE (single article, lines = paragraphs)
   ================================================================ */
.kv-k-win-blog{
  width:680px;background:#f7f5ef;color:#141414;
  border:1.5px solid #181818;border-top:6px solid var(--k-accent,#e62e1b);
  padding:18px 26px 22px;box-shadow:8px 8px 0 rgba(0,0,0,.38);
  font-family:"KV Outfit",sans-serif;
  --k-bg:#f7f5ef;--k-fg:#141414;--k-muted:#636058;--k-border:#d2cdc2;
}
.kv-k-bg-meta{
  display:flex;align-items:center;justify-content:space-between;
  padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid #d2cdc2;
  font:700 10px/1 "KV Archivo",sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#636058;
}
.kv-k-bg-tag{background:var(--k-accent,#e62e1b);color:var(--k-accent-fg,#fff);padding:3px 8px}
.kv-k-bg-title{
  font-size:21px;font-weight:800;letter-spacing:-.02em;margin-bottom:12px;color:#111;
}
.kv-k-bg-list{display:flex;flex-direction:column;gap:8px}
.kv-k-box.kv-k-blog-item{padding:6px 0 6px 12px;border-left:3px solid transparent}
.kv-k-line.kv-k-active .kv-k-box.kv-k-blog-item{border-left-color:var(--k-accent,#e62e1b)}

/* ================================================================
   10) SWISS POSTER SHEET (single poster grid)
   ================================================================ */
.kv-k-win-sheet{
  width:720px;background:var(--k-bg,#0e100f);color:var(--k-fg,#f4f6f0);
  border:2px solid var(--k-fg,#f4f6f0);padding:18px 24px 22px;
}
.kv-k-sh-top{
  display:flex;justify-content:space-between;align-items:baseline;
  padding-bottom:10px;margin-bottom:14px;border-bottom:2px solid var(--k-accent,#d4ff00);
  font:900 12px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
.kv-k-sh-list{display:flex;flex-direction:column;gap:10px}
.kv-k-box.kv-k-sheet-item{display:flex;align-items:flex-start;gap:16px;padding:4px 0}
.kv-k-sh-num{
  flex:0 0 38px;font:900 18px/1 "KV Outfit",sans-serif;color:var(--k-accent,#d4ff00);
  border-right:1.5px solid var(--k-border,#333);padding-right:10px;
}

/* ================================================================
   SPATIAL 3D ARCHETYPES (self-contained pixel scale)
   ================================================================ */
.kv-k-box.kv-k-ticket{
  width:560px;font-size:16px;
  background:#f4efe4;color:#161616;border:1.5px solid #1a1a1a;
  display:flex;align-items:stretch;
  box-shadow:6px 6px 0 rgba(0,0,0,.35);
  --k-fg:#161616;--k-bg:#f4efe4;--k-muted:#666055;--k-border:#1a1a1a;
}
.kv-k-ticket-main{flex:1 1 auto;min-width:0;padding:12px 18px 16px}
.kv-k-ticket-head{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  margin:-12px -18px 12px;padding:7px 14px;
  background:var(--k-accent,#e62e1b);color:var(--k-accent-fg,#fff);
  font:900 11px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
.kv-k-ticket-stub{
  flex:0 0 auto;width:104px;padding:10px 12px;border-left:2px dashed #1a1a1a;
  display:flex;flex-direction:column;justify-content:space-between;gap:8px;
  background:#ebe4d5;font:700 10px/1.25 ui-monospace,monospace;color:#1a1a1a;
}
.kv-k-ticket-stub small{display:block;font-size:8px;letter-spacing:.12em;color:#666055}
.kv-k-ticket-stub b{font-size:13px;font-weight:900}

.kv-k-box.kv-k-popups{
  width:540px;font-size:16px;
  background:var(--k-bg,#15161b);color:var(--k-fg,#f3f4f8);
  border:1.5px solid var(--k-border,#323542);
  padding:0 18px 14px;
  box-shadow:7px 8px 0 rgba(0,0,0,.42);
}
.kv-k-pop-foot{
  display:flex;justify-content:flex-end;gap:8px;margin-top:12px;padding-top:10px;
  border-top:1px solid var(--k-border,#2c2f3b);
}
.kv-k-pop-btn{
  padding:5px 14px;border-radius:5px;font:700 11px/1 "KV Outfit",sans-serif;
  border:1px solid var(--k-border,#3c4050);color:var(--k-muted,#9aa0b2);
}
.kv-k-pop-ok{
  background:var(--k-accent,#d4ff00);color:var(--k-accent-fg,#111);border-color:transparent;
}
.kv-k-box.kv-k-popups .kv-k-bar{
  display:flex;align-items:center;gap:7px;
  margin:0 -18px 12px;padding:8px 14px;
  border-bottom:1px solid var(--k-border,#323542);
  font:600 11px/1 "KV Outfit",sans-serif;color:var(--k-muted,#8e93a4);
}
.kv-k-box.kv-k-popups .kv-k-dot{
  width:9px;height:9px;border-radius:50%;background:var(--k-border,#44485a);display:inline-block;
}
.kv-k-box.kv-k-popups .kv-k-badge{
  margin-left:auto;background:var(--k-accent,#d4ff00);color:var(--k-accent-fg,#111);
  padding:2px 7px;font-size:10px;font-weight:800;
}

.kv-k-box.kv-k-stamp{
  width:540px;font-size:16px;
  background:var(--k-bg,#131316);color:var(--k-fg,#f0f0f3);
  border:2px solid var(--k-fg,#f0f0f3);padding:0 18px 16px;
}
.kv-k-stamp-bar{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  margin:0 -18px 12px;padding:6px 14px;
  background:var(--k-accent,#ff4d00);color:var(--k-accent-fg,#111);
  font:900 11px/1 "KV Archivo",sans-serif;letter-spacing:.14em;text-transform:uppercase;
}
`;
  style.textContent =
    rawCss.replace(/(-?\d+(?:\.\d+)?)px\b/g, (_, n) => `${Math.round(Number(n) * K_HIRES * 10) / 10}px`) +
    "\n.kv-k-sel{width:100px;height:100px}\n";
}

/** Split word text into individual animatable letter spans (grapheme/surrogate safe). */
function kBuildChars(S, container, text, visible = false) {
  const chars = [];
  for (const ch of [...String(text || "")]) {
    const span = S.el("span", "kv-k-ch", container, ch === " " ? "\u00a0" : ch);
    span.style.display = "inline-block";
    span.style.opacity = visible ? "1" : "0";
    span.style.transformOrigin = "50% 60%";
    span.style.backfaceVisibility = "hidden";
    chars.push(span);
  }
  return chars;
}

export function kApplyPalette(el, pal) {
  if (!pal) return;
  el.style.setProperty("--k-bg", pal.bg);
  el.style.setProperty("--k-fg", pal.fg);
  el.style.setProperty("--k-accent", pal.accent);
  el.style.setProperty("--k-accent-fg", pal.accentFg);
  el.style.setProperty("--k-muted", pal.muted);
  el.style.setProperty("--k-border", pal.border);
  el.style.setProperty("--k-sel-bg", pal.selBg);
  el.style.setProperty("--k-sel-fg", pal.selFg);
}

/**
 * Parses a line's word list into:
 * - topParens: leading (...) words (half-size above)
 * - segments: comma-split main rows (with inline (...) chunks at half-size)
 * - slapIndex: single word after the last comma at sentence end (slapped bold on top)
 * - bottomParens: trailing (...) words (half-size underneath)
 */
function kParseLineLayout(words) {
  const n = words.length;
  const isParen = new Array(n).fill(false);
  let depth = 0;
  for (let k = 0; k < n; k++) {
    const t = String(words[k].text || "");
    const opens = (t.match(/\(/g) || []).length;
    const closes = (t.match(/\)/g) || []).length;
    if (depth > 0 || t.trim().startsWith("(")) isParen[k] = true;
    depth = Math.max(0, depth + opens - closes);
  }

  let firstMain = -1;
  let lastMain = -1;
  for (let k = 0; k < n; k++) {
    if (!isParen[k]) {
      if (firstMain < 0) firstMain = k;
      lastMain = k;
    }
  }

  if (firstMain < 0) {
    return {
      topParens: [],
      segments: [],
      slapIndex: -1,
      bottomParens: Array.from({ length: n }, (_, k) => k),
      onlyParens: true,
    };
  }

  const topParens = [];
  for (let k = 0; k < firstMain; k++) topParens.push(k);
  const bottomParens = [];
  for (let k = lastMain + 1; k < n; k++) bottomParens.push(k);

  const segments = [[]];
  for (let k = firstMain; k <= lastMain; k++) {
    const paren = isParen[k];
    segments[segments.length - 1].push({ k, paren });
    const txt = String(words[k].text || "").trim();
    if (!paren && /,$/.test(txt) && k < lastMain) segments.push([]);
  }
  const cleanSegs = segments.filter((seg) => seg.length > 0);

  let slapIndex = -1;
  if (cleanSegs.length >= 2) {
    const lastSeg = cleanSegs[cleanSegs.length - 1];
    const mainInLast = lastSeg.filter((item) => !item.paren);
    if (mainInLast.length === 1 && lastSeg.length === 1) {
      slapIndex = mainInLast[0].k;
      cleanSegs.pop();
    }
  }

  return { topParens, segments: cleanSegs, slapIndex, bottomParens, onlyParens: false };
}

/** Shared line builder with explicit container-matched pixel font sizing. */
function kLineBase(
  S,
  line,
  ctx,
  type,
  { px, minPx, availPx, wt, family, forceFont, preserveColors, chrome, inWindow, isMono },
) {
  const empty = !String(line.text || "").trim() || !line.words?.length;
  const sec = ctx.section;
  const pal = sec?.palette;
  const fs = sec?.fontStyle;

  const el = S.el("div", "kv-k-line");
  el.style.transformOrigin = "0 0";
  if (!inWindow) kApplyPalette(el, pal);

  const box = S.el("div", `kv-k-box kv-k-${type}`, el);
  if (empty) box.style.display = "none";

  const pre = chrome?.pre?.(box);
  const rowParent = chrome?.wrapRow?.(box) || box;
  const row = S.el("div", "kv-k-row", rowParent);

  const layout = empty
    ? { topParens: [], segments: [], slapIndex: -1, bottomParens: [], onlyParens: false }
    : kParseLineLayout(line.words);

  let measureText = line.text;
  if (layout.segments.length > 1) {
    measureText = layout.segments
      .map((seg) => seg.map((it) => line.words[it.k].text).join(" "))
      .reduce((a, b) => (b.length > a.length ? b : a), "");
  }

  const activeWeight = forceFont ? wt : (fs?.weight || wt);
  const activeFamily = forceFont ? family : (fs?.family || family);
  const monoFlag = isMono || (!forceFont && fs?.id === "mono");
  const fontPx = kFitPx(
    measureText || line.text,
    (px || 18) * K_HIRES,
    (minPx || 13) * K_HIRES,
    (availPx || 520) * K_HIRES,
    monoFlag,
  );

  row.style.fontSize = `${fontPx}px`;
  row.style.fontWeight = String(activeWeight);
  row.style.fontFamily = activeFamily;
  el.style.setProperty("--k-held-wt", String(fs?.heldWeight || 900));

  if (!forceFont && fs) {
    if (fs.transform !== "none") row.style.textTransform = fs.transform;
    if (fs.tracking) row.style.letterSpacing = fs.tracking;
    if (fs.style !== "normal") {
      row.style.fontStyle = fs.style;
      row.classList.add("kv-k-fs-italic");
    }
    if (fs.id === "condensed") row.classList.add("kv-k-fs-condensed");
  }

  const sel = S.el("div", "kv-k-sel", row);

  const words = new Array(line.words.length);

  const makeWordEl = (parent, k, opts = {}) => {
    const w = line.words[k];
    const we = S.el("span", "kv-k-w", parent);
    we.style.overflow = "visible";

    const isParen = !!opts.paren;
    const isSlap = !!opts.slap;
    const isHeld = !isParen && !isSlap && kIsHeldWord(w, line, k);
    const ky = isParen || isSlap || inWindow ? 0 : (kRand(ctx.songId, "ky", w.i) - 0.5) * 0.05;

    we.style.setProperty("--ky", `${ky.toFixed(3)}em`);
    we.style.setProperty("--ks", "1");
    we.held = isHeld;
    we.heldDur = Number(w.dur) || 0.72;
    we.paren = isParen;
    we.slap = isSlap;

    if (isSlap) {
      const rot = (kRand(ctx.songId, "slaprot", w.i) < 0.5 ? -1 : 1) * (3 + kRand(ctx.songId, "slapmag", w.i) * 4);
      we.slapRot = Math.round(rot * 10) / 10;
      we.style.setProperty("--k-slap-rot", `${we.slapRot}deg`);
      we.classList.add("kv-k-slap");
      if (w.text.length > 10) we.classList.add("kv-k-slap-long");
      we.style.opacity = "0";
      we.style.visibility = "hidden";
    } else if (isHeld) {
      we.classList.add("kv-k-held");
    } else if (!isParen && !preserveColors) {
      const rStyle = kRand(ctx.songId, "wsty", w.i);
      const outlineCut = fs?.outlineChance || 0.12;
      if (rStyle < 0.07) we.classList.add("kv-k-pill");
      else if (rStyle < 0.07 + outlineCut) we.classList.add("kv-k-outline");
      else if (rStyle < 0.2 + outlineCut) we.classList.add("kv-k-accent");
    }

    if (isSlap) {
      we.g = S.el("span", "kv-k-g", we, w.text);
      we.g.style.opacity = "1";
      we.g.style.transformOrigin = "50% 60%";
      we.chars = null;
    } else {
      we.g = S.el("span", "kv-k-g", we);
      we.g.style.opacity = "1";
      we.g.style.transformOrigin = "50% 60%";
      we.chars = kBuildChars(S, we.g, w.text, false);
    }
    words[k] = we;
    return we;
  };

  if (layout.topParens.length) {
    const pRow = S.el("div", "kv-k-paren-row kv-k-paren-top", row);
    for (const k of layout.topParens) makeWordEl(pRow, k, { paren: true });
  }

  layout.segments.forEach((seg, sIdx) => {
    const segEl = S.el("div", "kv-k-seg", row);
    if (sIdx === 0) chrome?.segStart?.(segEl);
    let inlineWrap = null;
    for (const item of seg) {
      if (item.paren) {
        if (!inlineWrap) inlineWrap = S.el("span", "kv-k-paren-inline", segEl);
        makeWordEl(inlineWrap, item.k, { paren: true });
      } else {
        inlineWrap = null;
        makeWordEl(segEl, item.k, { paren: false });
      }
    }
    if (sIdx === layout.segments.length - 1) chrome?.segEnd?.(segEl);
  });

  if (layout.bottomParens.length) {
    const cls = layout.onlyParens ? "kv-k-paren-row kv-k-paren-only" : "kv-k-paren-row kv-k-paren-bottom";
    const pRow = S.el("div", cls, row);
    for (const k of layout.bottomParens) makeWordEl(pRow, k, { paren: true });
  }

  if (layout.slapIndex >= 0) {
    makeWordEl(row, layout.slapIndex, { slap: true });
  }

  chrome?.post?.(box, row, rowParent);
  return { el, box, textRow: row, sel, rowSel: null, words, pre, empty, fontPx };
}

/** Standard visibility sync for list-based shared windows (keeps up to maxPast lines visible). */
function kSyncListWindow(secFrame, activeL, nodes, maxPast = 6) {
  const sec = secFrame.sec;
  const visiblePast = [];
  for (let x = sec.from; x < activeL; x++) {
    const r = nodes.get(x);
    if (r && !r.empty) visiblePast.push(r);
  }
  const limit = Math.max(maxPast, 8);
  const keepFrom = Math.max(0, visiblePast.length - limit);
  const keepSet = new Set(visiblePast.slice(keepFrom).map((r) => r.L));

  for (let x = sec.from; x <= sec.to; x++) {
    const rec = nodes.get(x);
    if (!rec) continue;
    const isPast = x < activeL;
    const isActive = x === activeL;
    const isNext = x > activeL;
    const show = !rec.empty && (isActive || (isPast && keepSet.has(x)));
    const nextVis = show ? (isActive ? 2 : 1) : 0;
    if (rec._vis === nextVis) continue;
    rec._vis = nextVis;
    rec.el.classList.toggle("kv-k-past", isPast);
    rec.el.classList.toggle("kv-k-active", isActive);
    rec.el.classList.toggle("kv-k-next", isNext);
    rec.el.style.display = show ? "" : "none";
    rec.el.style.visibility = show ? "visible" : "hidden";
    rec.el.style.opacity = show ? "" : "0";
  }
}

/* ========================================================================
   0) GUTEFRAGE.NET Q&A CARD (white card + blue header + live answer rows)
   ======================================================================== */
const gutefrage = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec, lines) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-gutefrage", el);

    const top = S.el("div", "kv-k-gf-top", win);
    const brand = S.el("div", "kv-k-gf-brand", top);
    S.el("span", "kv-k-gf-mark", brand, "?");
    S.el("span", "kv-k-t", brand, "gutefrage");
    S.el("span", "kv-k-gf-ask", top, "Frage stellen");

    const qbox = S.el("div", "kv-k-gf-qbox", win);
    const qmeta = S.el("div", "kv-k-gf-qmeta", qbox);
    const cat = K_GF_CATS[Math.floor(kRand(String(S.song?.id || "x"), "gfcat", sec.index) * K_GF_CATS.length)];
    S.el("span", "kv-k-gf-chip", qmeta, cat);
    S.el("span", "kv-k-t", qmeta, `${S.song?.artist || "Community"} · vor ${sec.index + 2} Min.`);
    const qTitle = S.el("div", "kv-k-gf-qtitle", qbox, lines[sec.from]?.text || S.song?.title || "Was meint dieser Track?");

    const list = S.el("div", "kv-k-gf-list", win);
    return { el, win, list, qTitle };
  },
  build(S, line, ctx) {
    const author = K_GF_AUTHORS[Math.floor(kRand(ctx.songId, "gfauth", ctx.lineIdx) * K_GF_AUTHORS.length)];
    const votes = ctx.repeatCount > 1 ? 120 + ctx.repeatCount * 43 : 4 + Math.floor(kRand(ctx.songId, "gfvote", ctx.lineIdx) * 84);
    const mins = 1 + (ctx.lineIdx % 19);
    return kLineBase(S, line, ctx, "gutefrage-item", {
      px: 22,
      minPx: 15.5,
      availPx: 590,
      wt: 600,
      family: '"KV Outfit", "Helvetica Neue", Arial, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          S.el("span", "kv-k-gf-av", box, author[0].toUpperCase());
        },
        wrapRow: (box) => {
          const body = S.el("div", "kv-k-gf-body", box);
          const meta = S.el("div", "kv-k-gf-meta", body);
          S.el("b", "kv-k-t", meta, author);
          S.el("span", "kv-k-t", meta, `· vor ${mins} Min.`);
          return body;
        },
        post: (box) => {
          S.el("span", "kv-k-gf-vote", box, `▲ ${votes}`);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.qTitle && lines[secFrame.sec.from]) {
      secFrame.qTitle.textContent = String(lines[secFrame.sec.from].text || S.song?.title || "Frage");
    }
  },
};

/* ========================================================================
   0B) DM / LIVE MESSENGER FEED (dark rapid-fire channel)
   ======================================================================== */
const dm = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-dm", el);
    const head = S.el("div", "kv-k-dm-head", win);
    const ch = S.el("div", "kv-k-dm-ch", head);
    S.el("i", "kv-k-dm-live", ch);
    S.el("span", "kv-k-t", ch, "# lyrics-live");
    S.el("span", "kv-k-dm-sub", head, `${S.song?.title || "Track"} · sec-${sec.index + 1}`);
    const list = S.el("div", "kv-k-dm-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const user = K_DM_USERS[Math.floor(kRand(ctx.songId, "dmusr", ctx.lineIdx) * K_DM_USERS.length)];
    const hasReact = ctx.repeatCount > 1 || kRand(ctx.songId, "dmre", ctx.lineIdx) < 0.28;
    const reactCnt = ctx.repeatCount > 1 ? ctx.repeatCount * 7 : 2 + Math.floor(kRand(ctx.songId, "dmrc", ctx.lineIdx) * 14);
    return kLineBase(S, line, ctx, "dm-item", {
      px: 21,
      minPx: 15.5,
      availPx: 560,
      wt: 600,
      family: '"KV Outfit", system-ui, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          const av = S.el("span", "kv-k-dm-av", box, user.name[0].toUpperCase());
          av.style.background = user.color;
        },
        wrapRow: (box) => {
          const col = S.el("div", "kv-k-dm-col", box);
          const meta = S.el("div", "kv-k-dm-meta", col);
          S.el("b", "kv-k-t", meta, user.name);
          S.el("span", "kv-k-t", meta, ctx.timecode);
          return col;
        },
        post: (_box, _row, rowParent) => {
          if (hasReact) {
            S.el("span", "kv-k-dm-react", rowParent, ctx.repeatCount > 1 ? `↻ ×${ctx.repeatCount}` : `🔥 ${reactCnt}`);
          }
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   1) GOOGLE SEARCH WINDOW (query: 17px -> suggestion lyrics: 22px)
   ======================================================================== */
const google = {
  mode: "window",
  maxPast: 6,
  xBias: 0.12,
  buildWindow(S, sec, lines) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-google", el);
    S.el("div", "kv-k-gg-logo", win, "Google");
    const card = S.el("div", "kv-k-gg-card", win);

    const bar = S.el("div", "kv-k-gg-bar", card);
    bar.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 18, "#9aa0a6"));
    const qWrap = S.el("div", "kv-k-gg-query", bar);
    const queryEl = S.el("span", "kv-k-t", qWrap, (lines[sec.from]?.text || S.song?.title || "").split(/\s+/).slice(0, 2).join(" "));
    S.el("span", "kv-k-gg-caret", qWrap);
    const ki = S.el("div", "kv-k-gg-ki", bar);
    ki.append(kSvg(S.doc, "M12 2l1.8 4.8L19 8.5l-4.8 1.8L12 15l-1.8-4.7L5 8.5l5.2-1.7z", 13, "#e8eaed"));
    S.el("span", "kv-k-t", ki, "KI-Modus");

    S.el("div", "kv-k-gg-stats", card, "Ungefähr 142.000 Ergebnisse (0,04 Sekunden)");
    const list = S.el("div", "kv-k-gg-list", card);
    const btns = S.el("div", "kv-k-gg-btns", card);
    S.el("span", "kv-k-gg-btn", btns, "Google Suche");
    S.el("span", "kv-k-gg-btn", btns, "Auf gut Glück!");
    S.el("div", "kv-k-gg-foot", card, "Unangemessene Vervollständigungen melden");

    return { el, win, list, queryEl };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "google-item", {
      px: 22,
      minPx: 15.5,
      availPx: 590,
      wt: 600,
      family: '"KV Outfit", Arial, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          const ic = S.el("span", "kv-k-gg-ico", box);
          ic.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 15, "#9aa0a6"));
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    const activeLine = lines[activeL];
    if (activeLine && secFrame.queryEl) {
      const lead = String(activeLine.text || "").split(/\s+/).slice(0, 2).join(" ");
      secFrame.queryEl.textContent = lead || "suche";
    }
  },
};

/* ========================================================================
   2) VS CODE EXPLORER WINDOW (folders: 13px -> filenames: 16px)
   ======================================================================== */
const vscode = {
  mode: "window",
  maxPast: 7,
  xBias: 0.1,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-vscode", el);

    const menu = S.el("div", "kv-k-vs-menu", win);
    menu.append(kSvg(S.doc, "M12 3L4 21h3.4l1.9-4.5h5.4L16.6 21H20L12 3zm-1.4 10.4L12 9.2l1.4 4.2h-2.8z", 15, "#38bdf8"));
    for (const m of ["File", "Edit", "Selection", "View", "Go", "Run", "Terminal"]) {
      S.el("span", "kv-k-t", menu, m);
    }

    const body = S.el("div", "kv-k-vs-body", win);
    const act = S.el("div", "kv-k-vs-act", body);
    const activeIco = S.el("div", "kv-k-vs-act-on", act);
    activeIco.append(kSvg(S.doc, "M6 2h8l5 5v15H6V2zm7 1.5V8h4.5L13 3.5zM3 6h2v14h10v2H3V6z", 20));
    act.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 18));
    act.append(kSvg(S.doc, "M6 3a3 3 0 1 0 2 5.24V15a3 3 0 1 0 2 0V9.5c0-.83.67-1.5 1.5-1.5H15a3 3 0 1 0 0-2h-3.5A3.5 3.5 0 0 0 8 9.5V8.24A3 3 0 0 0 6 3z", 18));
    act.append(kSvg(S.doc, "M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 2h7v5h-7v-5z", 18));

    const panel = S.el("div", "kv-k-vs-panel", body);
    const head = S.el("div", "kv-k-vs-head", panel);
    S.el("span", "kv-k-t", head, "EXPLORER");
    S.el("span", "kv-k-t", head, "···");

    const projName = (S.song?.title || "spotify-visualizer").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 22) || "project";
    const proj = S.el("div", "kv-k-vs-proj", panel);
    S.el("span", "kv-k-t", proj, `▾ ${projName}`);
    S.el("span", "kv-k-t", proj, `sec-${sec.index + 1}`);

    const f1 = S.el("div", "kv-k-vs-static", panel);
    S.el("span", "kv-k-t", f1, "▸");
    S.el("i", "kv-k-vs-folder", f1);
    S.el("span", "kv-k-t", f1, "dist");

    const f2 = S.el("div", "kv-k-vs-static", panel);
    S.el("span", "kv-k-t", f2, "▾");
    S.el("i", "kv-k-vs-folder", f2);
    S.el("span", "kv-k-t", f2, "src / kinetic-ui");

    const list = S.el("div", "kv-k-vs-tree", panel);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const ftype = K_VSC_TYPES[Math.floor(kRand(ctx.songId, "vsext", ctx.lineIdx) * K_VSC_TYPES.length)];
    const depth = Math.floor(kRand(ctx.songId, "vsdep", ctx.lineIdx) * 3);
    const pad = Math.round((26 + depth * 18) * K_HIRES);
    const rec = kLineBase(S, line, ctx, "vscode-item", {
      px: 19,
      minPx: 14,
      availPx: 460 - depth * 18,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => {
          box.style.setProperty("--vs-pad", `${pad}px`);
          const b = S.el("span", "kv-k-vs-badge", box, ftype.tag);
          b.style.background = ftype.bg;
          b.style.color = ftype.fg;
        },
        post: (box) => {
          S.el("span", "kv-k-vs-ext", box, ftype.ext);
        },
      },
    });
    const slot = Math.floor(kRand(ctx.songId, "vsslot", ctx.lineIdx) * 100);
    rec.el.style.order = String(slot);
    return rec;
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   3) CHATGPT WINDOW (placeholder: 15px, reply: 13px -> prompts: 18px)
   ======================================================================== */
const chatgpt = {
  mode: "window",
  maxPast: 3,
  xBias: 0,
  buildWindow(S) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-chatgpt", el);
    S.el("div", "kv-k-cg-warn", win, "ChatGPT kann Fehler machen. Prüfe wichtige Infos.");
    const feed = S.el("div", "kv-k-cg-feed", win);

    const dock = S.el("div", "kv-k-cg-dock", win);
    S.el("span", "kv-k-cg-plus", dock, "+");
    const inputWrap = S.el("div", "kv-k-cg-input", dock);
    const placeholder = S.el("span", "kv-k-cg-ph", inputWrap, "ChatGPT fragen");

    const chip = S.el("span", "kv-k-cg-chip", dock);
    chip.append(kSvg(S.doc, "M12 2a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2zm-2 18h4v1a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1z", 13, "#cfd3de"));
    S.el("span", "kv-k-t", chip, "Nachdenken");

    dock.append(kSvg(S.doc, "M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z", 16, "#9aa0ae"));
    const send = S.el("span", "kv-k-cg-send", dock);
    send.append(kSvg(S.doc, "M12 4l-7 7h4.5v9h5v-9H19l-7-7z", 16, "#ffffff"));

    return { el, win, list: feed, feed, inputWrap, placeholder };
  },
  build(S, line, ctx) {
    const rec = kLineBase(S, line, ctx, "cg-msg", {
      px: 21,
      minPx: 15.5,
      availPx: 430,
      wt: 500,
      family: '"KV Outfit", system-ui, sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
    });
    const reply = S.el("div", "kv-k-cg-reply");
    reply.style.display = "none";
    const rTxt = K_CG_REPLIES[Math.floor(kRand(ctx.songId, "cgr", ctx.lineIdx) * K_CG_REPLIES.length)];
    S.el("div", "kv-k-t", reply, rTxt);
    const icons = S.el("div", "kv-k-cg-icons", reply);
    icons.append(kSvg(S.doc, "M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z", 13));
    icons.append(kSvg(S.doc, "M1 21h4V9H1v12zm22-11a2 2 0 0 0-2-2h-6.3l1-4.6V3a1.5 1.5 0 0 0-.4-1.1L14.2 1 7.6 7.6A2 2 0 0 0 7 9v10a2 2 0 0 0 2 2h9a2 2 0 0 0 1.8-1.2l3-7c.1-.2.2-.5.2-.8v-2z", 13));
    icons.append(kSvg(S.doc, "M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4z", 13));
    rec.replyEl = reply;
    rec.cgLoc = "none";
    return rec;
  },
  syncWindow(secFrame, activeL, nodes, _lines, S) {
    const sec = secFrame.sec;
    const visiblePast = [];
    for (let x = sec.from; x < activeL; x++) {
      const r = nodes.get(x);
      if (r && !r.empty) visiblePast.push(r);
    }
    const keepFrom = Math.max(0, visiblePast.length - this.maxPast);
    const keepSet = new Set(visiblePast.slice(keepFrom).map((r) => r.L));
    let hasLive = false;

    for (let x = sec.from; x <= sec.to; x++) {
      const rec = nodes.get(x);
      if (!rec) continue;
      const isPast = x < activeL;
      const isActive = x === activeL;
      const isNext = x > activeL;
      rec.el.classList.toggle("kv-k-past", isPast);
      rec.el.classList.toggle("kv-k-active", isActive);
      rec.el.classList.toggle("kv-k-next", isNext);

      if (isActive && !rec.empty) {
        hasLive = true;
        if (rec.cgLoc !== "input") {
          secFrame.inputWrap.append(rec.el);
          rec.cgLoc = "input";
          rec.metrics = null;
        }
        rec.el.classList.remove("kv-k-cg-sent");
        rec.el.classList.add("kv-k-cg-live");
        rec.el.style.display = "";
        rec.el.style.visibility = "visible";
        rec.el.style.opacity = "";
        if (rec.replyEl) rec.replyEl.style.display = "none";
      } else if (isPast && keepSet.has(x)) {
        const justSent = rec.cgLoc === "input";
        if (rec.cgLoc !== "feed") {
          secFrame.feed.append(rec.el);
          if (rec.replyEl) secFrame.feed.append(rec.replyEl);
          rec.cgLoc = "feed";
          rec.metrics = null;
        }
        rec.el.classList.remove("kv-k-cg-live");
        rec.el.classList.add("kv-k-cg-sent");
        rec.el.style.display = "";
        rec.el.style.visibility = "visible";
        rec.el.style.opacity = "1";
        if (rec.replyEl) rec.replyEl.style.display = "";
        if (justSent && !S.jump) {
          S.anim(
            rec.box,
            [
              { transform: "translate3d(0, 26px, 0) scale(.92)", opacity: 0.4 },
              { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
            ],
            { duration: 240, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
          );
          if (rec.replyEl) {
            S.anim(
              rec.replyEl,
              [
                { transform: "translate3d(0, 10px, 0)", opacity: 0 },
                { transform: "translate3d(0, 0, 0)", opacity: 1 },
              ],
              { duration: 260, delay: 90, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
            );
          }
        }
      } else {
        rec.el.style.display = "none";
        rec.el.style.visibility = "hidden";
        rec.el.style.opacity = "0";
        if (rec.replyEl) rec.replyEl.style.display = "none";
      }
    }

    if (secFrame.placeholder) {
      secFrame.placeholder.style.display = hasLive ? "none" : "";
    }
  },
};

/* ========================================================================
   4) WIKIPEDIA ARTICLE (TOC heading: 13px -> chapter entries: 15px)
   ======================================================================== */
const wiki = {
  mode: "window",
  maxPast: 7,
  xBias: -0.24,
  buildWindow(S) {
    const title = S.song?.title || "Artikel";
    const artist = S.song?.artist || "Interpret";
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-wiki", el);

    const top = S.el("div", "kv-k-wk-top", win);
    top.append(kSvg(S.doc, "M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z", 18, "#54595d"));
    const brand = S.el("div", "kv-k-wk-brand", top);
    brand.append(kSvg(S.doc, "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 0 1 7.45 5H15.8a14.4 14.4 0 0 0-1.7-4.5A8 8 0 0 1 12 4zm-2.1.5A14.4 14.4 0 0 0 8.2 9H4.55A8 8 0 0 1 9.9 4.5zM4.07 11h3.79c-.1.66-.16 1.32-.16 2s.06 1.34.16 2H4.07a8 8 0 0 1 0-4zm.48 6H8.2a14.4 14.4 0 0 0 1.7 4.5A8 8 0 0 1 4.55 17z", 28, "#202122"));
    const wm = S.el("div", "kv-k-wk-wordmark", brand, "WIKIPEDIA");
    S.el("small", "kv-k-t", wm, "Die freie Enzyklopädie");

    const srch = S.el("div", "kv-k-wk-search", top);
    srch.append(kSvg(S.doc, "M9.5 3a6.5 6.5 0 0 1 5.2 10.4l5 5-1.4 1.4-5-5A6.5 6.5 0 1 1 9.5 3m0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z", 13, "#72777d"));
    S.el("span", "kv-k-t", srch, "Wikipedia durchsuchen");

    const grid = S.el("div", "kv-k-wk-grid", win);
    const side = S.el("div", "kv-k-wk-side", grid);
    const tocHead = S.el("div", "kv-k-wk-toc-head", side);
    S.el("b", "kv-k-t", tocHead, "Inhaltsverzeichnis");
    S.el("span", "kv-k-t", tocHead, "Verbergen");
    S.el("div", "kv-k-wk-start", side, "(Anfang)");
    const list = S.el("div", "kv-k-wk-toc", side);

    const art = S.el("div", "kv-k-wk-art", grid);
    S.el("div", "kv-k-wk-title", art, title);
    const tabs = S.el("div", "kv-k-wk-tabs", art);
    S.el("b", "kv-k-t", tabs, "Artikel");
    S.el("span", "kv-k-t", tabs, "Diskussion");
    S.el("div", "kv-k-wk-redir", art, `„${title}“ ist ein Eintrag in der freien Enzyklopädie.`);
    const subHeading = S.el("div", "kv-k-wk-sub", art, "Überblick");
    const p1 = S.el("div", "kv-k-wk-p", art);
    S.el("b", "kv-k-t", p1, title);
    p1.append(S.doc.createTextNode(" ist ein Titel von "));
    S.el("span", "kv-k-wk-link", p1, artist);
    p1.append(S.doc.createTextNode(". Die einzelnen Zeilen des Stücks gliedern diesen Artikel in fortlaufende Abschnitte und Querverweise im Inhaltsverzeichnis."));

    return { el, win, list, subHeading };
  },
  build(S, line, ctx) {
    const j = ctx.lineIdx - ctx.section.from;
    const sub = j > 0 && kRand(ctx.songId, "wksub", ctx.lineIdx) < 0.38;
    const chapter = sub ? `${Math.max(1, j)}.1` : `${j + 1}`;
    return kLineBase(S, line, ctx, "wiki-item", {
      px: 18,
      minPx: 14,
      availPx: sub ? 275 : 295,
      wt: 500,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          box.style.setProperty("--wk-pad", sub ? `${Math.round(20 * K_HIRES)}px` : `${Math.round(6 * K_HIRES * 10) / 10}px`);
          S.el("span", "kv-k-wk-num", box, chapter);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes, lines) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.subHeading && lines[activeL]) {
      secFrame.subHeading.textContent = String(lines[activeL].text || "Überblick").slice(0, 42);
    }
  },
};

/* ========================================================================
   5) YOUTUBE PAGE (video title: 16px, badge: 11px -> chapter lyrics: 19px)
   ======================================================================== */
const youtube = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-youtube", el);

    const head = S.el("div", "kv-k-yt-player", win);
    const scr = S.el("div", "kv-k-yt-scr", head);
    scr.append(kSvg(S.doc, "M8 5v14l11-7z", 26, "#ffffff"));
    const bar = S.el("div", "kv-k-yt-bar", scr);
    const fill = S.el("i", "kv-k-t", bar);
    fill.style.width = "42%";

    const info = S.el("div", "kv-k-t", head);
    S.el("div", "kv-k-yt-headtitle", info, S.song?.title || "Official Music Video");
    const sub = S.el("div", "kv-k-yt-sub", info);
    S.el("span", "kv-k-yt-red", sub, "LIVE KAPITEL");
    S.el("span", "kv-k-t", sub, `${S.song?.artist || "Channel"} · 4K 60fps`);

    const list = S.el("div", "kv-k-yt-feed", win);
    return { el, win, list, fill };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "youtube-item", {
      px: 22,
      minPx: 15.5,
      availPx: 575,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-yt-ts", box, ctx.timecode),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
    if (secFrame.fill) {
      const span = Math.max(1, secFrame.sec.to - secFrame.sec.from);
      const pct = Math.min(100, Math.max(12, Math.round(((activeL - secFrame.sec.from + 1) / (span + 1)) * 100)));
      secFrame.fill.style.width = `${pct}%`;
    }
  },
};

/* ========================================================================
   6) TERMINAL WINDOW (bar: 11px, prompt: 15px -> command lyrics: 18px)
   ======================================================================== */
const terminal = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-terminal", el);
    const bar = S.el("div", "kv-k-tm-bar", win);
    const dots = S.el("span", "kv-k-tm-dots", bar);
    for (let i = 0; i < 3; i++) S.el("i", "kv-k-t", dots);
    S.el("span", "kv-k-t", bar, `fish — ~/lyrics/sec-${String(sec.index + 1).padStart(2, "0")}`);
    const list = S.el("div", "kv-k-tm-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "terminal-item", {
      px: 21,
      minPx: 15,
      availPx: 600,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-tm-ps", box, "❯"),
        segEnd: (segEl) => S.el("span", "kv-k-tm-cur", segEl),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   7) RECEIPT (title: 15px, qty: 11px -> item lyrics: 16.5px)
   ======================================================================== */
const receipt = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    const win = S.el("div", "kv-k-win-receipt", el);
    const head = S.el("div", "kv-k-rc-head", win);
    S.el("b", "kv-k-t", head, (S.song?.title || "TRACK RECEIPT").toUpperCase().slice(0, 26));
    S.el("span", "kv-k-t", head, `BON #${String(sec.index + 1).padStart(3, "0")} · ${(S.song?.artist || "AUDIO").toUpperCase().slice(0, 18)}`);
    const list = S.el("div", "kv-k-rc-list", win);
    const foot = S.el("div", "kv-k-rc-foot", win);
    S.el("span", "kv-k-t", foot, "DANKE FÜRS ZUHÖREN");
    foot.append(kBarcodeSvg(S.doc, 68, 16));
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "receipt-item", {
      px: 19,
      minPx: 14.5,
      availPx: 425,
      wt: 500,
      family: 'Consolas, ui-monospace, monospace',
      forceFont: true,
      preserveColors: true,
      inWindow: true,
      isMono: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-rc-qty", box, `${String(ctx.lineIdx + 1).padStart(2, "0")}×`),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   8) EMAIL INBOX WINDOW (top: 12px, sender: 11px -> subject lyrics: 18px)
   ======================================================================== */
const mail = {
  mode: "window",
  maxPast: 6,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-mail", el);
    const top = S.el("div", "kv-k-ml-top", win);
    S.el("span", "kv-k-t", top, `POSTEINGANG // ${(S.song?.title || "LYRICS").slice(0, 20)}`);
    S.el("span", "kv-k-ml-cnt", top, `${sec.to - sec.from + 1} NEU`);
    const list = S.el("div", "kv-k-ml-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    const sender = (S.song?.artist || "track").toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 10) || "mail";
    return kLineBase(S, line, ctx, "mail-item", {
      px: 21,
      minPx: 15.5,
      availPx: 575,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      forceFont: true,
      inWindow: true,
      chrome: {
        pre: (box) => {
          S.el("i", "kv-k-ml-dot", box);
          S.el("span", "kv-k-ml-from", box, `${sender}#${ctx.lineIdx + 1}`);
        },
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   9) EDITORIAL BLOG ARTICLE (title: 21px -> paragraph lyrics: 20px)
   ======================================================================== */
const blog = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-blog", el);
    const meta = S.el("div", "kv-k-bg-meta", win);
    const tag = K_BLOG_TAGS[Math.floor(kRand(String(S.song?.id || "x"), "btag", sec.index) * K_BLOG_TAGS.length)];
    S.el("span", "kv-k-bg-tag", meta, tag);
    S.el("span", "kv-k-t", meta, `AUSGABE ${String(sec.index + 1).padStart(2, "0")} · ${S.song?.artist || "REDAKTION"}`);
    S.el("div", "kv-k-bg-title", win, S.song?.title || "Eintrag");
    const list = S.el("div", "kv-k-bg-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "blog-item", {
      px: 23,
      minPx: 16.5,
      availPx: 605,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      inWindow: true,
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   10) SWISS POSTER SHEET (numbers: 18px -> poster rows: 23px)
   ======================================================================== */
const sheet = {
  mode: "window",
  maxPast: 5,
  xBias: 0,
  buildWindow(S, sec) {
    const el = S.el("div", "kv-k-secwin");
    kApplyPalette(el, sec.palette);
    const win = S.el("div", "kv-k-win-sheet", el);
    const top = S.el("div", "kv-k-sh-top", win);
    S.el("span", "kv-k-t", top, (S.song?.title || "INDEX").slice(0, 26));
    S.el("span", "kv-k-t", top, `SEC.${String(sec.index + 1).padStart(2, "0")}`);
    const list = S.el("div", "kv-k-sh-list", win);
    return { el, win, list };
  },
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "sheet-item", {
      px: 26,
      minPx: 18,
      availPx: 610,
      wt: 600,
      family: '"KV Outfit", sans-serif',
      inWindow: true,
      chrome: {
        pre: (box) => S.el("span", "kv-k-sh-num", box, String(ctx.lineIdx + 1).padStart(2, "0")),
      },
    });
  },
  syncWindow(secFrame, activeL, nodes) {
    kSyncListWindow(secFrame, activeL, nodes, this.maxPast);
  },
};

/* ========================================================================
   SPATIAL 3D ARCHETYPES (separate physical 3D cards, container-matched px)
   ======================================================================== */
const ticket = {
  mode: "spatial",
  build(S, line, ctx) {
    const route = K_ROUTES[Math.floor(kRand(ctx.songId, "rt", ctx.section.index) * K_ROUTES.length)];
    const gate = `${String.fromCharCode(65 + (ctx.lineIdx % 6))}${10 + (ctx.lineIdx % 19)}`;
    const seat = `${1 + (ctx.lineIdx % 28)}${String.fromCharCode(65 + (ctx.lineIdx % 6))}`;
    return kLineBase(S, line, ctx, "ticket", {
      px: 25,
      minPx: 17,
      availPx: 410,
      wt: 700,
      family: '"KV Archivo", sans-serif',
      chrome: {
        wrapRow: (box) => {
          const main = S.el("div", "kv-k-ticket-main", box);
          const head = S.el("div", "kv-k-ticket-head", main);
          S.el("span", "kv-k-t", head, `BOARDING PASS · ${route[0]} → ${route[1]}`);
          S.el("span", "kv-k-t", head, ctx.repeatCount > 1 ? `FLT \u00d7${ctx.repeatCount}` : `KV-${100 + ctx.lineIdx}`);
          return main;
        },
        post: (box) => {
          const stub = S.el("div", "kv-k-ticket-stub", box);
          const g = S.el("div", "kv-k-t", stub);
          S.el("small", "kv-k-t", g, "GATE / SEAT");
          S.el("b", "kv-k-t", g, `${gate} · ${seat}`);
          const t = S.el("div", "kv-k-t", stub);
          S.el("small", "kv-k-t", t, "BOARDING");
          S.el("span", "kv-k-t", t, ctx.timecode);
          stub.append(kBarcodeSvg(S.doc, 68, 16));
        },
      },
    });
  },
  local(j, ctx) {
    const dir = j % 2 === 0 ? -1 : 1;
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 0.45 + dir * 0.55,
      y: (j - mid) * 2.35,
      z: j * 0.35,
      rx: (kRand(ctx.songId, "tkrx", ctx.lineIdx) - 0.5) * 7,
      ry: dir * (3 + kRand(ctx.songId, "tkry", ctx.lineIdx) * 5),
      rz: (kRand(ctx.songId, "tkrz", ctx.lineIdx) - 0.5) * 6,
    };
  },
};

const popups = {
  mode: "spatial",
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "popups", {
      px: 25,
      minPx: 17,
      availPx: 495,
      wt: 700,
      family: '"KV Outfit", sans-serif',
      chrome: {
        pre: (box) => {
          const bar = S.el("div", "kv-k-bar", box);
          for (let i = 0; i < 3; i++) S.el("i", "kv-k-dot", bar);
          S.el("span", "kv-k-title", bar, S.song?.title || "Lyrics");
          if (ctx.repeatCount > 1) S.el("b", "kv-k-badge", bar, `\u00d7${ctx.repeatCount}`);
        },
        post: (box) => {
          const foot = S.el("div", "kv-k-pop-foot", box);
          S.el("span", "kv-k-pop-btn", foot, "Abbrechen");
          S.el("span", "kv-k-pop-btn kv-k-pop-ok", foot, "OK");
        },
      },
    });
  },
  local(j, ctx) {
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 1.05,
      y: (j - mid) * 2.2,
      z: j * 0.45,
      rx: (kRand(ctx.songId, "prx", ctx.lineIdx) - 0.5) * 6,
      ry: (kRand(ctx.songId, "pry", ctx.lineIdx) - 0.5) * 10,
      rz: (kRand(ctx.songId, "rz", ctx.lineIdx) - 0.5) * 5,
    };
  },
};

const stamp = {
  mode: "spatial",
  build(S, line, ctx) {
    return kLineBase(S, line, ctx, "stamp", {
      px: 26,
      minPx: 17.5,
      availPx: 495,
      wt: 700,
      family: '"KV Archivo", sans-serif',
      chrome: {
        pre: (box) => {
          const bar = S.el("div", "kv-k-stamp-bar", box);
          S.el("span", "kv-k-t", bar, ctx.repeatCount > 1 ? `HOOK \u00d7${ctx.repeatCount}` : `UNIT-${String(ctx.lineIdx + 1).padStart(2, "0")}`);
          bar.append(kBarcodeSvg(S.doc));
        },
      },
    });
  },
  local(j, ctx) {
    const dir = j % 2 === 0 ? 1 : -1;
    const secLen = Math.max(1, ctx.section.to - ctx.section.from + 1);
    const mid = (secLen - 1) * 0.5;
    return {
      x: (j - mid) * 0.5 + dir * 0.6,
      y: (j - mid) * 2.35,
      z: j * 0.4,
      rx: (kRand(ctx.songId, "strx", ctx.lineIdx) - 0.5) * 8,
      ry: (kRand(ctx.songId, "stry", ctx.lineIdx) - 0.5) * 11,
      rz: (kRand(ctx.songId, "strz", ctx.lineIdx) - 0.5) * 7,
    };
  },
};

export const K_ARCHETYPES = {
  gutefrage,
  dm,
  google,
  vscode,
  chatgpt,
  wiki,
  youtube,
  terminal,
  receipt,
  mail,
  blog,
  sheet,
  ticket,
  popups,
  stamp,
  // Legacy aliases
  cards: blog,
  chat: chatgpt,
  prompt: chatgpt,
  search: google,
  list: vscode,
  toast: mail,
  browser: wiki,
  note: blog,
  ticker: youtube,
  slate: sheet,
  cassette: stamp,
  player: youtube,
};
