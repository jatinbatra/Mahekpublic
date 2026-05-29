// "One Input, Four Narratives" is a browser-only template engine.
// It proves the concept behind the MVP: the same quarter, re-voiced for four audiences.

const get = (id) => document.getElementById(id).value.trim();

function inputs() {
  return {
    period:   get("i_period")   || "this quarter",
    rev:      get("i_rev")      || "n/a",
    growth:   get("i_growth")   || "n/a",
    arr:      get("i_arr")      || "n/a",
    standout: get("i_standout") || "n/a",
    second:   get("i_second")   || "n/a",
    margin:   get("i_margin")   || "n/a",
    human:    get("i_human")    || "",
  };
}

// Each generator returns { text, why }. The "why" explains the audience choice,
// which is the actual Chief of Staff judgment the role is hiring for.
const narratives = {
  board(d) {
    return {
      text:
`${d.period}, Board Narrative

Performance was strong and broad based. Revenue reached ${d.rev}, up ${d.growth} year over year, with ARR of ${d.arr} underscoring the durability of the recurring base.

Two signals matter most for the forward view:
  • ${cap(d.standout)}. Early stage, but a leading indicator of where the platform is heading.
  • ${cap(d.second)}. Confirming demand beyond the core.

We delivered this while holding financial discipline: ${d.margin}.

Recommended discussion: capital allocation against these emerging lines, and the operating investments required to sustain the growth rate into the next planning cycle.`,
      why: "For the board, lead with durability and forward signals, and frame the growth lines as decisions to make rather than results to admire. Tight, strategic, ends in a question."
    };
  },
  street(d) {
    return {
      text:
`${d.period}, Earnings and Investor Script

"Thanks, everyone. We had a strong ${d.period}.

Revenue came in at ${d.rev}, growth of ${d.growth} year over year, and ARR reached ${d.arr}, a reflection of the recurring strength of the model.

I would point you to two areas. First, ${d.standout}. Second, ${d.second}. Both are early, and both are areas we are investing behind.

Importantly, we did this while maintaining discipline: ${d.margin}.

We are confident in the trajectory and look forward to your questions."`,
      why: "For the Street, measured, no surprises, every number sourced and repeatable under Q&A. Manages expectations and flags what is early so the growth lines are not over-modeled."
    };
  },
  allhands(d) {
    return {
      text:
`${d.period}, All-Hands Script

"Team, ${d.period} was a great quarter, and it is because of you.

Here is the headline: we did ${d.rev} in revenue, growing ${d.growth} over last year. Our recurring base, ARR, is now ${d.arr}. That is real momentum.

The part I am most excited about: ${d.standout}. And ${d.second}. These are the bets we made together, starting to pay off.

We are growing and staying disciplined at the same time, ${d.margin}, which is exactly how we earn the right to keep investing in big ideas.

${d.human}

Incredible work. Next play."`,
      why: "For the team, energy first, credit to people, plain language (over last year, not YoY). Connects results back to their bets and ends on momentum, not metrics."
    };
  },
  email(d) {
    return {
      text:
`Subject: ${d.period}, quick read before it is public

Team,

Short version of ${d.period}: ${d.rev} revenue (up ${d.growth} year over year), ARR at ${d.arr}. Strong quarter.

Two things worth internalizing:
  1. ${cap(d.standout)}
  2. ${cap(d.second)}

We held the line on profitability, ${d.margin}, so the growth is not coming at the expense of discipline.

No action needed. Talking points are attached if you are customer facing or press facing this week. Reach out with questions.

Brittany`,
      why: "For the exec email, scannable in ten seconds, short version up top, an explicit no action needed so it does not generate noise. Respects busy inboxes."
    };
  },
};

function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

let activeTab = "board";

function render() {
  const d = inputs();
  const { text, why } = narratives[activeTab](d);
  document.getElementById("out").textContent = text;
  document.getElementById("why-note").textContent = "Why this voice: " + why;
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
    btn.textContent = "Copied";
  } catch {
    btn.textContent = "Select and copy manually";
  }
  setTimeout(() => (btn.textContent = "Copy this draft"), 1800);
});

// Reveal-on-scroll for a calmer, more polished entrance.
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Render the pre-loaded Axon Q1 2026 example on load.
render();
