// The page inside Music Assistant: the plugin streams what is playing and keeps the settings.
import { App, prefs } from "./app.js";
import { LANG, T } from "./texts.js";

const ma = window.musicAssistant;
const save = () => fetch("prefs", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(prefs) }).catch(() => {});

let feed, stream, retryTimer;

function applyFeed(next) {
  feed = next;
  feed.at = performance.now();
  const s = feed.song;
  if (s) {
    s.query = `queue=${encodeURIComponent(s.queue)}&item=${encodeURIComponent(s.item)}`;
    Object.assign(s, { id: `${s.queue} ${s.item}`, art: s.cover, cover: "" });
  }
  show(feed.players);
  if (next.prefs) app?.applyRemotePrefs(next.prefs);
  ma?.setTitle(s ? (s.artist ? `${s.title} – ${s.artist}` : s.title) : "");
}

function dispatchEvent(dataLines) {
  if (!dataLines.length) return false;
  const raw = dataLines.join("\n");
  dataLines.length = 0;
  try {
    applyFeed(JSON.parse(raw));
    return true;
  } catch {
    return false;
  }
}

async function connect(delay = 1000) {
  clearTimeout(retryTimer);
  stream?.abort();
  const ctrl = (stream = new AbortController());
  const url = `events${prefs.player ? `?queue=${encodeURIComponent(prefs.player)}` : ""}`;
  try {
    const res = await fetch(url, {
      headers: { Accept: "text/event-stream" },
      signal: ctrl.signal,
    });
    if (ctrl.signal.aborted || stream !== ctrl) return;
    if (!res.ok) {
      if (res.status >= 400 && res.status < 500) {
        feed = null;
        ma?.setTitle("");
        app.stop(T.expired);
        return;
      }
      throw new Error(`HTTP ${res.status}`);
    }
    if (!res.body) throw new Error("No response stream");
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    const dataLines = [];
    let wait = delay;
    const handleLine = (rawLine) => {
      const line = rawLine.endsWith("\r") ? rawLine.slice(0, -1) : rawLine;
      if (!line) {
        if (dispatchEvent(dataLines)) wait = 1000;
      } else if (line.startsWith("data:")) {
        dataLines.push(line[5] === " " ? line.slice(6) : line.slice(5));
      }
    };
    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        buf += decoder.decode();
        if (buf) handleLine(buf);
        if (dispatchEvent(dataLines)) wait = 1000;
        break;
      }
      buf += decoder.decode(value, { stream: true });
      let nl;
      while ((nl = buf.indexOf("\n")) !== -1) {
        handleLine(buf.slice(0, nl));
        buf = buf.slice(nl + 1);
      }
    }
    if (ctrl.signal.aborted || stream !== ctrl) return;
    retryTimer = setTimeout(() => connect(Math.min(wait * 2, 10000)), wait);
  } catch {
    if (ctrl.signal.aborted || stream !== ctrl) return;
    retryTimer = setTimeout(() => connect(Math.min(delay * 2, 10000)), delay);
  }
}

addEventListener("pagehide", () => {
  clearTimeout(retryTimer);
  stream?.abort();
});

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
const tv = new URL(document.baseURI).searchParams.has("tv");
const cast = tv ? null : {
  info: () => fetch("cast").then((r) => r.json()),
  start: (deviceId) => fetch("cast/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ device_id: deviceId }) }).then((r) => r.json()),
  stop: (deviceId) => fetch("cast/stop", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ device_id: deviceId }) }),
};
Object.assign(prefs, await fetch("prefs").then((r) => (r.ok ? r.json() : {})).catch(() => ({})));
const app = new App({ player, save, cast, tv });
if (!tv) app.tools.prepend(picker);
await app.open();
connect();
