// flashcards.js — Kognis flashcards with clean exports & SRS sync
const CARDS = [
  { id: "fc-1", sub: "Physics", ch: "Optics", q: "Snell's Law?", a: "n1 sin(i) = n2 sin(r)" },
  { id: "fc-2", sub: "Physics", ch: "Modern", q: "Photoelectric threshold energy?", a: "phi = h * nu_0" },
  { id: "fc-3", sub: "Chemistry", ch: "Kinetics", q: "First-order half-life?", a: "t_1/2 = 0.693 / k" },
  { id: "fc-4", sub: "Maths", ch: "Vectors", q: "Dot product angle?", a: "cos(theta) = (a . b) / (|a||b|)" }
];

const FC = { sub: "", ch: "__all", filter: "all", deck: [], all: [], idx: 0, flipped: false };

function makeCards() { return CARDS.slice(); }

function fcChOpts() {
  const sel = document.getElementById("fcChapter");
  if (!sel) return;
  const chapters = ["__all", ...new Set(CARDS.map(c => c.ch))];
  sel.innerHTML = chapters.map(ch => `<option value="${ch}">${ch === "__all" ? "All chapters" : ch}</option>`).join("");
}

function fcBuild() {
  FC.all = makeCards().filter(c => (!FC.sub || c.sub === FC.sub) && (FC.ch === "__all" || c.ch === FC.ch));
  const s = window.S;
  if (FC.filter === "due" && window.srsDue) {
    FC.deck = FC.all.filter(c => window.srsDue(c.id));
  } else {
    FC.deck = FC.all.slice();
  }
  FC.idx = 0;
  FC.flipped = false;
  if (s && s.fc) s.fc.last = FC.deck[0]?.id || null;
  fcShow();
}

function fcShow() {
  const qEl = document.getElementById("fcQ");
  const aEl = document.getElementById("fcA");
  const metaEl = document.getElementById("fcMeta");
  if (!qEl || !aEl) return;
  const card = FC.deck[FC.idx];
  if (!card) {
    qEl.textContent = "No cards in this filter.";
    aEl.textContent = "";
    if (metaEl) metaEl.textContent = "";
    return;
  }
  qEl.textContent = card.q;
  aEl.textContent = FC.flipped ? card.a : "Click Flip to reveal answer";
  const srs = window.srsGet ? window.srsGet(card.id) : { reps: 0 };
  const label = window.srsLabel ? window.srsLabel(srs) : (srs.reps ? "Reviewed" : "New");
  if (metaEl) metaEl.textContent = `${card.sub} · ${card.ch} · ${FC.idx + 1}/${FC.deck.length} · ${label}`;
}

function fcRemember() {
  FC.flipped = !FC.flipped;
  fcShow();
}

function fcGradeCard(quality) {
  const card = FC.deck[FC.idx];
  if (!card) return;
  if (window.srsGrade) window.srsGrade(card.id, quality);
  if (window.S && window.S.quest) {
    window.S.quest.cards = (window.S.quest.cards || 0) + 1;
    window.S.quest.reviews = (window.S.quest.reviews || 0) + 1;
  }
  if (window.addXp) window.addXp(10, document.getElementById("fcGradeBar"));
  FC.idx = (FC.idx + 1) % Math.max(1, FC.deck.length);
  FC.flipped = false;
  if (typeof save === "function") save();
  fcShow();
}

function fcRestore() {
  fcChOpts();
  fcBuild();
}

function fcInit() {
  fcRestore();
}

window.FC = FC;
window.fcInit = fcInit;
window.fcChOpts = fcChOpts;
window.fcBuild = fcBuild;
window.fcShow = fcShow;
window.makeCards = makeCards;
window.fcResetState = function () {
  FC.sub = "";
  FC.ch = "__all";
  FC.filter = "all";
  FC.deck = [];
  FC.all = [];
  FC.idx = 0;
  FC.flipped = false;
  const s = window.S;
  if (s && s.fc) s.fc.last = null;
};
window.fcRestore = fcRestore;
window.fcRemember = fcRemember;
window.fcGradeCard = fcGradeCard;
