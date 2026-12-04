<p align="center"><img src="icon-192.png" alt="Daybook logo" width="120"></p>

<h1 align="center">Daybook</h1>

A private daily tracker for workouts, calories, protein, water, skin care and sleep.
Installable as an app (PWA), works offline, and keeps all entries on your own device.

Made by [Avishek Kait](https://avishekkait.tech).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (HTML, CSS, JavaScript) |
| `sw.js` | Service worker for offline use |
| `manifest.webmanifest` | Install info, icons and shortcuts |
| `icon.svg`, `icon-*.png`, `apple-touch-icon.png`, `favicon.ico` | Logo and icons |
| `vercel.json` | Vercel headers and settings |
| `404.html` | Not-found page |

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com) choose **Add New → Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
4. Click **Deploy**.

Or with the CLI: `npm i -g vercel`, then `vercel --prod` inside this folder.

## Updating

Each time you change the app, bump the cache name in `sw.js` (for example `daybook-v3` to `daybook-v4`)
so installed copies fetch the new version.
