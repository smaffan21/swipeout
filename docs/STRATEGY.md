# Swipeout: market analysis and launch plan

Research done 8 November 2026 on X (logged-in Chrome via Playwright), Firecrawl and DataForSEO (the notch-new account). Numbers are as seen that day.

## Status on 8 November

- Repo `smaffan21/swipeout`: public, MIT, 0 stars, no release.
- GitHub traffic, 25 Oct to 7 Nov: 7 views from 1 unique visitor (the owner), 71 clones from 40 uniques. With one viewer, the clones are almost certainly bots and mirrors. Nobody has found the project yet.
- `dist/Swipeout.exe` (25 MB, PyInstaller one-file) builds with `build.bat`. It is unsigned, so Windows SmartScreen warns on first run.
- The README's only install route was Python plus `git clone`, which rules out most people with a full C: drive.
- The app loaded fonts from Google Fonts, the one outside request the privacy section admitted to.

## Demand (US Google, monthly)

| Search | Volume | Cost per click |
| --- | --- | --- |
| ccleaner | 60,500 | $0.48 |
| windirstat | 49,500 | $2.22 |
| wiztree | 40,500 | $2.63 |
| treesize | 22,200 | $3.70 |
| disk cleanup | 9,900 | $3.49 |
| pc cleaner | 3,600 | $5.43 |
| windows disk space analyzer | 2,900 | $10.68 |
| duplicate file finder | 2,400 | $4.26 |
| disk space analyzer | 1,900 | $11.87 |
| ccleaner alternative | 880 | $4.41 |
| storage cleaner | 880 | $3.76 |
| c drive full | 480 | $0.05 |
| folder size windows | 320 | - |
| swipe cleaner | 260 | $1.45 |
| large file finder | 210 | $3.04 |
| android storage full | 110 | $3.38 |
| free up disk space windows | 110 | $0.07 |
| swipe to delete photos | 70 | $7.18 |

Reading:
- The big searches are brand names of free tools (WinDirStat, WizTree, TreeSize). SEO can target "X alternative" and the problem searches, but it will be slow traffic.
- "disk space analyzer" at $10 to $12 a click shows paying intent for the category.
- "swipe cleaner" is small on Google; the swipe idea spreads through social video, not search.

## Competitors

| Product | Platform | Price | Notes |
| --- | --- | --- | --- |
| WizTree | Windows | Free personal, enterprise from $750 | Fastest scanner, treemap, no previews |
| WinDirStat | Windows | Free, open source | Old UI |
| TreeSize | Windows | Free; Personal $25.20/yr; Pro from $49/yr | Enterprise-leaning |
| DiskBuddy (diskbuddy.com) | Mac, now Windows | $9 once at launch, $49 after 400 copies, no free tier | Launched 5 Sep 2026 by @hii_mohit; $500 in 3 days; he asked about $3,500 for it and lists it as acquired |
| Cleanly (getcleanly.vercel.app) | Mac, Windows | Free, open source, tips | Launched 29 Oct as a "reverse-engineered CleanMyMac/CCleaner"; launch post 170k views, 1.3k likes |
| DiskSizer (disksizer.whhite.com) | Windows | Free, public source, no licence yet | Closest to Swipeout: big files plus preview before deleting. Launch post had 22 views |
| Kudu | Win, Mac, Linux | Free, open source | Cleaner plus malware scan; @tom_doerr post 1k likes |
| Disk Cleaner (pixlstudio.dev) | Mac, Windows | $29 once, 7-day trial | For developers: build artifacts, Docker, caches |
| Swipe Photos, Sweepr | iPhone | Subscription apps | "Tinder for your camera roll"; phone only |

What nobody else does:
- One-at-a-time swipe review of PC files with previews. The swipe pattern is a current trend on phones (Swipe Photos, Sweepr, "Tinder for your camera roll") and has no Windows version.
- Cleaning an Android phone from the PC over USB, hidden thumbnail caches included.

The weak point: free open-source cleaners are launching weekly, so "free and open source" alone is not a hook any more.

## Pricing evidence

- DiskBuddy: $9 one-time, $500 in its first 3 days, then sold.
- NotchOwl (@AdityaShips, Mac): one-time pricing, 50 sales and $250 in 16 days, about 10% of downloads paid, about 1% of site visitors paid.
- Disk Cleaner: $29 one-time.
- Marc Lou, "32 Principles of a Viral Product" (12 Jun 2026, 4.6k likes, 1.4M views): no free plan, hard paywall, no subscription ("one-time payments are 10x easier to sell"), let people try before they pay, be more expensive than competitors, compare yourself to competitors in a table, show the product before explaining it, one call to action.
- Marc Lou, 17 Feb 2026: remove the free plan, $9 not $10, three tiers.
- Ernesto Lopez, "I built 10 apps in 10 months and make $800,000/yr" (22 Jan 2026, 12k likes, 7.4M views): copy the onboarding structure and pricing of competitors making $10k a month or more, hard paywall, marketing through UGC creators ($15 a video plus view bonuses), influencers at $1 CPM, faceless slideshow accounts posting 3 to 5 times a day, and founder-led content.
- levelsio: repeatedly pushes free open-source software and cancelling SaaS subscriptions; his audience rewards "free, open source, runs locally".

Decision (8 November 2026; the owner asked for whatever is best for him):
- Launch free. The exe is unsigned, so SmartScreen warns on every download, and charging for a file Windows calls unsafe would lose most buyers and the X launch reach that free tools get.
- The repo stays MIT and free. It is already public, and it is the marketing on X and GitHub.
- Phase 4 adds a signed one-click build sold on the website, one-time, around $9 to $12, once the free launch shows demand. Someone with a full C: drive will not install Python; the paid signed build is the product for them.
- No subscription and no account.

## Free open-source launch playbook (0xMovez)

From "How I reverse-engineered 10 paid apps" (6 Nov 2026, 144k views): 10 free open-source desktop apps, 13,000 downloads, about 850 stars in 18 days.
- DuoDesk's own landing page sent 977 views to the repo, more than X did.
- DuoDesk sat at 5 stars for a day, then reached 210 within 48 hours of the launch post.
- Peak day: 2,151 repo views (Cleanly, 30 Oct), 29 stars in one hour.
- Repo aggregators picked the projects up without being asked.
- Setup per app: landing page with an OS-aware download button pointing at `releases/latest/download/<asset>`, version-less asset names, an FAQ answering "why does my computer warn me on first launch?", cookieless analytics (views, clicks, downloads, by OS), tips and feedback.
- Launch post: every step is a real event, real bugs included; demo video; lists written with plain symbols because Markdown breaks on X.

## Can it run online?

Partly. Chrome and Edge let a page open a folder the user picks, read file sizes and delete entries (File System Access API). Limits:
- deletes are permanent, there is no Recycle Bin
- the browser refuses system folders and whole drives
- no phones over USB
- Firefox and Safari do not support it

So the browser version is a try-it demo on the landing page (point it at Downloads, swipe a few files), with the download as the next step. It cannot replace the desktop app.

## Accounts worth following

| Account | Why |
| --- | --- |
| @ErnestoSOFTWARE | B2C apps at $800k/yr; paywall, onboarding and TikTok UGC playbook |
| @marclou | One-time pricing, no free plan, landing page rules |
| @levelsio | Free and open-source audience, anti-subscription |
| @hii_mohit | DiskBuddy (sold), NotchBuddy, Homy ($3.7k in 30 days): Mac utilities with one-time pricing |
| @AdityaShips | NotchOwl conversion numbers |
| @0xMovez, @0xCodez | Free open-source desktop launches with numbers |
| @alexcooldev | Mobile paywalls ($7.99 a week, $29.99 a year) |
| @egebese | Sold a video-file app at $1.5k MRR |
| @tdinh_me | Open-source side projects alongside paid products |
| @yohakujpn | Swipe Photos, the phone version of the swipe idea |
| @ptremblay | Disk Cleaner, $29 one-time |

## Plan

Status, 8 November 2026:
- Phase 1: fonts bundled, packaging committed, README download-first. Waiting on the owner to push and publish the v0.1.0 release.
- Phase 2: site built in `site/` and passing the taste inspector at 1440, 768 and 390px. Not deployed; `swipeout.app`, `getswipeout.com` and `tryswipeout.com` were unregistered on 8 November (RDAP), `swipeout.com` is taken. Analytics not added yet.
- Phase 3: the browser demo is in the hero ("Try it on a folder of yours"). It is read-only: binning only adds up what would be freed.

### Phase 1: GitHub ready
- Bundle the fonts locally so nothing leaves the PC.
- Commit the packaging changes (frozen-app static path, port check, console title, favicon, icon script, `build.bat`).
- README: download first, SmartScreen note, Python route second.
- Version-less release asset `Swipeout.exe`, so `releases/latest/download/Swipeout.exe` always works.
- Cut v0.1.0 on GitHub with the exe attached and a social preview image.

### Phase 2: website
- One page on a real domain, in the app's own look (bone paper, ink, red and green, Big Shoulders Display).
- Hero: the swipe demo. One Download button. A comparison table against WizTree, WinDirStat, TreeSize and Cleanly. Privacy, FAQ (SmartScreen, phones, Recycle Bin).
- Cookieless counts of views and download clicks.
- Hosted on Cloudflare.

### Phase 3: try it in the browser
- On the site: pick a folder, see it biggest first, swipe. Chrome and Edge only, with a clear permanent-delete warning and a "Keep" default.

### Phase 4: paid build
- Code signing (Azure Trusted Signing or similar) so SmartScreen stops warning.
- One-time checkout (Polar, as used for Notch) for the signed installer; the repo stays MIT.
- Comparison and "alternative" SEO pages: WizTree alternative, WinDirStat alternative, show folder size in Windows 11, C drive full.

### Phase 5: marketing on X
- Launch post with the demo video and real numbers; follow-ups built from real events.
- Short swipe videos ("40 GB gone in 2 minutes") for X, TikTok and Shorts.
- Show HN, Reddit (r/Windows11, r/pcmasterrace, r/DataHoarder), Product Hunt, AlternativeTo listing, repo-roundup accounts.

## Decision, 27 November 2026: pay to delete

The owner chose paid users over a free launch ("this is going to scale really fast"). This replaces "Launch free" and the Phase 4 paid build above.

- Weighing and swiping are free. Deleting is free up to 1 GB (the owner tried 200 MB and settled on 1 GB), then $9.99 once, not a subscription. The paywall shows at the moment of deleting, with the size the user is about to free.
- One key unlocks the Windows app and the browser version. Keys are Ed25519-signed by the site Worker after a paid Polar checkout and checked offline, so the app still makes no outside requests.
- The browser version on the site now really deletes (permanent, no Recycle Bin), after the user presses Delete and confirms, within the same allowance. It can't open Downloads, Desktop or Documents themselves, or AppData at all (Chromium's blocked-path list), so the Windows app stays the full product.
- The repo stays MIT. Building from source and editing the allowance is possible; the paying audience is people who download the exe.

Why, from research on 27 November (third-party estimates, not reported figures):
- Swipe photo cleaners on iPhone (Swipewipe) are estimated at $400k to $2.5M a month; small copies earn almost nothing (SwipePhotos $661 in 28 days). Universal TV remote apps, another free utility with a paywall, are estimated at $100k to $250k a month. The common pattern: free scan, paywall at the payoff.
- CleanMyMac is about $40 a year or $120 once; TreeSize $25 a year; DiskBuddy sold at $9 once.

Trade-offs accepted:
- r/software rule 5 (no paywall) and other free-software channels in LAUNCH.md may refuse or limit the post. Lead with the free swiping and the MIT repo.
- The unsigned exe still triggers SmartScreen. The Microsoft Store listing (LAUNCH.md) remains the way to remove that warning; it should carry the same pay-to-delete model rather than a separate $8.99 price.

Still to do before charging: Polar account and a $9.99 product with success URL `https://swipeout.app/thanks?checkout_id={CHECKOUT_ID}`, Worker secrets `POLAR_ACCESS_TOKEN` and `LICENSE_PRIVATE_JWK`, the `POLAR_CHECKOUT_URL` var, the domain, and a deploy.

Update, 6 December 2026: the free allowance is **1 GB a day per device**, no account, like free web converters (ytmp3-style sites) that cap daily use. It resets at local midnight; the app keeps the count in `%LOCALAPPDATA%\Swipeout\state.json`, the browser in localStorage. The $9.99 key removes the limit. After the first PC delete the app now says binned files still use space and highlights Empty bin, so "freed" matches what the drive shows.

Update, 11 December 2026: SEO on swipeout.app copied from Notch and Socia, kept small: four comparison pages (WizTree, WinDirStat, TreeSize, CCleaner alternatives), three guides (free up disk space on Windows 11, find large files, clean an Android phone from a PC), SoftwareApplication, FAQ, HowTo and breadcrumb structured data, sitemap, robots.txt with the AI content signal, llms.txt, a 404 page and IndexNow. Search Console and Bing Webmaster verification still need the owner. Launch posts for the paid version are in [LAUNCH-POSTS.md](LAUNCH-POSTS.md).

Update, 11 December 2026: site copy now leads with the outcome (free up storage) instead of the mechanism (folder sizes, biggest first), following the best sellers: CleanMyMac and Avast promise a cleaner, faster PC and free space, Swipewipe sells the swipe as fun ("Right to keep. Left to let go.") and reassures ("Nothing is deleted until you confirm"). Headline: "Swipe your PC clean". "Biggest first" is explained as why a few swipes free real space.

## Update, 13 December 2026: cookies with consent

Website analytics move from cookieless-only to a cookie banner. Visitors who accept get a first-party cookie, so return visits, autocapture, heatmaps and session recordings work; visitors who decline or ignore the banner are still counted without cookies. The swipe deck and paywall are never captured or recorded, so file and folder names stay out. The Windows app still sends nothing.
