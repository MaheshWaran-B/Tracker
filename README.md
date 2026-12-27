# 90-Day Plan Tracker (local app)

Everything runs on your computer. No account, no internet needed after the first load.

## Run it
- Windows: double-click `start.bat`
- macOS / Linux: run `./start.sh`
- Either one needs Python 3. It opens http://localhost:8765 in your browser. Keep the window open while you use the app.

Always use port 8765. Your progress is saved per address, so a different port would look like an empty tracker.

## Install it as an app (optional)
Open http://localhost:8765 in Chrome or Edge, then click the install icon in the address bar (or the browser menu, "Install 90-Day Plan Tracker"). It gets its own window and icon, and opens offline from then on. Starting `start.bat` / `start.sh` is only needed the first time and when you edit the files.

## Your data
- Saved in your browser's local storage for http://localhost:8765. Nothing is uploaded.
- Clearing site data deletes it. Use Progress tab > Settings > Export backup now and then, and Import backup to restore on another browser or computer.

## Edit it
- `plan.js`: the 90 days of daily topics. Change any row.
- `topics.js`: your full syllabus for the Topics tab. Add, remove or rename topics.
- `app.js`: the checklist items, streak rule and tabs.
- After editing, change `VERSION` in `sw.js` (for example to `plan90-v2`) so installed copies pick up the change.

## Put it on your phone
Browsers only allow install on https or localhost, so phones need it hosted. Free option: upload this folder to a GitHub repo, turn on GitHub Pages, open the page on your phone and choose "Add to Home screen". Progress stays on that phone only.
