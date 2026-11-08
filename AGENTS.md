# Agent rules

- `docs/STRATEGY.md` holds the market research, pricing decision and phased plan. Update it in the same change when a decision changes.
- App: `server.py` (stdlib HTTP server on 127.0.0.1) serves `static/`. Run with `python server.py` (`SWIPEOUT_PORT` changes the port, `--no-browser` skips opening a tab).
- Build: `build.bat` makes `dist\Swipeout.exe` with PyInstaller. When calling PyInstaller directly, pass absolute paths to `--icon` and `--add-data`, because they resolve against `--specpath build`.
- Releases attach the exe as `Swipeout.exe` (no version in the name) so `releases/latest/download/Swipeout.exe` stays valid for the README and the website.
- The app makes no outside requests. Fonts live in `static/fonts/`; don't add CDN links.
- Website: `site/` (static, deployed to Cloudflare). It reuses the app's tokens (bone, ink, red, green; Big Shoulders Display, IBM Plex).
- Real numbers only on the site and in posts: no invented downloads, users or testimonials.
- Commits and PRs carry no AI attribution.
