// estado
const typeOn = { p: true, pt: true, pr: true, h: true, n: true, cv: true },
  evOn = { A: true, B: true, C: true };
let curS = 1,
  curYear = 2026,
  surfY = 0,
  playing = false,
  sel = null,
  lastI = 0,
  iaMode = false;
const slider = $('#time'),
  yrEl = $('#yr'),
  cntEl = $('#cnt'),
  playBtn = $('#play'),
  card = $('#card'),
  tip = $('#tip');
const nodeOn = (n) => n.year <= curYear && A[n.area].on && typeOn[n.type] && evOn[n.ev] && extra(n);
const pulpoOn = (p) => p.year <= curYear && typeOn.cv && evOn[p.ev];
function updCount() {
  repintar();
  const n = N.filter((x) => nodeOn(x) && (mascara !== 'oceano' || L('menores') || x.peso >= 3)),
    p = mascara === 'oceano' && L('pul') ? P.filter((x) => pulpoOn(x) && extra(x)) : [];
  cntEl.textContent = `${n.length} tecnologías · ${p.length} pulpos · ${n.concat(p).filter((x) => x.ai).length} con IA`;
}
function setTime(s) {
  curS = cl(s, 0, 1);
  curYear = sToYear(curS);
  surfY = yOf(curYear);
  slider.value = Math.round(curS * 1000);
  yrEl.textContent = curYear >= 2026 ? 'Hoy' : fmt(curYear, 0);
  slider.setAttribute('aria-valuetext', curYear >= 2026 ? 'Hoy' : fmt(curYear, 0));
  const pts = [];
  for (let i = 0; i <= 128; i++) {
    const a = (i / 128) * Math.PI * 2;
    pts.push(V(Math.cos(a) * (R + 24), surfY, Math.sin(a) * (R + 24)));
  }
  setPts(surf, pts);
  setPts(axis, [V(0, surfY + 4, 0), V(0, yOf(-10000) - 6, 0)]);
  G.tgt.y = cl(surfY - 30, -185, -24);
  updCount();
}
function setPlay(on) {
  playing = on;
  playBtn.textContent = on ? '❚❚' : '▶︎';
  playBtn.setAttribute('aria-label', on ? 'Pausar' : 'Reproducir la historia');
}

let az = 0.052,
  pol = 0.958,
  dist = 200;
const tgt = V(0, -28, 0);
const G = { az, pol, dist, tgt: tgt.clone() };
const base = () => (W / H < 0.8 ? 350 : 222);
