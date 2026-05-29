# Pitch-Site Framework

A repeatable system for job applications. For each role, it produces a one-page site that
makes a direct, evidence-backed case to a named hiring manager, with a working demo of the
first thing you would build for them. You show up building instead of promising.

The root of this repo is **a finished, deployed example** (Chief of Staff to Axon's
COO/CFO). The `framework/` folder is the reusable machinery to make more of them.

---

## Make a new pitch site

```bash
# 1. Scaffold a folder for the application
bash framework/new-application.sh "Company Name" "Role Title"

# 2. Fill in the intake (paste full JD, your resume, the hiring manager's posts)
#    applications/<company-role>/INTAKE.md

# 3. From inside that folder, hand PROMPT.md + your completed INTAKE.md to your
#    coding agent. It generates the full site there.

# 4. Deploy that folder (see its generated README), put the URL in your application.
```

### Two ways to generate a site
- **Interactive (easiest):** paste `framework/INTERACTIVE_PROMPT.md` into a fresh Claude Code
  session. It interviews you step by step, then builds the site. No intake file to fill out.
- **Batch:** fill in `framework/INTAKE.template.md`, then hand it with `framework/PROMPT.md`
  to your agent in one shot.

### The framework files
- `framework/PLAYBOOK.md`, the philosophy and the nine-section recipe. Start here.
- `framework/INTERACTIVE_PROMPT.md`, a self-contained prompt that interviews you, then builds.
- `framework/INTAKE.template.md`, the inputs you gather per application (batch mode).
- `framework/PROMPT.md`, the master prompt that generates a site from a filled intake.
- `framework/new-application.sh`, scaffolds a new `applications/<slug>/` folder.

### Why it works (the short version)
1. It speaks to one person, by name, and cites numbers they have publicly shared.
2. It maps the job description line by line, with honest receipts, no inflation.
3. It ships a working demo of the role's first deliverable, pre-loaded with real data.

Full reasoning and the rules (including: no em dashes, name your gaps, build over describe)
are in `framework/PLAYBOOK.md`.

---

## Example #1: Chief of Staff, Axon (the root of this repo)

A single-page site addressed to Brittany Bagley, with a working in-browser demo,
**"One Input, Four Narratives,"** that re-voices a quarter's numbers for board, Street,
all-hands, and exec-email audiences. Plain HTML/CSS/JS, no build step, no dependencies.

### Files
- `index.html`, the page
- `styles.css`, styling
- `script.js`, the narrative-generator demo (runs entirely client-side)
- `vercel.json` and `netlify.toml`, deploy configs

### Run locally
Open `index.html` in a browser, or:
```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

### Deploy

**Option A: Vercel (fastest)**
1. Push this repo to GitHub (already done if you're reading this on GitHub).
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** this repo.
3. Framework preset **Other**, build command empty, output dir empty.
4. **Deploy.** You get a `*.vercel.app` URL in about 20 seconds.

Or from the CLI:
```bash
npm i -g vercel
vercel        # follow prompts, accept defaults
vercel --prod # promote to production
```

**Option B: Netlify**
1. [app.netlify.com](https://app.netlify.com), then **Add new site, Import an existing project**.
2. Pick this repo. Build command empty. Publish directory `.`.
3. **Deploy.** `netlify.toml` is already configured.

Or drag and drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

> Note: to deploy a site that lives under `applications/<slug>/` instead of the repo root,
> set that folder as the Vercel "Root Directory" or the Netlify publish directory.

### Notes
- The demo is a template engine to prove the concept. Production would pull from the real
  reporting stack and use Claude for tone and nuance.
- All Axon figures cited are from public disclosures.
