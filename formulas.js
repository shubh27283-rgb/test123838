// formulas.js — Kognis formula bank & SRS helper hooks
const FORMULAS = [
  { id: "phy-kin-1", sub: "Physics", ch: "Kinematics", title: "Equations of Motion", expr: "v = u + at, s = ut + 1/2 at^2" },
  { id: "phy-em-1", sub: "Physics", ch: "Electrostatics", title: "Coulomb's Law", expr: "F = k * |q1 * q2| / r^2" },
  { id: "chem-eq-1", sub: "Chemistry", ch: "Equilibrium", title: "Nernst Equation", expr: "E = E0 - (0.0591/n) log10(Q)" },
  { id: "math-calc-1", sub: "Maths", ch: "Calculus", title: "Integration by Parts", expr: "int(u dv) = uv - int(v du)" }
];

const FM = { sub: "", query: "" };

function fmInit() {
  fmRender();
}

function fmRender() {
  const host = document.getElementById("formulasList");
  if (!host) return;
  const q = (FM.query || "").toLowerCase();
  const rows = FORMULAS.filter(f =>
    (!FM.sub || f.sub === FM.sub) &&
    (!q || f.title.toLowerCase().includes(q) || f.ch.toLowerCase().includes(q) || f.expr.toLowerCase().includes(q))
  );
  host.innerHTML = rows.map(f => {
    const srs = window.srsGet ? window.srsGet(f.id) : { reps: 0 };
    const badge = window.srsLabel ? window.srsLabel(srs) : "New";
    return `<div class="card"><strong>${f.title}</strong> <span>(${f.sub} · ${f.ch})</span><div class="mono">${f.expr}</div><small>${badge}</small></div>`;
  }).join("") || "<p>No matching formulas.</p>";
}

window.FM = FM;
window.fmInit = fmInit;
window.fmRender = fmRender;
window.fmResetState = function () { FM.sub = ""; FM.query = ""; fmRender(); };
