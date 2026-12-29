// Adds the lyrics buttons to Music Assistant. The view itself loads on first use.
const css = document.createElement("style");
css.textContent = `
#kleim-lyrics-btn, .kleim-lyrics-head { display: inline-flex; align-items: center; gap: 8px; border: 0; cursor: pointer; color: #0a0b10; background: #ff6b1a; font: 700 13px/1 system-ui, sans-serif; }
#kleim-lyrics-btn:hover, .kleim-lyrics-head:hover { background: #ff8f45; }
#kleim-lyrics-btn { position: fixed; right: 18px; bottom: calc(var(--bottom-bars-height, 104px) + 164px); z-index: 990; height: 44px; padding: 0 18px 0 14px; box-shadow: 0 4px 14px rgba(0, 0, 0, .4); }
.kleim-lyrics-head { height: 36px; padding: 0 12px; }
@media (max-width: 760px) {
  #kleim-lyrics-btn { bottom: calc(var(--mobile-page-clearance, 240px) + 60px); right: 12px; padding: 0 13px; }
  .kleim-lyrics-head { height: 32px; padding: 0 8px; }
  #kleim-lyrics-btn span, .kleim-lyrics-head span { display: none; }
}`;
document.head.append(css);

const openLyrics = async () => {
  try {
    (await import("./verse.js?v=1")).openVerse();
  } catch (err) {
    console.error("Lyrics konnten nicht geladen werden", err);
  }
};
const button = (label) => {
  const b = document.createElement("button");
  b.type = "button";
  b.title = "Animierte Lyrics öffnen";
  b.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M3 5h12v2H3zM3 10h12v2H3zM3 15h7v2H3zM17 4h4v3h-2v10h-1a3 3 0 1 1-1-2.2z"/></svg><span>${label}</span>`;
  b.onclick = openLyrics;
  return b;
};
const main = button("Lyrics");
main.id = "kleim-lyrics-btn";
document.body.append(main);

// The fullscreen player covers the floating button, so it gets its own one in the header.
new MutationObserver(() => {
  const head = document.querySelector(".fullscreen-header-controls");
  if (!head || head.querySelector(".kleim-lyrics-head")) return;
  const b = button("Animiert");
  b.className = "kleim-lyrics-head";
  head.append(b);
}).observe(document.body, { childList: true, subtree: true });
