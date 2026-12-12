const root = document.documentElement;
const mode = document.querySelector("#mode");
let dark = window.matchMedia("(prefers-color-scheme: dark)").matches;
try {
  const saved = localStorage.getItem("theme");
  if (saved) dark = saved === "dark";
} catch {
  // Browser storage may be disabled.
}

function applyTheme() {
  root.classList.toggle("dark", dark);
  mode.setAttribute("aria-pressed", String(dark));
}
applyTheme();
mode.addEventListener("click", () => {
  dark = !dark;
  applyTheme();
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // The preference still applies for this visit.
  }
});
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const papers = [...document.querySelectorAll("#publications .entry")];
const selected = new Set(
  [...document.querySelectorAll(".study")].map((study) => "paper-" + study.dataset.key),
);
const filters = document.querySelector(".filters");
const buttons = filters.querySelectorAll("[data-filter]");
const more = document.querySelector("#more");
const previewSize = 6;
let currentFilter = "other";
let expanded = false;

const otherCount = papers.filter((paper) => !selected.has(paper.id)).length;
filters.querySelector('[data-filter="other"]').textContent = `Other papers (${otherCount})`;
filters.querySelector('[data-filter="all"]').textContent = `All (${papers.length})`;
document.querySelector("#research .heading a").textContent = `All ${papers.length} papers ↓`;
filters.hidden = false;

function showPapers(filter, showAll = true) {
  currentFilter = filter;
  expanded = showAll;
  let count = 0;
  for (const paper of papers) {
    const matches =
      filter === "other"
        ? !selected.has(paper.id)
        : filter === "all" || paper.dataset.cat.split(" ").includes(filter);
    if (matches) count++;
    paper.hidden = !matches || (!expanded && count > previewSize);
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  more.hidden = count <= previewSize;
  more.textContent = expanded ? "Show fewer papers ↑" : `Show all ${count} papers ↓`;
}

for (const button of buttons) {
  button.addEventListener("click", () => {
    showPapers(button.dataset.filter, button.dataset.filter !== "other");
  });
}
more.addEventListener("click", () => {
  showPapers(currentFilter, !expanded);
  if (!expanded) document.querySelector("#publications").scrollIntoView();
});

// Deep links must also work when a paper is excluded by the active filter.
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (hash === "#publications") showPapers("all");
  if (target?.matches("details.entry")) {
    if (target.hidden) showPapers("all");
    target.open = true;
  }
}
showPapers("other", false);
function followHash() {
  reveal(location.hash);
  const target = document.getElementById(location.hash.slice(1));
  if (target?.matches("details.entry")) target.scrollIntoView();
}
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (
    link &&
    !event.defaultPrevented &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    !event.altKey
  ) {
    reveal(link.hash);
  }
});
window.addEventListener("hashchange", followHash);
followHash();

const nav = [...document.querySelectorAll("nav a")];
const header = document.querySelector("header");
function highlight() {
  const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 2;
  const top = header.offsetHeight + 34;
  const active = atEnd
    ? nav.at(-1)
    : nav.filter((link) => document.querySelector(link.hash).getBoundingClientRect().top <= top).pop();
  for (const link of nav) {
    if (link === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", highlight, { passive: true });
window.addEventListener("resize", highlight);
highlight();

const trace = document.querySelector(".trace");
const steps = [
  "One agent writes a patch. The other writes tests. Was it worth splitting the work?",
  "A failing test prompts the coder to revise the patch. Would the coder have found the bug without it?",
  "The revised patch passes. How much credit goes to the initial code, the test and the fix?",
];
const choices = trace.querySelector(".choices");
choices.hidden = false;
const controls = choices.querySelectorAll("button");
controls.forEach((button, index) => {
  button.addEventListener("click", () => {
    controls.forEach((control) => control.setAttribute("aria-pressed", String(control === button)));
    trace.dataset.step = index;
    trace.querySelector("figcaption").textContent = steps[index];
  });
});
