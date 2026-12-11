# Swipeout launch posts

Rewritten 11 December 2026 to match the site copy: lead with getting storage back, make the swipe the fun part, then reassure on safety. Pricing: 1 GB of deletes free a day, $9.99 once for no limit. Affan posts everything; nothing here has been posted.

Rules for every post:
- Lead with the outcome: your storage back. The swipe is how, "biggest first" is why it's quick.
- Real numbers only. No downloads, users or reviews until there are real ones.
- Point to swipeout.app first (free, nothing to install). The download is the second step.
- Say the price plainly once.
- Stay in the comments for the first hour.

When the site copy changes, update this file in the same change.

## Where to post, in order

| # | Where | Why | Notes |
| --- | --- | --- | --- |
| 1 | **X** (@smaffan21) | Your audience; launches with the link do about 1.9x better in the corpus | Post below. Video from `docs/swipeout-demo.mp4` or a fresh 20 s recording on swipeout.app |
| 2 | **Show HN** | Developers who like local tools; "something people can try" fits the browser version | Account must be allowed to post Show HN (news.ycombinator.com/showlim). Submit the site URL. Weekday morning US time |
| 3 | **Product Hunt** | Early adopters, a lasting page and backlink | Schedule for a quiet day (weekend). Gallery images and the video |
| 4 | **r/SideProject** | Makers, accepts paid projects | Ask for feedback |
| 5 | **r/coolgithubprojects** | The repo is MIT | Link the GitHub repo, first comment explains the tech |
| 6 | **Indie Hackers** | Makers; product page plus a post | Product page with the $9.99 price, then a short launch post |
| 7 | **LinkedIn** | Professionals with full work laptops | Personal post, plain story |
| 8 | **Directories** (one pass, 30 min): AlternativeTo, Uneed, Peerlist Launchpad, Fazier, BetaList, SaaSHub | Long-tail search traffic and backlinks | List as an alternative to WizTree, WinDirStat, TreeSize, CCleaner. Reuse the short description below |
| 9 | **r/WindowsApps** | Windows users | Read the sidebar first; skip if paid apps aren't allowed |

Skip: r/software and r/freeware (paywalls and non-free apps aren't allowed), r/Windows, r/Windows11, r/pcmasterrace, r/techsupport, r/DataHoarder, r/opensource (self-promotion bans or mod permission needed).

Suggested week: X and r/coolgithubprojects on day 1, Show HN on day 2, r/SideProject and Indie Hackers on day 3, LinkedIn on day 4, directories whenever, Product Hunt on the first weekend.

## Reusable copy

Headline:

```
Swipe your PC clean
```

One line:

```
Running out of storage? Swipeout finds what's filling your PC and you swipe it clean: left to delete, right to keep.
```

Short description (directories, under 300 characters):

```
Running out of storage? Swipeout finds what's filling your Windows PC and shows it one thing at a time, biggest space-wasters first. Swipe left to delete, right to keep. Free to try in your browser at swipeout.app. 1 GB of deletes a day free, $9.99 once for no limit.
```

Facts you can use anywhere:
- The biggest space-wasters come first, so a few swipes free up real space
- See each photo, video or document before you decide
- PC deletes go to the Recycle Bin, with a 4-second undo; Windows and Program Files are locked
- Cleans Android phones over USB too, hidden thumbnail folders included (phone deletes are permanent)
- Browser version: Chrome or Edge, folders you pick, nothing uploaded
- No account. The key is checked on your PC; the app makes no outside requests
- Open source (MIT): github.com/smaffan21/swipeout

## 1. X

Main post (link in the post, as launches do better that way). Media: the swipe video.

```
My laptop kept running out of storage, and Windows won't tell you what's filling it.

So I built Swipeout. It finds what's eating your space and you swipe: left to delete, right to keep. Biggest first, so it's quick.

Try it free in your browser:
swipeout.app
```

One reply, only if people ask about price or safety:

```
1 GB of deletes a day is free, no account. $9.99 once removes the limit.

Everything goes to the Recycle Bin first, and Windows folders are locked, so nothing goes by accident.
```

Later standalone posts (each its own post with its own image, not replies):
- **Your own number:** after you clean your own laptop, post the before and after storage bar with one line: "My C: drive had [N] GB free. 10 minutes of swiping later: [M] GB." Real numbers only.
- **The phone angle:** "Android phones hide gigabytes of thumbnails in a folder you can't see." Screenshot of that folder in Swipeout with its real size from your own phone.

## 2. Show HN

URL: `https://swipeout.app`

Title:

```
Show HN: Swipeout, swipe your PC clean, biggest space-wasters first
```

First comment:

```
I built this because my laptop kept running out of storage and Windows won't tell you which folder is the problem. Disk analyzers like WizTree draw a map of the disk and leave the digging to you. Swipeout hands you one thing at a time, biggest first, with a preview: left arrow deletes, right keeps.

You can try it in the browser without installing anything. It uses the File System Access API in Chrome and Edge, reads the folder you pick and uploads nothing. Chrome blocks Downloads, Desktop and AppData themselves, so the Windows app is the full version.

How the app works:
- A Python stdlib server bound to 127.0.0.1 serves a static page. It checks the Host header and needs a custom header on POSTs, so other sites can't drive it.
- Deletes use SHFileOperationW with FOF_ALLOWUNDO, so they go to the Recycle Bin. System paths and drive roots are refused.
- Android phones are read over MTP through the Windows Portable Devices API.
- No outside requests. The license key is an Ed25519 signature checked offline.

Pricing: 1 GB of deletes a day is free with no account, $9.99 once removes the limit. The code is MIT on GitHub. The exe isn't code-signed yet, so SmartScreen warns on first run.

I'd like feedback on the swipe flow, and on what would make you trust a tool like this with a real drive.
```

## 3. Product Hunt

Name: `Swipeout`

Tagline (60 characters):

```
Running out of storage? Swipe your PC clean
```

Description (keep it short; the form has a limit):

```
Swipeout finds what's filling your Windows PC and shows it one thing at a time, biggest first. Swipe left to delete, right to keep. Free to try in your browser. 1 GB of deletes a day free, $9.99 once for no limit.
```

Maker comment:

```
I made Swipeout because my laptop kept running out of storage, and Windows won't tell you what's filling it.

Instead of a chart of your disk, you get one thing at a time, biggest space-wasters first, and you just decide. Everything goes to the Recycle Bin first and system folders are locked, so nothing goes by accident.

Try it free in your browser at swipeout.app. I'd love to hear how much space you got back.
```

Gallery: the social preview (`site/media/social-preview-3.png`), `site/media/shot-work.jpg`, `shot-start.jpg`, the demo video.

## 4. r/SideProject

Title:

```
Swipeout - I made a Tinder-style swipe cleaner to get your PC storage back
```

Body:

```
My laptop kept running out of storage and Windows won't tell you what's filling it, so I built Swipeout. It finds what's eating your space and shows it one thing at a time, biggest first, with a preview. Swipe left to delete, right to keep.

- Try it free in your browser at swipeout.app (Chrome or Edge, nothing uploaded)
- Windows app for the whole C: drive, plus Android phones over USB
- Everything goes to the Recycle Bin first, system folders are locked
- 1 GB of deletes free a day, $9.99 once for no limit
- Open source: github.com/smaffan21/swipeout

What would stop you from trusting it with your own drive?
```

## 5. r/coolgithubprojects

Link: `https://github.com/smaffan21/swipeout`

Title:

```
Swipeout: swipe your PC clean, biggest space-wasters first (Python, MIT)
```

First comment:

```
I made this to get storage back on my own laptop. It's a Python stdlib HTTP server on 127.0.0.1 with a plain HTML/JS front end. Deletes go through SHFileOperation with FOF_ALLOWUNDO so they land in the Recycle Bin, and phones are read over the Windows Portable Devices API. The server rejects foreign Host headers and POSTs without its own header, so other pages can't drive it.

There's also a browser version on swipeout.app built on the File System Access API. Official builds have a daily free allowance and a one-time key; the code is MIT.
```

## 6. Indie Hackers

Product page: name, the one line, swipeout.app, price $9.99 one-time.

Post title:

```
Launched Swipeout: swipe your PC clean, free in the browser, $9.99 once
```

Post body:

```
Swipeout helps you get storage back on a Windows PC. It finds what's filling it, biggest first, and you swipe left to delete or right to keep.

How I set it up:
- The browser version on swipeout.app is the free try. No signup, nothing uploaded.
- 1 GB of deletes a day is free on any device, with no account, the way free web converters cap daily use.
- $9.99 once removes the limit. Polar handles checkout; the key is signed and checked offline, so the app never phones home.

I'll post real numbers here once there are some. Happy to answer anything about the setup.
```

## 7. LinkedIn

```
My laptop kept running out of storage, and Windows won't tell you what's filling it.

So I built Swipeout. It finds what's eating your space and shows it to you one thing at a time, biggest first. Swipe left to delete, right to keep. A few swipes free up real space.

Try it free in your browser, nothing to install: swipeout.app

It also cleans Android phones over USB, including the hidden thumbnail folders that quietly take gigabytes.
```

Media: the swipe video.
