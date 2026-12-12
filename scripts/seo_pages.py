"""Builds swipeout.app's search pages, sitemap.xml and llms.txt from the data below.

Run: python scripts/seo_pages.py   (then deploy site/)
Pages land in site/compare/<slug>/index.html and site/learn/<slug>/index.html.
Facts about other tools must be checkable on their own sites; keep them short and fair.
"""
import datetime, html, json, os

SITE = "https://swipeout.app"
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
TODAY = datetime.date.today().isoformat()
SENTENCE = "Swipeout helps you free up storage on your Windows PC: it finds what's taking up space, biggest first, and you swipe left to delete or right to keep. PC deletes go to the Recycle Bin."
PRICE = "Swiping is free, and so is deleting 1 GB a day with no account. $9.99 once removes the limit."
DOWNLOAD = "https://github.com/smaffan21/swipeout/releases/latest/download/Swipeout.exe"

COMMON_FAQ = [
    ("Is Swipeout free?", PRICE + " The browser version on swipeout.app needs no install."),
    ("Does Swipeout delete files for good?", "Not on your PC. Binned files go to the Windows Recycle Bin, with a 4-second undo first. Space comes back when you empty the bin. Phone deletes over USB are permanent, because phones have no Recycle Bin."),
    ("Can it break Windows?", "Windows, Program Files, ProgramData and drive roots are locked, so they can't be binned."),
]

PAGES = [
  dict(kind="compare", logo="wiztree", slug="wiztree-alternative",
    answer="Use WizTree to see your whole drive as a treemap in seconds. Use Swipeout to go through the biggest files one at a time, preview each, and bin or keep it with one key.",
    rows=[("Whole-drive scan","Y","Y"),("Treemap view","N","Y"),("Preview each file before deleting","Y","N"),("One file at a time, swipe to bin or keep","Y","N"),("Try it in the browser, no install","Y","N"),("Android phones over USB","Y","N"),("Price","Free to 1 GB a day, $9.99 once","Free for personal use")],
    competitor="WizTree",
    title="WizTree alternative that shows each file before you delete it",
    meta="WizTree Alternative for Windows: Swipeout (2026)",
    desc="WizTree draws your disk fast. Swipeout lines up every file biggest first and lets you preview and swipe each one to the Recycle Bin or keep it.",
    intro="WizTree is one of the fastest ways to see what's using a Windows drive: it reads the drive's file table and draws a treemap in seconds. It leaves the deciding to you. Swipeout is built for that second step.",
    them=["Very fast scans of whole drives", "Treemap and sortable file list", "Free for personal use, paid licences for business"],
    us=["Every file biggest first, one at a time, with a preview of images, video, audio, PDFs, text and zips", "Swipe left to the Recycle Bin, right to keep, with a 4-second undo", "System folders locked; Android phones over USB too", "Try it in the browser before downloading"],
    choose_us="you want to go through the big files and decide on each one, with a preview, without hunting through a tree",
    choose_them="you only need a picture of the whole drive, as fast as possible",
    faq=[("Is there a free WizTree alternative?", "Swipeout is free to try in your browser and free to use up to 1 GB of deletes a day. WinDirStat is another free option.")]),
  dict(kind="compare", logo="windirstat", slug="windirstat-alternative",
    answer="WinDirStat shows where space goes with a folder tree and treemap. Swipeout skips the map: it lines up every file biggest first and you decide each one with a preview.",
    rows=[("Free and open source code","Y","Y"),("Treemap view","N","Y"),("Preview each file before deleting","Y","N"),("One file at a time, swipe to bin or keep","Y","N"),("Try it in the browser, no install","Y","N"),("Android phones over USB","Y","N"),("Price","Free to 1 GB a day, $9.99 once","Free")],
    competitor="WinDirStat",
    title="WinDirStat alternative with previews and swipe-to-delete",
    meta="WinDirStat Alternative for Windows 11: Swipeout (2026)",
    desc="WinDirStat shows a treemap of your drive. Swipeout shows every file biggest first with a preview, and you swipe to bin or keep it.",
    intro="WinDirStat is a long-running free, open-source disk usage tool for Windows with a folder tree and a coloured treemap. Swipeout keeps the biggest-first idea and adds a preview and a one-key decision for each item.",
    them=["Free and open source", "Folder tree, file type list and treemap", "Cleanup actions from a menu"],
    us=["Preview every item before deciding", "Left arrow bins it, right arrow keeps it", "Recycle Bin by default, 4-second undo, system folders locked", "Cleans Android phones over USB"],
    choose_us="you'd rather judge files one by one with a preview than read a treemap",
    choose_them="you want a classic free treemap tool",
    faq=[("Does WinDirStat work on Windows 11?", "Yes, and so does Swipeout. Swipeout runs on Windows 10 and 11.")]),
  dict(kind="compare", logo="treesize", slug="treesize-alternative",
    answer="TreeSize is built for detailed reports, and its paid editions for IT teams. Swipeout is for one person clearing their own PC fast: biggest files first, swipe to bin or keep.",
    rows=[("Folder sizes, biggest first","Y","Y"),("Reports, charts and exports","N","Y"),("One file at a time, swipe to bin or keep","Y","N"),("Try it in the browser, no install","Y","N"),("Price","Free to 1 GB a day, $9.99 once","Free edition, paid editions")],
    competitor="TreeSize",
    title="TreeSize alternative for cleaning up, not just reporting",
    meta="TreeSize Alternative for Windows: Swipeout (2026)",
    desc="TreeSize reports folder sizes in depth. Swipeout turns the biggest files into a deck you swipe through: bin or keep, with a preview.",
    intro="TreeSize from JAM Software has a free edition that shows folder sizes in Explorer-style tree, and paid editions with reports and scheduling aimed at IT teams. Swipeout is for one person cleaning their own PC quickly.",
    them=["Free edition plus paid Personal and Professional editions", "Detailed reports, charts and exports", "Built for admins and servers too"],
    us=["Biggest files first, one at a time, with a preview", "Swipe to the Recycle Bin or keep", "No account; the app makes no outside requests", "$9.99 once for unlimited deletes"],
    choose_us="you want to clear space on your own PC in minutes",
    choose_them="you need reports, scheduled scans or server shares",
    faq=[]),
  dict(kind="compare", logo="ccleaner", slug="ccleaner-alternative",
    answer="CCleaner removes junk like caches and temp files automatically. Swipeout finds the big files only you can judge, like old videos and installers, and lets you decide each one.",
    rows=[("Automatic cache and temp cleaning","N","Y"),("Preview each file before deleting","Y","N"),("Registry tools","N","Y"),("Shows your biggest files, one at a time","Y","N"),("Price","Free to 1 GB a day, $9.99 once","Free version, paid plans")],
    competitor="CCleaner",
    title="CCleaner alternative where you see every file you remove",
    meta="CCleaner Alternative: Swipeout, See Every File You Delete (2026)",
    desc="CCleaner cleans caches and temp files automatically. Swipeout shows your biggest files one at a time so you decide what goes, with a preview and the Recycle Bin.",
    intro="CCleaner removes temporary files, browser caches and other junk with a few clicks, with more tools in its paid plans. Big space is often in files only you can judge: old videos, installers, game mods, phone backups. Swipeout is for those.",
    them=["Automatic junk and cache cleaning", "Free version plus paid plans with more tools", "Registry and startup tools"],
    us=["Shows the actual biggest files, with previews", "You decide each one; nothing is removed automatically", "Everything goes to the Recycle Bin first", "One-time $9.99, no subscription"],
    choose_us="you want to find and remove the big files you forgot about",
    choose_them="you want automatic cache and temp cleaning",
    faq=[("Is Swipeout a registry cleaner?", "No. It only shows files and folders and moves the ones you choose to the Recycle Bin.")]),
  dict(kind="compare", logo="swipesort", slug="swipesort-alternative",
    answer="Both let you swipe through files with a preview and send deletes to the Recycle Bin. SwipeSort goes through a folder you open. Swipeout weighs every subfolder first and puts the biggest files at the front, and it also runs in the browser and cleans Android phones.",
    rows=[("Swipe left to delete, right to keep","Y","Y"),("Preview each file first","Y","Y"),("Deletes go to the Recycle Bin","Y","Y"),("Weighs folders and shows the biggest files first","Y","Not listed"),("Try it in the browser, no install","Y","N"),("Android phones over USB","Y","Not listed"),("Skip a file and decide at the end","N","Y"),("Microsoft Store listing","N","Y"),("Price","Free to 1 GB a day, $9.99 once","See its Store page")],
    competitor="SwipeSort",
    title="SwipeSort alternative that starts with your biggest files",
    meta="SwipeSort Alternative: Swipeout, Swipe to Clean Your PC (2026)",
    desc="SwipeSort and Swipeout both let you swipe files to the Recycle Bin. Swipeout weighs every folder and shows the biggest files first, in the browser or as a Windows app.",
    intro="SwipeSort is a Microsoft Store app that shows a folder's files one at a time with a large preview: swipe right to keep, left to delete, up to skip. Swipeout uses the same gesture but is built around freeing up space, so it weighs everything first and starts with what's biggest.",
    them=["Swipe right to keep, left to delete, up to skip, with a summary at the end", "Large previews of photos, videos, audio, PDFs and text", "Installs from the Microsoft Store; works offline with no account"],
    us=["Weighs every subfolder and lines up files biggest first, so the first swipes free the most space", "Swipe through whole folders too", "Browser version on swipeout.app, nothing to install", "Cleans Android phones over USB, hidden thumbnail folders included"],
    choose_us="your goal is getting space back fast, or you want to try it in the browser first",
    choose_them="you want to tidy one folder at a time and prefer installing from the Microsoft Store",
    faq=[("Is there a Tinder-style file cleaner for Windows?", "Yes. Swipeout and SwipeSort both show files one at a time: swipe left to delete, right to keep. Swipeout puts the biggest files first and also runs in the browser.")]),
  dict(kind="learn", slug="free-up-disk-space-windows-11",
    answer="Empty the Recycle Bin, run Storage Sense, then remove the biggest files you don't need. Most of the space is usually in a handful of large files.",
    title="How to free up disk space on Windows 11",
    meta="How to Free Up Disk Space on Windows 11 (2026 Guide)",
    desc="Five steps to get space back on a full C: drive in Windows 11: Storage Sense, the Recycle Bin, Downloads, big files and old phone backups.",
    intro="When Windows says the C: drive is full, most of the space is usually in a few big files. Work through these in order; the first two take a minute.",
    steps=[("Empty the Recycle Bin", "Files you delete stay there and keep using space. Right-click the Recycle Bin on the desktop and choose Empty Recycle Bin."),
           ("Run Storage Sense", "Open Settings > System > Storage and turn on Storage Sense, or click Temporary files to remove update leftovers and caches."),
           ("Clear out Downloads", "Old installers, zips and videos pile up here. Sort by size and remove what you don't need."),
           ("Find the biggest files anywhere", "Explorer doesn't show folder sizes, so big folders hide. A tool like Swipeout lists every file biggest first with a preview, so you can bin or keep each one."),
           ("Move or remove old phone backups and videos", "Phone backups and screen recordings are often several gigabytes each. Keep them on an external drive or cloud storage instead.")]),
  dict(kind="learn", slug="find-large-files-windows",
    answer="Search This PC for size:gigantic to find files over 4 GB, or use a tool that weighs every folder and lists the biggest files first.",
    title="How to find large files on Windows 10 and 11",
    meta="How to Find Large Files on Windows 10 and 11 (Fast)",
    desc="Find the biggest files on your PC with Explorer's size filter, or see every file biggest first with previews in Swipeout.",
    intro="Windows can find big files, but it won't add up folders for you. Here are three ways, from built-in to fastest.",
    steps=[("Use Explorer's size filter", "Open This PC, click the search box and type size:gigantic (over 4 GB) or size:huge (1 to 4 GB). Searching a whole drive can be slow."),
           ("Sort a folder by size", "In Details view, click the Size column. This only sorts files; folders show no size."),
           ("See every file biggest first", "Open swipeout.app, click Try it on a folder of yours and pick a folder. It weighs every subfolder and shows the biggest files first with a preview. For a whole drive, use the Windows app.")]),
  dict(kind="learn", slug="clean-android-phone-storage-from-pc",
    answer="Connect the phone in File Transfer mode, then look for big videos and the hidden DCIM\\.thumbnails folder. Deletes on a phone are permanent, so check before removing.",
    title="How to clean your Android phone's storage from your PC",
    meta="Clean Android Phone Storage from a Windows PC over USB",
    desc="Plug your Android phone into a Windows PC and find what fills it, including the hidden .thumbnails folder, then delete it on a big screen.",
    intro="Phones hide space in folders you rarely see, like the .thumbnails cache inside DCIM. A PC makes them easier to find.",
    steps=[("Connect over USB and choose File Transfer", "Unlock the phone, plug it in and pick File Transfer (MTP) in the USB notification."),
           ("Look for hidden folders", "Explorer hides folders that start with a dot. DCIM\\.thumbnails can hold gigabytes of thumbnails your gallery recreates when needed."),
           ("Go through the biggest files", "The Swipeout Windows app lists the phone's files biggest first, hidden folders included, with previews. Phone deletes are permanent, so it gives you 4 seconds to undo each one.")]),
  dict(kind="learn", slug="swipe-to-delete-files-windows",
    answer="Open swipeout.app in Chrome or Edge, pick a folder, and swipe: left deletes, right keeps. For the whole C: drive, with deletes going to the Recycle Bin, use the free Windows app.",
    title="How to swipe through files on your PC, Tinder-style",
    meta="Tinder for Files: Swipe to Delete Files on Windows (2026)",
    desc="Clean up a Windows PC the way photo cleaner apps clean a phone: one file at a time, swipe left to delete and right to keep, biggest files first.",
    intro="Swipe cleaner apps made phone camera rolls easy to clear: one photo at a time, left to delete, right to keep. The same works on a PC, and it's faster when the biggest files come first.",
    steps=[("Open swipeout.app in Chrome or Edge", "Nothing to install. Click Try it on a folder of yours. Firefox and Safari can't open local folders yet."),
           ("Pick a folder", "Swipeout weighs every subfolder and lines up the files biggest first, with a preview of images, video, audio, PDFs and text. Nothing leaves your PC."),
           ("Swipe or use the arrow keys", "Left marks a file to delete, right keeps it. Switch to Folders to judge whole folders at once."),
           ("Press Delete when you're done", "Nothing is removed until you confirm. Browsers can't use the Recycle Bin, so these deletes are permanent; the first 1 GB each day is free."),
           ("Use the Windows app for the whole drive", "The app scans all of C:, sends deletes to the Recycle Bin with a 4-second undo, locks system folders and cleans Android phones over USB.")]),
  dict(kind="learn", slug="clean-up-photos-on-pc",
    answer="Point a swipe cleaner at your Pictures folder: big videos and duplicates show up first, and you decide each one with a preview instead of reading file names.",
    title="How to clean up photos and videos on your PC fast",
    meta="Clean Up Photos and Videos on a Windows PC, Fast (2026)",
    desc="Years of phone imports pile up in Pictures and Videos. Here's how to find the biggest ones and decide on each with a preview, in minutes.",
    intro="Photo folders on a PC grow from every phone import and WhatsApp backup. Videos take most of the space, so start with them.",
    steps=[("Start with Videos and Pictures", "Phone videos run to hundreds of megabytes each. Screen recordings and old imports are the usual suspects."),
           ("Sort biggest first", "Explorer sorts files by size but won't add up folders. Swipeout weighs every subfolder and shows the biggest files first."),
           ("Decide with a preview, not a file name", "IMG_4821.jpg tells you nothing. Swipeout shows each photo or plays each video, and you swipe left to delete or right to keep."),
           ("Check your phone too", "Plug in an Android phone and the Swipeout app finds big videos and the hidden DCIM\\.thumbnails cache. Phone deletes are permanent, so you get 4 seconds to undo."),
           ("Empty the Recycle Bin", "Space only comes back once the bin is emptied. Swipeout reminds you when you're done.")]),
]

def esc(s): return html.escape(s, quote=True)

def page_html(p):
    url = f"{SITE}/{p['kind']}/{p['slug']}/"
    faq = p.get("faq", []) + COMMON_FAQ
    crumb = "Compare" if p["kind"] == "compare" else "Guides"
    ld = {"@context": "https://schema.org", "@graph": [
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Swipeout", "item": SITE + "/"},
            {"@type": "ListItem", "position": 2, "name": crumb, "item": f"{SITE}/{p['kind']}/"},
            {"@type": "ListItem", "position": 3, "name": p["title"], "item": url}]},
        {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]},
    ]}
    def cell(v):
        if v == "Y": return '<td class="yes"><span aria-hidden="true">✓</span><span class="sr-only">Yes</span></td>'
        if v == "N": return '<td class="no"><span aria-hidden="true">✕</span><span class="sr-only">No</span></td>'
        return f"<td>{esc(v)}</td>"
    if p["kind"] == "learn":
        ld["@graph"].append({"@type": "HowTo", "name": p["title"], "step": [{"@type": "HowToStep", "name": n, "text": t} for n, t in p["steps"]]})
        body = "<ol class=\"seo-steps\">" + "".join(f"<li><b>{esc(n)}</b><span>{esc(t)}</span></li>" for n, t in p["steps"]) + "</ol>"
        head = ""
    else:
        c = esc(p["competitor"])
        head = (f'<div class="seo-vs"><img src="/assets/logos/swipeout.png" width="64" height="64" alt="Swipeout logo">'
                f'<span>vs</span><img src="/assets/logos/{p["logo"]}.png" width="64" height="64" alt="{c} logo"></div>')
        rows = "".join(f"<tr><th scope=\"row\">{esc(f)}</th>{cell(u)}{cell(t)}</tr>" for f, u, t in p["rows"])
        body = (f'<div class="table-wrap seo-table"><table><thead><tr><th scope="col"><span class="sr-only">Feature</span></th>'
                f'<th scope="col" class="us"><img src="/assets/logos/swipeout.png" width="28" height="28" alt="">Swipeout</th>'
                f'<th scope="col"><img src="/assets/logos/{p["logo"]}.png" width="28" height="28" alt="">{c}</th></tr></thead><tbody>{rows}</tbody></table></div>'
                f'<div class="seo-pick"><div class="pick-us"><b>Choose Swipeout if</b> {esc(p["choose_us"])}.</div>'
                f'<div class="pick-them"><b>Choose {c} if</b> {esc(p["choose_them"])}.</div></div>'
                f'<h2>What {c} does well</h2><ul class="seo-list">' + "".join(f"<li>{esc(x)}</li>" for x in p["them"]) + "</ul>")
    answer = f'<div class="seo-answer"><span>The short answer</span><p>{esc(p["answer"])}</p></div>'
    related = "".join(f"<li><a href=\"/{q['kind']}/{q['slug']}/\">{esc(q['title'])}</a></li>" for q in PAGES if q is not p)
    faqs = "".join(f"<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>" for q, a in faq)
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(p['meta'])}</title>
<meta name="description" content="{esc(p['desc'])}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="{url}">
<meta property="og:title" content="{esc(p['meta'])}">
<meta property="og:description" content="{esc(p['desc'])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/media/OGIMAGE">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/site.css">
<script src="/analytics.js" defer></script>
<script type="application/ld+json">{json.dumps(ld)}</script>
</head>
<body>
<header class="bar">
  <a class="wordmark" href="/" aria-label="Swipeout home">SWIPEOUT<span>/</span></a>
  <a class="btn btn-ink btn-small" href="/" data-cta="seo_try">Try it free</a>
</header>
<main><article class="thanks seo">
  <p class="fine"><a href="/">Swipeout</a> / {crumb}</p>
  {head}
  <h1>{esc(p['title'])}</h1>
  {answer}
  <p class="lead">{esc(p['intro'])}</p>
  {body}
  <div class="seo-about"><img src="/assets/logos/swipeout.png" width="56" height="56" alt=""><p>{esc(SENTENCE)} {esc(PRICE)}</p></div>
  <p class="seo-cta"><a class="btn" href="/" data-cta="seo_try_{p['slug']}">Try it in your browser</a> <a class="link-btn" href="{DOWNLOAD}" data-cta="seo_download_{p['slug']}"><svg class="win" viewBox="0 0 16 16" aria-hidden="true"><path d="M0 0h7.6v7.6H0zM8.4 0H16v7.6H8.4zM0 8.4h7.6V16H0zM8.4 8.4H16V16H8.4z"/></svg>Download for Windows</a></p>
  <h2>Questions</h2>
  <div class="faq-list">{faqs}</div>
  <h2>Related</h2>
  <ul class="seo-related">{related}</ul>
</article></main>
</body>
</html>
"""

def index_html(kind, title, desc):
    items = "".join(f"<li><a href=\"/{q['kind']}/{q['slug']}/\">{esc(q['title'])}</a><br><span class=\"fine\">{esc(q['desc'])}</span></li>" for q in PAGES if q["kind"] == kind)
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)} | Swipeout</title><meta name="description" content="{esc(desc)}"><link rel="canonical" href="{SITE}/{kind}/">
<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/site.css"><script src="/analytics.js" defer></script></head>
<body><header class="bar"><a class="wordmark" href="/" aria-label="Swipeout home">SWIPEOUT<span>/</span></a><a class="btn btn-ink btn-small" href="/">Try it free</a></header>
<main><section class="thanks seo"><h1>{esc(title)}</h1><p class="lead">{esc(desc)}</p><ul class="seo-related">{items}</ul></section></main></body></html>
"""

def main():
    og = next(f for f in sorted(os.listdir(os.path.join(ROOT, "media")), reverse=True) if f.startswith("social-preview"))
    urls = [SITE + "/"]
    for p in PAGES:
        d = os.path.join(ROOT, p["kind"], p["slug"]); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, "index.html"), "w", encoding="utf-8", newline="\n").write(page_html(p).replace("OGIMAGE", og))
        urls.append(f"{SITE}/{p['kind']}/{p['slug']}/")
    for kind, t, ds in [("compare", "Swipeout compared", "How Swipeout compares with WizTree, WinDirStat, TreeSize, CCleaner and SwipeSort."),
                        ("learn", "Guides", "Short guides to getting disk space back on Windows and Android, and swiping through files Tinder-style.")]:
        open(os.path.join(ROOT, kind, "index.html"), "w", encoding="utf-8", newline="\n").write(index_html(kind, t, ds))
        urls.append(f"{SITE}/{kind}/")
    sm = "".join(f"<url><loc>{u}</loc><lastmod>{TODAY}</lastmod></url>" for u in urls)
    open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n").write(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{sm}</urlset>\n')
    llms = [f"# Swipeout", "", f"> {SENTENCE}", "", f"- Price: {PRICE}", "- Platforms: Windows 10 and 11 app; browser version in Chrome and Edge on swipeout.app",
            "- Safety: PC deletes go to the Recycle Bin with a 4-second undo; Windows, Program Files and drive roots are locked",
            "- Privacy: no account; the app makes no outside requests; the browser version uploads nothing",
            "- Also cleans Android phones over USB, hidden thumbnail folders included", f"- Download: {DOWNLOAD}",
            "- Source: https://github.com/smaffan21/swipeout (MIT)", "- Support: hello@swipeout.app", "", "## Pages", ""]
    llms += [f"- [{p['title']}]({SITE}/{p['kind']}/{p['slug']}/): {p['desc']}" for p in PAGES]
    open(os.path.join(ROOT, "llms.txt"), "w", encoding="utf-8", newline="\n").write("\n".join(llms) + "\n")
    print(f"{len(PAGES)} pages, {len(urls)} sitemap URLs, og image {og}")

main()
