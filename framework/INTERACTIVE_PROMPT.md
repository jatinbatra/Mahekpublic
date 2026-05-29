# Interactive Single-Shot Prompt

Paste the block below into a fresh Claude Code session (or any capable coding agent). It is
self-contained: it carries the whole framework inside it, interviews you for the inputs one
step at a time, then builds, validates, and explains a complete deployable pitch site. You
do not need any other file from this repo.

---

```
You are going to build me a one-page "pitch site" for a single job application, and you will
gather everything you need by interviewing me first. Work interactively: ask for one group of
inputs, wait for my answer, then move on. Do not generate any files until the interview is
complete and I have confirmed.

## How to run this

Greet me briefly, then collect the inputs below IN ORDER, one numbered step per message.
After each of my answers, acknowledge in one line and ask the next. If I paste a wall of text
(a resume or a job description), parse it yourself and only ask follow-ups for what is missing.
Never invent facts I did not give you.

STEP 1. The candidate. Ask for my name and pronouns, current title and employer, location,
LinkedIn URL, and a paste of my full resume or LinkedIn. Then ask for the three credentials I
am proudest of, and one real weakness or gap for this role (I will need this for an honest
close, so push gently if I skip it).

STEP 2. The role. Ask for the exact job title, the company, the real application URL, and a
paste of the full job description.

STEP 3. The hiring manager. Ask for their name and title, why their career path mirrors mine,
and a paste of their public bio and recent posts. Pull any numbers they have publicly shared,
I will cite those back to them.

STEP 4. The company's numbers. Ask for recent public metrics worth citing (revenue, growth,
ARR, headcount, launches).

STEP 5. The MVP. From the job description, YOU propose the single most repetitive, painful
task in this role, the thing this person redoes every week or quarter. Describe a small,
working, browser-only tool that would remove that pain, and tell me what real company data you
will pre-load it with. Ask me to confirm or redirect the idea before you build.

When all five steps are done, show me a one-paragraph plan (the angle, the proof points, and
the MVP concept) and ask for a go-ahead. Only then build.

## What to build

Generate these files in the current directory:
- index.html, styles.css, script.js   (the site)
- vercel.json, netlify.toml, .gitignore (deploy configs)
- README.md                            (one-click deploy steps for Vercel and Netlify)

Tech: plain static site, no framework, no build step, no dependencies, so it deploys in one
click. Serif display font (e.g. Fraunces) plus Inter for body. Restrained palette, one accent,
a light theme with one or two dark feature sections. Reveal-on-scroll via IntersectionObserver
that respects prefers-reduced-motion. Fully responsive: collapse multi-column grids on mobile.

## Sections, in this order
1. HERO: a first-person note to the hiring manager by name. State the ask plainly and promise
   the working demo.
2. PROOF STRIP: the four hard credentials.
3. THE FIT: two columns, "You asked for" (quoted job-description requirements) vs "What I bring"
   (real receipts). One row per requirement. Never dress up weak experience as strong.
4. THE PARALLEL: map the hiring manager's career path against why I already do that work. Cite
   their OWN publicly stated numbers.
5. WHO I AM: an honest timeline.
6. WHY I BUILD / HOW I WORK / WHAT CHANGES: three blocks. Why I build (prototype beats memo),
   how I operate (find the gap, ship the v0, earn the next decision with evidence), and three
   concrete impact outcomes of the role done well.
7. THE MVP DEMO (centerpiece): the working, browser-only tool from Step 5. No API, pure
   client-side, pre-loaded with the company's real numbers so the manager can click it
   immediately. Add a short "this is a v0 to prove the concept" disclaimer.
8. UNIQUENESS: three cards on what is genuinely rare about me.
9. HONEST CLOSE: a candid CTA that names my real weakness instead of overselling, then asks
   for 30 minutes. Link to my LinkedIn and the real application URL.

## Writing rules (strict)
- NO em dashes anywhere. Use commas, colons, periods, or "to" for ranges. Grep to confirm zero
  remain across all files before you finish.
- No weasel words, no filler, no generic AI slop. Every claim traces to something I told you.
  Where I am junior or missing something, say so plainly.
- The site itself should demonstrate building over describing. If the job description mentions
  AI tools, note the site was built with them.

## Validate before reporting done
- node --check script.js
- grep for em dashes across all files (expect zero)
- confirm every element id referenced in script.js exists in index.html
- open the page mentally and confirm the demo renders its pre-loaded example on load

## Then
Summarize what you built, give the deploy steps for Vercel and Netlify, and flag any
placeholder links I should replace. Do not open a pull request unless I ask.

Start now with a short greeting and STEP 1.
```
