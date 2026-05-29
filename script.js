// "One Input -> Four Narratives" — a browser-only template engine.
// Proves the concept behind the MVP: the same quarter, re-voiced for four audiences.

const get = (id) => document.getElementById(id).value.trim();

function inputs() {
  return {
    period:   get("i_period")   || "this quarter",
    rev:      get("i_rev")      || "—",
    growth:   get("i_growth")   || "—",
    arr:      get("i_arr")      || "—",
    standout: get("i_standout") || "—",
    second:   get("i_second")   || "—",
    margin:   get("i_margin")   || "—",
    human:    get("i_human")    || "",
  };
}

// Each generator returns { text, why } — the "why" explains the audience choice,
// which is the actual Chief-of-Staff judgment the role is hiring for.
const narratives = {
  board(d) {
    return {
      text:
`${d.period} — Board Narrative

Performance was strong and broad-based. Revenue reached ${d.rev}, up ${d.growth} year over year, with ARR of ${d.arr} underscoring the durability of the recurring base.

Two signals matter most for the forward view:
  • ${cap(d.standout)} — early-stage, but a leading indicator of where the platform is heading.
  • ${cap(d.second)} — confirming demand beyond the core.

We delivered this while holding financial discipline: ${d.margin}.

Recommended discussion: capital allocation against these emerging lines, and the operating investments required to sustain the growth rate into the next planning cycle.`,
      why: "For the board: lead with durability and forward signals, frame the growth lines as decisions to make — not just results to admire. Tight, strategic, ends in a question."
    };
  },
  street(d) {
    return {
      text:
`${d.period} — Earnings / Investor Script

"Thanks, everyone. We had a strong ${d.period}.

Revenue came in at ${d.rev}, growth of ${d.growth} year over year, and ARR reached ${d.arr} — a reflection of the recurring strength of the model.

I'd point you to two areas. First, ${d.standout}. Second, ${d.second}. Both are early, and both are areas we're investing behind.

Importantly, we did this while maintaining discipline: ${d.margin}.

We're confident in the trajectory and look forward to your questions."`,
      why: "For the Street: measured, no surprises, every number sourced and repeatable under Q&A. Manages expectations, flags 'early' so growth lines aren't over-modeled."
    };
  },
  allhands(d) {
    return {
      text:
`${d.period} — All-Hands Script

"Team — ${d.period} was a great quarter, and it's because of you.

Here's the headline: we did ${d.rev} in revenue, growing ${d.growth} over last year. Our recurring base — ARR — is now ${d.arr}. That's real momentum.

The part I'm most excited about: ${d.standout}. And ${d.second}. These are the bets we made together, starting to pay off.

We're growing and staying disciplined at the same time — ${d.margin} — which is exactly how we earn the right to keep investing in big ideas.

${d.human}

Incredible work. Next play."`,
      why: "For the team: energy first, credit to people, plain language ('over last year', not 'YoY'). Connects results back to their bets and ends on momentum, not metrics."
    };
  },
  email(d) {
    return {
      text:
`Subject: ${d.period} — quick read before it's public

Team,

Short version of ${d.period}: ${d.rev} revenue (+${d.growth} YoY), ARR at ${d.arr}. Strong quarter.

Two things worth internalizing:
  1. ${cap(d.standout)}
  2. ${cap(d.second)}

We held the line on profitability — ${d.margin} — so the growth isn't coming at the expense of discipline.

No action needed; talking points attached if you're customer- or press-facing this week. Reach out with questions.

— Brittany`,
      why: "For the exec email: scannable in ten seconds, 'short version' up top, explicit 'no action needed' so it doesn't generate noise. Respects busy inboxes."
    };
  },
};

function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

let activeTab = "board";

function render() {
  const d = inputs();
  const { text, why } = narratives[activeTab](d);
  document.getElementById("out").textContent = text;
  document.getElementById("why").textContent = "Why this voice — " + why;
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("is-active"));
    tab.classList.add("is-active");
    activeTab = tab.dataset.tab;
    render();
  });
});

document.getElementById("generate").addEventListener("click", render);

document.getElementById("copy").addEventListener("click", async () => {
  const btn = document.getElementById("copy");
  try {
    await navigator.clipboard.writeText(document.getElementById("out").textContent);
    btn.textContent = "Copied ✓";
  } catch {
    btn.textContent = "Select + copy manually";
  }
  setTimeout(() => (btn.textContent = "Copy this draft"), 1800);
});

// Render the pre-loaded Axon Q1 2026 example on load.
render();
