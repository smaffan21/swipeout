const GB = 1024 ** 3, MB = 1024 ** 2;
const WIN = '<svg class="win" viewBox="0 0 16 16" aria-hidden="true"><path d="M0 0h7.6v7.6H0zM8.4 0H16v7.6H8.4zM0 8.4h7.6V16H0zM8.4 8.4H16V16H8.4z"/></svg>';
const DOWNLOAD = "https://github.com/smaffan21/swipeout/releases/latest/download/Swipeout.exe";

const SAMPLE = [
  { name: "Beach trip 2024", size: 6.8 * GB, kind: "folder", thumbs: ["/assets/palm-beach.webp", "/assets/red-umbrella.webp", "/assets/group-people-sunset-beach.webp"], facts: "Folder · 1,203 files" },
  { name: "Win11_24H2_English_x64.iso", size: 6.2 * GB, kind: "ext", ext: "iso", facts: "Disc image · modified Mar 2025" },
  { name: "GOPR0042.MP4", size: 3.1 * GB, kind: "image", src: "/assets/surf-wave.webp", badge: "Video · 14:08", facts: "Video · modified Aug 2024" },
  { name: "old-game-mods.zip", size: 1.9 * GB, kind: "list", list: [["textures_hd.pak", "1.2 GB"], ["maps/", "431 MB"], ["sounds.pak", "214 MB"], ["readme.txt", "3 KB"]], facts: "Zip · 4 items" },
  { name: "IMG_2041.JPG", size: 6.4 * MB, kind: "image", src: "/assets/a-family-in-a-beach-chalet-10291198964.webp", facts: "Photo · modified Jul 2024" },
  { name: "Tax return 2023.pdf", size: 2.1 * MB, kind: "ext", ext: "pdf", facts: "PDF · modified Apr 2024" },
];

const IMG = /\.(jpe?g|png|gif|webp|avif|bmp)$/i;
const VID = /\.(mp4|webm|m4v|mov)$/i;

const $ = (id) => document.getElementById(id);
const deck = $("deck"), freedEl = $("deckFreed"), binBtn = $("deckBin"), keepBtn = $("deckKeep");
const pathEl = $("deckPath"), sampleEl = $("deckSample"), tryBtn = $("tryOwnBtn"), tryNote = $("tryOwnNote");

let items = [], index = 0, freed = 0, own = false, busy = false;
let root = null, picks = [];
const FREE = GB, FREED_KEY = "swipeout.webFreed";
const commitBar = $("deckCommit"), commitBtn = $("commitBtn");

function fmt(bytes) {
  if (bytes >= GB) return (bytes / GB).toFixed(bytes >= 10 * GB ? 0 : 1) + " GB";
  if (bytes >= MB) return (bytes / MB).toFixed(bytes >= 10 * MB ? 0 : 1) + " MB";
  if (bytes >= 1024) return Math.round(bytes / 1024) + " KB";
  return bytes + " B";
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

// Own files: read from disk only when their card is near the top.
function srcOf(item) {
  return (item.url ||= item.handle.getFile().then((f) => URL.createObjectURL(f)));
}
function dropUrl(item) {
  if (item.url) { item.url.then(URL.revokeObjectURL, () => {}); item.url = null; }
}

function ownPreview(p, item) {
  const fallback = () => p.replaceChildren(el("div", "ext", item.ext || "file"));
  if (item.kind !== "image" && item.kind !== "video") { fallback(); return; }
  p.append(el("div", "spin"));
  const m = el(item.kind === "image" ? "img" : "video");
  if (item.kind === "image") { m.alt = ""; m.draggable = false; }
  else { m.muted = true; m.autoplay = true; m.loop = true; m.playsInline = true; }
  m.addEventListener(item.kind === "image" ? "load" : "loadeddata", () => p.querySelector(".spin")?.remove());
  m.addEventListener("error", fallback);
  p.append(m);
  srcOf(item).then((u) => { m.src = u; }, fallback);
}

function preview(item) {
  const p = el("div", "dpreview");
  if (item.handle) { ownPreview(p, item); return p; }
  if (item.thumbHandles?.length) {
    const t = el("div", "thumbs");
    for (const h of item.thumbHandles) {
      const img = el("img"); img.alt = ""; img.draggable = false; t.append(img);
      h.getFile().then((f) => {
        const u = URL.createObjectURL(f);
        img.onload = img.onerror = () => URL.revokeObjectURL(u);
        img.src = u;
      }, () => {});
    }
    p.append(t);
    return p;
  }
  if (item.kind === "image") {
    const img = el("img"); img.src = item.src; img.alt = ""; img.draggable = false; p.append(img);
    if (item.badge) p.append(el("span", "play", item.badge));
  } else if (item.kind === "video") {
    const v = el("video"); v.src = item.src; v.muted = true; v.preload = "metadata"; v.playsInline = true; p.append(v);
  } else if (item.kind === "folder" && item.thumbs?.length) {
    const t = el("div", "thumbs");
    for (const src of item.thumbs) { const img = el("img"); img.src = src; img.alt = ""; img.draggable = false; t.append(img); }
    p.append(t);
  } else if (item.kind === "list") {
    const ul = el("ul");
    for (const [a, b] of item.list) { const li = el("li"); li.append(el("span", "", a), el("span", "", b)); ul.append(li); }
    p.append(ul);
  } else {
    p.append(el("div", "ext", item.kind === "folder" ? "dir" : item.ext || "file"));
  }
  return p;
}

function card(item, top) {
  const c = el("div", "dcard " + (top ? "top" : "next"));
  if (!top) { c.setAttribute("aria-hidden", "true"); return c; }
  c.append(preview(item));
  const m = el("div", "dmeta");
  m.append(el("div", "dname", item.name), el("div", "dfacts", item.facts), el("div", "dsize", fmt(item.size)));
  c.append(m);
  c.setAttribute("aria-label", `${item.name}, ${fmt(item.size)}`);
  return c;
}

function done() {
  const d = el("div", "ddone");
  if (own) {
    d.append(el("h3", "", picks.length ? `${fmt(freed)} picked` : "Nothing binned"));
    d.append(el("p", "", picks.length
      ? "Nothing is deleted yet. Press Delete below to remove your picks for good, or get the Windows app, which uses the Recycle Bin."
      : "Swipeout for Windows does the same on whole drives and sends what you bin to the Recycle Bin."));
  } else {
    d.append(el("h3", "", `${fmt(freed)} freed`));
    d.append(el("p", "", "That was sample data. Now do it on your own PC."));
  }
  const canTry = !own && "showDirectoryPicker" in window;
  if (canTry) {
    const t = el("button", "btn", "Try it on a folder of yours"); t.type = "button"; t.dataset.cta = "try_after_sample";
    t.addEventListener("click", pickFolder); d.append(t);
  }
  const a = el("a", canTry ? "link-btn" : "btn"); a.innerHTML = WIN + "Download for Windows"; a.href = DOWNLOAD; a.dataset.cta = own ? "download_after_own" : "download_after_sample";
  const again = el("button", "link-btn", own ? "Pick another folder" : "Deal again"); again.type = "button";
  again.addEventListener("click", () => (own ? pickFolder() : start(SAMPLE, false)));
  d.append(a, again);
  return d;
}

function render() {
  deck.replaceChildren();
  const left = items.length - index;
  binBtn.disabled = keepBtn.disabled = left <= 0;
  if (left <= 0) { if (own && items.length) dropUrl(items[items.length - 1]); deck.append(done()); return; }
  if (left > 1) deck.append(card(items[index + 1], false));
  const top = card(items[index], true);
  deck.append(top);
  if (own) {
    if (index > 0) dropUrl(items[index - 1]);
    const next = items[index + 1];
    if (next?.kind === "image") srcOf(next).catch(() => {});
  }
  drag(top);
}

function stamp(c, dir) {
  let s = c.querySelector(".dstamp." + dir);
  if (!s) { s = el("div", "dstamp " + dir, dir.toUpperCase()); s.setAttribute("aria-hidden", "true"); c.append(s); }
  return s;
}

const scoreEl = $("score"), scoreVal = $("scoreVal");
function score(gain) {
  scoreVal.textContent = fmt(freed);
  scoreEl.firstElementChild.textContent = own ? "Picked" : "Freed";
  if (!gain) return;
  const pop = el("em", "pop", "+" + fmt(gain));
  scoreEl.append(pop);
  scoreEl.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.classList.add("bump");
  setTimeout(() => pop.remove(), 900);
}

// Until someone swipes, the top sample card wiggles now and then to invite a swipe.
let touched = false;
setInterval(() => {
  const top = deck.querySelector(".dcard.top");
  if (touched || own || !top || document.hidden) return;
  top.classList.remove("nudge"); void top.offsetWidth; top.classList.add("nudge");
}, 4200);

function decide(dir) {
  touched = true;
  if (!busy && !deleting && index < items.length) window.swipeoutTrack && window.swipeoutTrack(own ? "own item swiped" : "sample swiped", { dir, mode: own ? mode : "sample", n: index + 1 });
  if (busy || deleting || index >= items.length) return;
  busy = true;
  const top = deck.querySelector(".dcard.top");
  const btn = dir === "bin" ? binBtn : keepBtn;
  btn.classList.add("hit"); setTimeout(() => btn.classList.remove("hit"), 120);
  if (dir === "keep" && own) items[index].kept = true;
  if (dir === "bin") {
    freed += items[index].size; freedEl.textContent = fmt(freed);
    score(items[index].size);
    if (own) { picks.push(items[index]); showCommit(); }
  }
  stamp(top, dir).style.opacity = 1;
  top.style.transform = "";
  top.classList.add(dir === "bin" ? "fly-left" : "fly-right");
  setTimeout(() => { index++; busy = false; render(); }, 300);
}

function drag(c) {
  let x0 = null, dx = 0;
  c.addEventListener("pointerdown", (e) => { x0 = e.clientX; dx = 0; c.setPointerCapture(e.pointerId); c.classList.add("dragging"); });
  c.addEventListener("pointermove", (e) => {
    if (x0 == null) return;
    dx = e.clientX - x0;
    c.style.transform = `translateX(${dx}px) rotate(${dx / 24}deg)`;
    stamp(c, "bin").style.opacity = Math.min(1, Math.max(0, -dx / 120));
    stamp(c, "keep").style.opacity = Math.min(1, Math.max(0, dx / 120));
  });
  const end = () => {
    if (x0 == null) return;
    x0 = null; c.classList.remove("dragging");
    if (Math.abs(dx) > 100) decide(dx < 0 ? "bin" : "keep");
    else { c.style.transform = ""; c.querySelectorAll(".dstamp").forEach((s) => s.remove()); }
  };
  c.addEventListener("pointerup", end);
  c.addEventListener("pointercancel", end);
}

function start(list, isOwn) {
  items = list; index = 0; freed = 0; own = isOwn; picks = [];
  freedEl.textContent = "0 B";
  freedEl.previousElementSibling.textContent = isOwn ? "Picked" : "Freed";
  score(0);
  showCommit();
  render();
}

binBtn.addEventListener("click", () => decide("bin"));
keepBtn.addEventListener("click", () => decide("keep"));

let deckVisible = false;
new IntersectionObserver(([e]) => (deckVisible = e.isIntersecting), { threshold: 0.4 }).observe(deck);
document.addEventListener("keydown", (e) => {
  if (!deckVisible || e.altKey || e.ctrlKey || e.metaKey || $("paywall").open) return;
  if (e.target.closest?.("input, textarea, select, summary")) return;
  const k = e.key.toLowerCase();
  if (k === "arrowleft" || k === "a") { e.preventDefault(); decide("bin"); }
  else if (k === "arrowright" || k === "d") { e.preventDefault(); decide("keep"); }
});

/* ---------- try it on your own folder: nothing leaves the browser, nothing is deleted until Delete ---------- */
const extOf = (name) => (name.includes(".") ? name.split(".").pop().slice(0, 4) : "file");
const MAX_FILES = 400000;
let found = { files: [], folders: [] }, mode = "files", scan = null;

const when = (t) => new Date(t).toLocaleDateString(undefined, { month: "short", year: "numeric" });
const plural = (n, word) => `${n.toLocaleString()} ${word}${n === 1 ? "" : "s"}`;

// Walks every subfolder, several folders and many files at a time.
async function walk(handle, st) {
  const files = [], folders = [], queue = [{ dir: handle, path: "", top: null }];
  let active = 0, wake = [];
  const nudge = () => { wake.forEach((f) => f()); wake = []; };

  async function readFile(h, job) {
    let f;
    try { f = await h.getFile(); } catch { st.skipped++; return; }
    const kind = IMG.test(h.name) ? "image" : VID.test(h.name) ? "video" : "ext";
    const where = job.path ? `in ${job.path}` : "in this folder";
    files.push({ name: h.name, path: job.path ? `${job.path}/${h.name}` : h.name, size: f.size, kind, ext: extOf(h.name), handle: h, parent: job.dir, top: job.top,
      facts: `${extOf(h.name).toUpperCase()} · ${where} · ${when(f.lastModified)}` });
    st.files++; st.bytes += f.size;
    if (job.top) {
      job.top.size += f.size; job.top.count++;
      if (kind === "image" && job.top.thumbHandles.length < 3 && f.size < 30 * MB) job.top.thumbHandles.push(h);
    }
  }

  async function readDir(job) {
    st.current = job.path || handle.name;
    let batch = [];
    try {
      for await (const entry of job.dir.values()) {
        if (st.stop) break;
        if (entry.kind === "file") {
          batch.push(readFile(entry, job));
          if (batch.length >= 64) { await Promise.all(batch); batch = []; }
          if (st.files >= MAX_FILES) { st.stop = st.capped = true; }
        } else {
          let top = job.top;
          if (!job.path) {
            top = { name: entry.name, path: entry.name, size: 0, count: 0, kind: "folder", thumbHandles: [], parent: handle };
            folders.push(top);
          }
          queue.push({ dir: entry, path: job.path ? `${job.path}/${entry.name}` : entry.name, top });
          nudge();
        }
      }
    } catch { st.skipped++; }
    await Promise.all(batch);
  }

  async function worker() {
    for (;;) {
      if (st.stop) return;
      const job = queue.pop();
      if (job) {
        active++;
        await readDir(job);
        active--; nudge();
      } else if (!active) { nudge(); return; }
      else await new Promise((r) => wake.push(r));
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  for (const f of folders) f.facts = `Folder · ${plural(f.count, "file")}`;
  return { files, folders };
}

function scanScreen(st) {
  const box = el("div", "ddone dscan");
  const bytes = el("h3", "", "0 B"), count = el("p", "", "Opening the folder"), now = el("p", "dscan-now", "");
  const bar = el("div", "dbar"); bar.setAttribute("aria-hidden", "true");
  const stop = el("button", "link-btn", "Stop and show what's found"); stop.type = "button"; stop.hidden = true;
  stop.addEventListener("click", () => { st.stop = true; st.stopped = true; stop.disabled = true; });
  box.append(el("p", "", "Weighing your files"), bytes, bar, count, now, stop);
  deck.replaceChildren(box);
  const t = setInterval(() => {
    bytes.textContent = fmt(st.bytes);
    count.textContent = `${plural(st.files, "file")} so far. Nothing is uploaded.`;
    now.textContent = st.current;
    // A folder cut short would show the wrong size, so stopping lists files only.
    if (st.files) stop.hidden = false;
  }, 120);
  return () => clearInterval(t);
}

// An item is out of the deck once it's picked, kept, or overlaps a pick (a file inside a picked folder, or the reverse).
const inside = (child, parent) => child.path.startsWith(parent.path + "/");
function deal(next) {
  mode = next;
  items.forEach(dropUrl);
  const picked = new Set(picks), pickedFolders = picks.filter((p) => p.kind === "folder"), touched = new Set(picks.map((p) => p.top).filter(Boolean));
  items = found[mode].filter((it) => it.size > 0 && !it.kept && !picked.has(it) && !touched.has(it) && !pickedFolders.some((p) => inside(it, p)));
  index = 0;
  for (const b of modeBox.querySelectorAll("button")) b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
  render();
}
const modeBox = $("deckModes");
modeBox.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !busy && !scan && b.dataset.mode !== mode) { deal(b.dataset.mode); window.swipeoutTrack && window.swipeoutTrack("mode switched", { mode }); }
});

async function pickFolder() {
  if (scan || deleting) return;
  let handle;
  window.swipeoutTrack && window.swipeoutTrack("folder picker opened");
  try { handle = await window.showDirectoryPicker({ mode: "read" }); }
  catch (e) {
    window.swipeoutTrack && window.swipeoutTrack(e.name === "AbortError" ? "folder picker cancelled" : "folder blocked");
    if (e.name !== "AbortError") tryNote.textContent = "The browser won't open that folder. Chrome blocks Downloads, Desktop and Documents themselves, and all of AppData; pick a folder inside them, or Videos, Pictures or another drive.";
    return;
  }
  items.forEach(dropUrl);
  start([], true);
  root = handle;
  const t0 = performance.now();
  const st = (scan = { files: 0, bytes: 0, skipped: 0, current: handle.name, stop: false });
  tryBtn.disabled = true;
  pathEl.textContent = handle.name;
  sampleEl.textContent = "Weighing your files";
  $("deckTop").hidden = false;
  modeBox.hidden = true;
  const finish = scanScreen(st);
  $("deckApp").scrollIntoView({ block: "nearest" });
  try { found = await walk(handle, st); }
  finally { finish(); scan = null; tryBtn.disabled = false; }
  found.files.sort((a, b) => b.size - a.size);
  found.folders.sort((a, b) => b.size - a.size);
  modeBox.hidden = st.stop || !found.folders.length;
  sampleEl.textContent = `${fmt(st.bytes)} in ${plural(st.files, "file")}, biggest first`
    + (st.capped ? ` (stopped at ${MAX_FILES.toLocaleString()})` : st.stopped ? " (stopped early)" : "")
    + (st.skipped ? `. ${st.skipped.toLocaleString()} couldn't be read` : "");
  tryNote.textContent = "Bin what you don't need, then press Delete. Deletes from a browser are permanent: there's no Recycle Bin here.";
  window.swipeoutTrack && window.swipeoutTrack("folder scanned", { files: swipeoutBuckets.files(st.files), mb: swipeoutBuckets.mb(st.bytes), seconds: Math.round((performance.now() - t0) / 1000), stopped: !!st.stopped, capped: !!st.capped, has_folders: found.folders.length > 0 });
  deal("files");
}

/* ---------- delete picks: free up to 1 GB a day, then a key ---------- */
const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD, local time
let deleting = false;
const webFreed = () => {
  const [day, n] = (localStorage.getItem(FREED_KEY) || "").split(" ");
  return day === today() ? Number(n) || 0 : 0;
};
const pickedBytes = () => picks.reduce((n, it) => n + it.size, 0);

function showCommit() {
  commitBar.hidden = !(own && picks.length);
  commitBtn.textContent = `Delete ${picks.length} ${picks.length === 1 ? "item" : "items"} · ${fmt(pickedBytes())}`;
}

$("clearPicks").addEventListener("click", () => {
  if (busy || deleting) return;
  picks = []; freed = 0; freedEl.textContent = "0 B"; score(0); showCommit();
  deal(mode);
});

async function licensed() {
  return !!(await window.swipeoutLicense.check(window.swipeoutLicense.saved()));
}

async function commit() {
  if (!picks.length || !root || deleting || busy) return;
  const total = pickedBytes();
  if (!(await licensed()) && webFreed() + total > FREE) return openPaywall(total);
  const n = picks.length;
  const lic = await licensed();
  window.swipeoutTrack && window.swipeoutTrack("delete started", { items: n, mb: swipeoutBuckets.mb(total), licensed: lic });
  if (!confirm(`Permanently delete ${n} ${n === 1 ? "item" : "items"} (${fmt(total)}) from ${root.name}?

Browsers can't use the Recycle Bin, so this can't be undone.`)) { window.swipeoutTrack && window.swipeoutTrack("delete cancelled"); return; }
  if ((await root.requestPermission({ mode: "readwrite" })) !== "granted") {
    tryNote.textContent = "Nothing was deleted: the browser wasn't given permission to change that folder.";
    window.swipeoutTrack && window.swipeoutTrack("delete permission denied");
    return;
  }
  deleting = true;
  commitBtn.disabled = $("clearPicks").disabled = tryBtn.disabled = binBtn.disabled = keepBtn.disabled = true;
  let gone = 0, bytes = 0;
  const failed = [], removed = new Set();
  for (const it of picks) {
    commitBtn.textContent = `Deleting ${gone + failed.length + 1} of ${n}`;
    try {
      await it.parent.removeEntry(it.name, { recursive: it.kind === "folder" });
      gone++; bytes += it.size; removed.add(it); dropUrl(it);
      if (it.top) { it.top.size -= it.size; it.top.count--; it.top.facts = `Folder · ${plural(it.top.count, "file")}`; }
    } catch { failed.push(it); }
  }
  const gonePaths = [...removed].filter((it) => it.kind === "folder");
  found.files = found.files.filter((f) => !removed.has(f) && !gonePaths.some((d) => inside(f, d)));
  found.folders = found.folders.filter((f) => !removed.has(f)).sort((a, b) => b.size - a.size);
  deleting = false;
  localStorage.setItem(FREED_KEY, `${today()} ${webFreed() + bytes}`);
  picks = failed; freed = pickedBytes(); freedEl.textContent = fmt(freed); score(0);
  commitBtn.disabled = $("clearPicks").disabled = tryBtn.disabled = false;
  showCommit();
  deal(mode);
  window.swipeoutTrack && window.swipeoutTrack("delete done", { deleted: gone, failed: failed.length, mb: swipeoutBuckets.mb(bytes) });
  tryNote.textContent = `Deleted ${gone} ${gone === 1 ? "item" : "items"}, ${fmt(bytes)} freed.` + (failed.length ? ` ${failed.length} couldn't be deleted (open in another program, or protected).` : "");
}
commitBtn.addEventListener("click", commit);

const pay = $("paywall"), payKey = $("payKey"), payErr = $("payErr");
function openPaywall(total) {
  window.swipeoutTrack && window.swipeoutTrack("paywall shown", { where: "web", mb: swipeoutBuckets.mb(total) });
  const used = webFreed();
  $("payKicker").textContent = used >= FREE ? "Today's free 1 GB is used up" : "Over today's free 1 GB";
  $("payTitle").textContent = `Free ${fmt(total)} for $9.99`;
  $("payWhy").textContent = `Deleting is free up to 1 GB a day, and you've used ${fmt(used)} today. Your picks are ${fmt(total)}. Come back tomorrow, or unlock it now.`;
  payErr.textContent = "";
  pay.showModal();
}
$("payClose").addEventListener("click", () => pay.close());
$("payKeyForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = await window.swipeoutLicense.save(payKey.value);
  window.swipeoutTrack && window.swipeoutTrack("key entered", { where: "web", ok: !!data });
  if (!data) { payErr.textContent = "That key isn't valid. Paste the whole line, starting with SWIPEOUT-."; return; }
  payKey.value = "";
  pay.close();
  tryNote.textContent = "Unlocked. Deletes are unlimited now.";
  commit();
});

if ("showDirectoryPicker" in window) tryBtn.addEventListener("click", pickFolder);
else {
  tryBtn.hidden = true;
  $("heroDownload").className = "btn";
  tryNote.textContent = "Open this page in Chrome or Edge on a computer to try it on your own files.";
}

/* ---------- entrances ---------- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { rootMargin: "0px 0px -10% 0px" });
document.querySelectorAll(".how-title, .how-lead, .how-film, .how-steps li, .tile, .compare > *, .private > *, .faq > *, .closer > *").forEach((n, i) => {
  n.classList.add("reveal");
  n.style.transitionDelay = `${(i % 4) * 60}ms`;
  io.observe(n);
});

start(SAMPLE, false);
