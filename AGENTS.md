# Agent rules

- `docs/STRATEGY.md` holds the market research, pricing decision and phased plan. Update it in the same change when a decision changes.
- App: `server.py` (stdlib HTTP server on 127.0.0.1) serves `static/`. Run with `python server.py` (`SWIPEOUT_PORT` changes the port, `--no-browser` skips opening a tab).
- Build: `build.bat` makes `dist\Swipeout.exe` with PyInstaller. When calling PyInstaller directly, pass absolute paths to `--icon` and `--add-data`, because they resolve against `--specpath build`.
- Releases attach the exe as `Swipeout.exe` (no version in the name) so `releases/latest/download/Swipeout.exe` stays valid for the README and the website.
- The app makes no outside requests. Fonts live in `static/fonts/`; don't add CDN links.
- Website: `site/`, plain HTML/CSS/JS, deployed as a Cloudflare Worker with static assets (`cd site && npx wrangler deploy`; account smaffan21). Preview with `python -m http.server 8790` inside `site/`. It uses the app's ink, red and green with Big Shoulders Display and IBM Plex Sans Condensed on white; the swipe deck in the hero is an app fragment (`data-ui`) and keeps the app's bone ground and hard shadows.
- The browser demo in the hero never deletes anything; keep it read-only.
- Site screenshots: run the app (`python server.py --no-browser`) and `node scripts/site-shots.mjs` (set `SWIPEOUT_URL` if not on 8765). Check visual changes with the taste-skill inspector (`node ~/.agents/skills/design-taste-frontend/scripts/inspect.mjs http://127.0.0.1:8790/ --allow button-fx,lopsided`); the allowed rules cover the app's neobrutalist keys and the cropped board tiles.
- Sample photos in `site/assets/` are open-licensed; credits are in `site/assets/credits.json` and the site footer.
- Real numbers only on the site and in posts: no invented downloads, users or testimonials.
- Commits and PRs carry no AI attribution.
