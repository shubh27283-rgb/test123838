// pyq.js — Kognis PYQ tracker with .pqact2 XP anchor fix
const PYQS = [
  { id: "pyq-2025-1", year: "2025", sub: "Physics", title: "Rotational Inertia & Torque" },
  { id: "pyq-2024-2", year: "2024", sub: "Chemistry", title: "Coordination Compounds Hybridization" },
  { id: "pyq-2024-7", year: "2024", sub: "Maths", title: "Definite Integrals Symmetry" }
];

function pyqInit() {
  pyqRender();
}

function pyqSolvedToggle(id) {
  const s = window.S;
  if (!s) return;
  s.pyq = s.pyq || { solved: {} };
  const next = !s.pyq.solved[id];
  s.pyq.solved[id] = next;
  if (next) {
    s.quest = s.quest || { d: "", stages: 0, tasks: 0, focus: 0, cards: 0, pyq: 0, got: {}, reviews: 0 };
    s.quest.pyq = (s.quest.pyq || 0) + 1;
    if (window.addXp) window.addXp(25, document.querySelector(".pqact2"));
  }
  if (typeof save === "function") save();
  pyqRender();
}

function pyqRender() {
  const host = document.getElementById("pyqList");
  if (!host) return;
  const solvedMap = (window.S && window.S.pyq && window.S.pyq.solved) || {};
  host.innerHTML = PYQS.map(p => {
    const done = !!solvedMap[p.id];
    return `<div class="card"><span>${p.year} · ${p.sub} — ${p.title}</span><button type="button" onclick="pyqSolvedToggle('${p.id}')">${done ? "Solved" : "Mark solved"}</button></div>`;
  }).join("");
}

function pyqReset() {
  if (window.S) window.S.pyq = { solved: {} };
  pyqRender();
}

window.pyqInit = pyqInit;
window.pyqSolvedToggle = pyqSolvedToggle;
window.pyqRender = pyqRender;
window.pyqReset = pyqReset;
