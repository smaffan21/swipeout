const GB = 1024 ** 3, MB = 1024 ** 2;
const DOWNLOAD = "https://github.com/smaffan21/swipeout/releases/latest/download/Swipeout.exe";

const SAMPLE = [
  { name: "Beach trip 2024", size: 6.8 * GB, kind: "folder", thumbs: ["/assets/family-beach-camping-sue-salisbury-maui-hawaii.webp", "/assets/untitled.webp", "/assets/group-people-sunset-beach.webp"], facts: "Folder · 1,203 files" },
  { name: "Win11_24H2_English_x64.iso", size: 6.2 * GB, kind: "ext", ext: "iso", facts: "Disc image · modified Mar 2025" },
  { name: "GOPR0042.MP4", size: 3.1 * GB, kind: "image", src: "/assets/family-beach-camping-sue-salisbury-maui-hawaii.webp", badge: "Video · 14:08", facts: "Video · modified Aug 2024" },
  { name: "old-game-mods.zip", size: 1.9 * GB, kind: "list", list: [["textures_hd.pak", "1.2 GB"], ["maps/", "431 MB"], ["sounds.pak", "214 MB"], ["readme.txt", "3 KB"]], facts: "Zip · 4 items" },
  { name: "IMG_2041.JPG", size: 6.4 * MB, kind: "image", src: "/assets/a-family-in-a-beach-chalet-10291198964.webp", facts: "Photo · modified Jul 2024" },
  { name: "Tax return 2023.pdf", size: 2.1 * MB, kind: "ext", ext: "pdf", facts: "PDF · modified Apr 2024" },
];

const IMG = /\.(jpe?g|png|gif|webp|avif|bmp)$/i;
const VID = /\.(mp4|webm|m4v|mov)$/i;

const $ = (id) => document.getElementById(id);
const deck = $("deck"), freedEl = $("deckFreed"), binBtn = $("deckBin"), keepBtn = $("deckKeep");
const pathEl = $("deckPath"), sampleEl = $("deckSample"), tryBtn = $("tryOwnBtn"), tryNote = $("tryOwnNote");

let items = [], index = 0, freed = 0, own = false, urls = [], busy = false;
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

function preview(item) {
  const p = el("div", "dpreview");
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
  const a = el("a", canTry ? "link-btn" : "btn", "Download for Windows"); a.href = DOWNLOAD; a.dataset.cta = own ? "download_after_own" : "download_after_sample";
  const again = el("button", "link-btn", own ? "Pick another folder" : "Deal again"); again.type = "button";
  again.addEventListener("click", () => (own ? pickFolder() : start(SAMPLE, false)));
  d.append(a, again);
  return d;
}

function render() {
  deck.replaceChildren();
  const left = items.length - index;
  binBtn.disabled = keepBtn.disabled = left <= 0;
  if (left <= 0) { deck.append(done()); return; }
  if (left > 1) deck.append(card(items[index + 1], false));
  const top = card(items[index], true);
  deck.append(top);
  drag(top);
}

function stamp(c, dir) {
  let s = c.querySelector(".dstamp." + dir);
  if (!s) { s = el("div", "dstamp " + dir, dir.toUpperCase()); s.setAttribute("aria-hidden", "true"); c.append(s); }
  return s;
}

function decide(dir) {
  if (busy || index >= items.length) return;
  busy = true;
  const top = deck.querySelector(".dcard.top");
  const btn = dir === "bin" ? binBtn : keepBtn;
  btn.classList.add("hit"); setTimeout(() => btn.classList.remove("hit"), 120);
  if (dir === "bin") {
    freed += items[index].size; freedEl.textContent = fmt(freed);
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
  urls.forEach(URL.revokeObjectURL); urls = [];
  items = list; index = 0; freed = 0; own = isOwn; picks = [];
  freedEl.textContent = "0 B";
  freedEl.previousElementSibling.textContent = isOwn ? "Picked" : "Freed";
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

async function weigh(dir, stats, thumbs) {
  let size = 0, files = 0;
  for await (const entry of dir.values()) {
    if (stats.stop) break;
    if (entry.kind === "file") {
      try {
        const f = await entry.getFile();
        size += f.size; files++; stats.files++;
        if (thumbs && thumbs.length < 3 && IMG.test(entry.name) && f.size < 30 * MB) thumbs.push(f);
      } catch { /* locked or vanished file */ }
    } else {
      try { const sub = await weigh(entry, stats, thumbs); size += sub.size; files += sub.files; } catch { /* no access */ }
    }
    stats.bytes = stats.root + size;
    if (++stats.seen % 400 === 0) {
      sampleEl.textContent = `Weighing: ${stats.files.toLocaleString()} files, ${fmt(stats.bytes)}`;
      await new Promise(requestAnimationFrame);
      if (stats.files > 400000) stats.stop = true;
    }
  }
  return { size, files };
}

async function pickFolder() {
  let handle;
  try { handle = await window.showDirectoryPicker({ mode: "read" }); }
  catch (e) {
    if (e.name !== "AbortError") tryNote.textContent = "The browser won't open that folder. Chrome blocks Downloads, Desktop and Documents themselves, and all of AppData; pick a folder inside them, or Videos, Pictures or another drive.";
    return;
  }
  root = handle;
  tryBtn.disabled = true;
  pathEl.textContent = handle.name;
  $("deckTop").hidden = false;
  $("deckApp").scrollIntoView({ block: "nearest" });
  deck.replaceChildren(el("div", "ddone", ""));
  deck.firstChild.append(el("h3", "", "Weighing"), el("p", "", "Adding up every file in this folder. Nothing is uploaded."));
  binBtn.disabled = keepBtn.disabled = true;
  const stats = { files: 0, seen: 0, bytes: 0, root: 0, stop: false };
  const list = [];
  try {
    for await (const entry of handle.values()) {
      if (entry.kind === "file") {
        const f = await entry.getFile().catch(() => null);
        if (!f) continue;
        const item = { name: entry.name, size: f.size, facts: `${extOf(entry.name).toUpperCase()} · modified ${new Date(f.lastModified).toLocaleDateString(undefined, { month: "short", year: "numeric" })}` };
        if (IMG.test(entry.name) && f.size < 60 * MB) { item.kind = "image"; item.file = f; }
        else if (VID.test(entry.name)) { item.kind = "video"; item.file = f; }
        else { item.kind = "ext"; item.ext = extOf(entry.name); }
        list.push(item);
        stats.root += f.size; stats.files++;
      } else {
        const thumbs = [];
        const { size, files } = await weigh(entry, stats, thumbs).catch(() => ({ size: 0, files: 0 }));
        list.push({ name: entry.name, size, kind: "folder", thumbFiles: thumbs, facts: `Folder · ${files.toLocaleString()} files` });
        stats.root += size;
      }
    }
  } finally { tryBtn.disabled = false; }
  list.sort((a, b) => b.size - a.size);
  const top = list.slice(0, 60);
  for (const it of top) {
    if (it.file) { it.src = URL.createObjectURL(it.file); urls.push(it.src); }
    if (it.thumbFiles) { it.thumbs = it.thumbFiles.map((f) => { const u = URL.createObjectURL(f); urls.push(u); return u; }); }
  }
  const keep = urls; urls = [];
  sampleEl.textContent = `${fmt(stats.root)} in ${stats.files.toLocaleString()} files${stats.stop ? " (stopped at 400,000)" : ""}. Nothing is deleted until you press Delete.`;
  start(top, true);
  urls = keep;
  tryNote.textContent = "Bin what you don't need, then press Delete. Deletes from a browser are permanent: there's no Recycle Bin here.";
}

/* ---------- delete picks: free up to 1 GB a day, then a key ---------- */
const today = () => new Date().toLocaleDateString("sv"); // YYYY-MM-DD, local time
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
  picks = []; freed = 0; freedEl.textContent = "0 B"; showCommit();
  if (index >= items.length) render();
});

async function licensed() {
  return !!(await window.swipeoutLicense.check(window.swipeoutLicense.saved()));
}

async function commit() {
  if (!picks.length || !root) return;
  const total = pickedBytes();
  if (!(await licensed()) && webFreed() + total > FREE) return openPaywall(total);
  const n = picks.length;
  if (!confirm(`Permanently delete ${n} ${n === 1 ? "item" : "items"} (${fmt(total)}) from ${root.name}?

Browsers can't use the Recycle Bin, so this can't be undone.`)) return;
  if ((await root.requestPermission({ mode: "readwrite" })) !== "granted") {
    tryNote.textContent = "Nothing was deleted: the browser wasn't given permission to change that folder.";
    return;
  }
  commitBtn.disabled = true;
  let gone = 0, bytes = 0;
  const failed = [];
  for (const it of picks) {
    try { await root.removeEntry(it.name, { recursive: true }); gone++; bytes += it.size; }
    catch { failed.push(it); }
  }
  localStorage.setItem(FREED_KEY, `${today()} ${webFreed() + bytes}`);
  picks = failed; freed = pickedBytes(); freedEl.textContent = fmt(freed);
  commitBtn.disabled = false;
  showCommit();
  tryNote.textContent = `Deleted ${gone} ${gone === 1 ? "item" : "items"}, ${fmt(bytes)} freed.` + (failed.length ? ` ${failed.length} couldn't be deleted (open in another program, or protected).` : "");
}
commitBtn.addEventListener("click", commit);

const pay = $("paywall"), payKey = $("payKey"), payErr = $("payErr");
function openPaywall(total) {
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
