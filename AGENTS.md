# Agent rules

- `docs/STRATEGY.md` holds the market research, pricing decision and phased plan. Update it in the same change when a decision changes.
- App: `server.py` (stdlib HTTP server on 127.0.0.1) serves `static/`. Run with `python server.py` (`SWIPEOUT_PORT` changes the port, `--no-browser` skips opening a tab).
- Build: `build.bat` makes `dist\Swipeout.exe` with PyInstaller. When calling PyInstaller directly, pass absolute paths to `--icon` and `--add-data`, because they resolve against `--specpath build`.
- Releases attach the exe as `Swipeout.exe` (no version in the name) so `releases/latest/download/Swipeout.exe` stays valid for the README and the website.
- The app makes no outside requests. Fonts live in `static/fonts/`; don't add CDN links.
- Website: `site/`, plain HTML/CSS/JS, deployed as a Cloudflare Worker with static assets (`cd site && npx wrangler deploy`; account smaffan21). Preview with `python -m http.server 8790` inside `site/`. It uses the app's ink, red and green with Big Shoulders Display and IBM Plex Sans Condensed. The top bar and hero are a dark game board (ink with a dot grid, "CLEAN" in green, a FREED score that pops on each swipe, a red strip of what eats space); the sections below sit on white. The swipe deck is an app fragment (`data-ui`) and keeps the app's bone ground and hard shadows. Download buttons carry the Windows logo.
- Pricing: swiping is free, deleting is free up to 1 GB a day per device (no account; resets at local midnight), then $9.99 once for no limit. Keep the two allowances in step: `FREE_BYTES` in `server.py` and `FREE` in `site/site.js`.
- License keys are Ed25519-signed and checked offline (`licensekey.py`, `site/license.js`, same public key). The site Worker (`site/worker.js`) signs them after a paid Polar checkout. The private key is the Worker secret `LICENSE_PRIVATE_JWK`; it lives in `.secrets/` (gitignored) and is never committed. `node scripts/license-keys.mjs` generates, prints and signs.
- The browser demo deletes only after the user presses Delete and confirms, and only within the free allowance or with a key. Sample data never deletes anything.
- Site screenshots: run the app (`python server.py --no-browser`) and `node scripts/site-shots.mjs` (set `SWIPEOUT_URL` if not on 8765). Check visual changes with the taste-skill inspector (`node ~/.agents/skills/design-taste-frontend/scripts/inspect.mjs http://127.0.0.1:8790/ --allow button-fx,lopsided`); the allowed rules cover the app's neobrutalist keys and the cropped board tiles.
- Social preview: edit `scripts/og.html`, render with `node scripts/og.mjs` to `site/media/social-preview-3.png` (bump the number in `og.mjs` and `site/index.html` on the next change). CC0 photos only there. Rename the file when it changes, because X and others cache by URL.
- Sample photos in `site/assets/` are public domain (CC0 or no known restrictions), so the site carries no credits. Sources are in `docs/photo-sources.json`. Only add photos that need no credit; images found on Google are usually copyrighted.
- SEO: `python scripts/seo_pages.py` builds the compare and guide pages, `sitemap.xml` and `llms.txt` from data in that script; rerun it after editing pages, then deploy and run `node scripts/indexnow.mjs`. Facts about other tools must be checkable on their sites. `robots.txt`, the homepage JSON-LD and `404.html` are hand-written.
- Support email: hello@swipeout.app, forwarded with Cloudflare Email Routing.
- Launch posts live in `docs/LAUNCH-POSTS.md`. When the site copy changes, update the posts in the same change.
- Real numbers only on the site and in posts: no invented downloads, users or testimonials.
- Commits and PRs carry no AI attribution.
