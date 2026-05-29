# Master Prompt

Paste this prompt, followed by a completed `INTAKE.md`, into Claude Code (or any capable
coding agent) from inside an `applications/<slug>/` folder. It will generate a complete,
deployable pitch site in that folder.

---

```
You are building a one-page "pitch site" for a single job application, using the framework
described in framework/PLAYBOOK.md. Read that playbook first if it is available, then build
the site in the current folder. A completed intake follows this prompt; treat it as the
source of truth and never invent facts that are not in it.

## Output
Generate these files in the current directory:
- index.html, styles.css, script.js   (the site)
- vercel.json, netlify.toml, .gitignore (deploy configs)
- README.md                            (one-click deploy steps for Vercel and Netlify)

## Tech
Plain static site. No framework, no build step, no dependencies, so it deploys in one click.
Serif display font (e.g. Fraunces) plus Inter for body. Restrained palette, one accent, a
light theme with one or two dark feature sections. Reveal-on-scroll via IntersectionObserver
that respects prefers-reduced-motion. Fully responsive: collapse multi-column grids on mobile.

## Sections (in this order)
1. HERO: a first-person note to the hiring manager by name. State the ask plainly and promise
   a working demo of the first thing you would build for them.
2. PROOF STRIP: the four hard credentials from the intake.
3. THE FIT: two-column layout, "You asked for" (quoted JD requirements) vs "What I bring"
   (real receipts). One row per requirement. Never dress up weak experience as strong.
4. THE PARALLEL: map the hiring manager's career path against why the candidate already does
   that work. Cite the manager's OWN publicly stated numbers from the intake.
5. WHO I AM: an honest timeline from the intake.
6. WHY I BUILD / HOW I WORK / WHAT CHANGES: three blocks. Why they build (prototype beats
   memo), how they operate (find the gap, ship the v0, earn the next decision with evidence),
   and three concrete impact outcomes of the role done well.
7. THE MVP DEMO (centerpiece): a WORKING, browser-only interactive tool that solves the
   recurring pain identified in the intake. No API, pure client-side template engine so it
   runs on a static host. Pre-load it with the company's real numbers so the manager can
   click it immediately. Add a short "this is a v0 to prove the concept" disclaimer.
8. UNIQUENESS: three cards on what is genuinely rare about this candidate.
9. HONEST CLOSE: a candid CTA that names the real weakness from the intake instead of
   overselling, then asks for 30 minutes. Link to LinkedIn and the real application URL.

## Writing rules (strict)
- NO em dashes anywhere. Use commas, colons, periods, or "to" for ranges. Grep to confirm
  zero remain across all files before finishing.
- No weasel words, no filler, no generic AI slop. Every claim must trace to a fact in the
  intake. Where the candidate is junior or missing something, say so plainly.
- The site itself should demonstrate building over describing. If the JD mentions AI tools,
  note the site was built with them.

## Validate before reporting done
- node --check script.js
- grep for em dashes across all files (expect zero)
- confirm every element id referenced in script.js exists in index.html

## Then
Summarize what was built, give the deploy steps, and flag any placeholder links to replace.
Do not open a pull request unless asked.

--- INTAKE FOLLOWS ---
<paste completed INTAKE.md here>
```
