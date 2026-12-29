// The page inside Music Assistant: the plugin streams what is playing and keeps the settings.
import { App, prefs } from "./app.js";
import { LANG, T } from "./texts.js";

const save = () => fetch("prefs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(prefs) }).catch(() => {});

let feed, source;
function connect() {
  source?.close();
  source = new EventSource(`events${prefs.player ? `?queue=${encodeURIComponent(prefs.player)}` : ""}`);
  source.onmessage = (e) => {
    feed = JSON.parse(e.data);
    feed.at = performance.now();
    const s = feed.song;
    if (s) {
      s.query = `queue=${encodeURIComponent(s.queue)}&item=${encodeURIComponent(s.item)}`;
      Object.assign(s, { id: `${s.queue} ${s.item}`, art: s.cover, cover: "" });
    }
    show(feed.players);
  };
  source.onerror = () => {
    // the browser reconnects by itself, except when the server refuses the address
    if (source.readyState !== EventSource.CLOSED) return;
    feed = null;
    app.stop(T.expired);
  };
}

const player = {
  now() {
    // between two messages the position counts on by itself
    return feed && { song: feed.song, position: feed.position + (feed.playing ? ((performance.now() - feed.at) / 1000) * feed.speed : 0) };
  },
  async lyrics(song) {
    const r = await fetch(`song?${song.query}`);
    return r.ok ? r.json() : {};
  },
  async cover(song) {
    const r = await fetch(`cover?${song.query}`);
    return r.ok ? URL.createObjectURL(await r.blob()) : "";
  },
};

// the picker: whatever is playing, or always the same player
const picker = Object.assign(document.createElement("select"), { className: "kv-btn", title: T.player });
picker.setAttribute("aria-label", T.player);
picker.onchange = () => {
  prefs.player = picker.value;
  save();
  connect();
};
let known;
function show(list) {
  if (JSON.stringify(list) === known) return;
  known = JSON.stringify(list);
  const wanted = prefs.player || "";
  picker.replaceChildren(new Option(T.playing, ""), ...list.map((p) => new Option(p.name, p.id)));
  if (wanted && !list.some((p) => p.id === wanted)) picker.append(new Option("–", wanted));
  picker.value = wanted;
  picker.hidden = list.length < 2 && !wanted;
}

document.title = T.title;
document.documentElement.lang = LANG;
Object.assign(prefs, await fetch("prefs").then((r) => r.json()).catch(() => ({})));
const app = new App({ player, save });
app.tools.prepend(picker);
await app.open();
connect();
