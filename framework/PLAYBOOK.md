# The Pitch-Site Framework

A repeatable system for turning any job application into a one-page site that makes a
direct, evidence-backed case to a named hiring manager, with a working demo of the first
thing you would build for them.

This is the playbook. It explains the philosophy and the recipe. For the exact steps to
generate a new one, see `PROMPT.md` (the master prompt) and `INTAKE.template.md` (the
inputs you gather first).

---

## The core bet

Most applications are a resume thrown into a portal. This framework does three things a
resume cannot:

1. **Speaks to one person.** It is addressed to the hiring manager by name and mirrors
   their own background and the numbers they have publicly shared. It proves you did the
   homework.
2. **Maps the JD line by line.** It quotes their requirements and answers each with a real
   receipt, so the fit is obvious and honest, never inflated.
3. **Ships a working demo.** It includes a small, functional tool, the first thing you
   would build in the role, pre-loaded with the company's real numbers. You show up
   building instead of promising.

If you only keep one idea: **build the thing instead of describing it.**

---

## The nine sections (the recipe)

Every site follows the same skeleton. Only the content changes.

1. **Hero.** A first-person note to the hiring manager by name. State the ask plainly and
   promise the demo.
2. **Proof strip.** Four hard credentials at a glance.
3. **The fit.** Two columns, "You asked for" (quoted JD) vs "What I bring" (receipts). One
   row per real requirement.
4. **The parallel.** Map the hiring manager's career path against why you already do that
   work. Cite numbers they posted publicly.
5. **Who I am.** An honest timeline.
6. **Why I build / how I work / what changes.** Why you build (prototype beats memo), how
   you operate (find the gap, ship the v0, earn the next decision), and three concrete
   impact outcomes.
7. **The MVP demo.** The centerpiece. A working, browser-only tool that solves this role's
   specific pain, pre-loaded with the company's real data.
8. **Uniqueness.** Three cards on what is genuinely rare about you.
9. **Honest close.** Name a real weakness instead of overselling, then ask for 30 minutes.

---

## Designing the MVP demo (the part that wins)

This is the only section you cannot template. It must be re-derived from each JD.

Method:
1. Read the JD and find the **recurring, repetitive pain** in the role. What does this
   person redo every week or every quarter?
   - Chief of Staff to a CFO: re-voicing the same financials for board, Street, all-hands,
     and email. The demo became "One Input, Four Narratives."
   - A growth marketing role: turning one campaign brief into channel-specific copy.
   - A support lead: turning a ticket backlog into a triaged, themed summary.
2. Build the **smallest working version** that proves you understand the pain. Use a
   no-API, browser-only template engine so it runs on a static host with no keys.
3. **Pre-load it with the company's real numbers** so the manager can click it immediately.
4. Add a one-line disclaimer: this is a v0 to prove the concept; production would use the
   real stack and an LLM for nuance.

The demo is judged on insight, not polish. A rough tool that nails the real pain beats a
beautiful tool that misses it.

---

## Writing rules (non-negotiable)

- **No em dashes.** Use commas, colons, periods, or "to" for ranges. Grep to confirm zero
  remain before shipping.
- **No weasel words, no filler, no generic AI slop.** Every claim traces to a real fact.
- **Name your gaps.** If you are junior or missing something, say so plainly. Candor is
  more persuasive than inflation, and the honest close depends on it.
- **The site itself is evidence.** A working custom site beats a PDF. If the JD mentions AI
  tools, note that you built it with them.

---

## Tech rules (so it always deploys in one click)

- Plain `index.html` + `styles.css` + `script.js`. No framework, no build step, no
  dependencies.
- Ship `vercel.json`, `netlify.toml`, `.gitignore`, and a `README.md` with deploy steps.
- Serif display font + clean sans body, restrained palette with one accent, a light theme
  with one or two dark feature sections. Reveal-on-scroll that respects
  `prefers-reduced-motion`. Responsive: collapse grids on mobile.
- Validate before shipping: `node --check script.js`, grep for em dashes (expect zero),
  confirm every element id referenced in JS exists in the HTML.

---

## Repo layout

```
/                      live example #1 (Axon Chief of Staff), deployable as-is
framework/
  PLAYBOOK.md          this file
  PROMPT.md            the master prompt to generate a new site
  INTAKE.template.md   the inputs to gather before generating
  new-application.sh   scaffolds a new applications/<slug>/ folder
applications/
  <company-role>/      each generated site, independently deployable
```

Each folder under `applications/` is its own static site. Deploy them separately, or keep
one as your live link per application.
