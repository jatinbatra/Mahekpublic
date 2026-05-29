# Mahekdeep Singh, Chief of Staff pitch site

A single-page site making the case for the **Chief of Staff to the COO/CFO (Axon)** role,
addressed to Brittany Bagley. It includes a working in-browser demo of the first tool I'd
build for the office: **"One Input → Four Narratives."**

It's plain HTML/CSS/JS, with **no build step and no dependencies**, so it deploys in one click.

## Files
- `index.html`, the page
- `styles.css`, styling
- `script.js`, the narrative-generator demo (runs entirely client-side)
- `vercel.json` and `netlify.toml`, deploy configs

## Run locally
Just open `index.html` in a browser, or:
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Deploy

### Option A: Vercel (fastest)
1. Push this repo to GitHub (already done if you're reading this on GitHub).
2. Go to [vercel.com/new](https://vercel.com/new), **Import** this repo.
3. Framework preset: **Other**. Build command: *(leave empty)*. Output dir: *(leave empty / `.`)*.
4. **Deploy.** You'll get a `*.vercel.app` URL in ~20 seconds.

Or from the CLI:
```bash
npm i -g vercel
vercel        # follow prompts; accept defaults
vercel --prod # promote to production
```

### Option B: Netlify
1. [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
2. Pick this repo. Build command: empty. Publish directory: `.`.
3. **Deploy.** `netlify.toml` is already configured.

Or drag-and-drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

## Notes
- The demo is a template engine to prove the concept; production would pull from the real
  reporting stack and use Claude for tone/nuance.
- All Axon figures cited are from public disclosures.
