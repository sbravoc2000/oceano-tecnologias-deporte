const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const hash = (s) => {
  let h = 7;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((h >>> 0) % 1000) / 1000;
};
const grp = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const fmt = (y, a) => (a ? 'c. ' : '') + (y < 0 ? grp(-y) + ' a. C.' : y < 1000 ? y + ' d. C.' : String(y));
const TYPES = {
  p: { n: 'Paper', s: '●' },
  pt: { n: 'Patente', s: '◆' },
  pr: { n: 'Producto', s: '■' },
  h: { n: 'Hito histórico', s: '▲' },
  n: { n: 'Norma o política', s: '⬢' },
};
const EVL = { A: 'Fuente verificada (A)', B: 'Fuente referenciable (B)', C: 'Fecha o fuente aproximada (C)' };
const EVS = { A: 'A · fuente verificada', B: 'B · referenciable', C: 'C · aproximada' };
const relTag = (e, n) =>
  n.year > e.year ? 'tecnología posterior al documento' : 'contemporánea o anterior al documento';
const REL_NOTE =
  'Relación temática: la tecnología aplica o mide lo que estudia el documento. No demuestra la validez del dispositivo ni que se haya usado en ese estudio.';
const VERIF_NOTE =
  'A, B y C indican cuán verificada está la fuente (no la certeza científica ni la validez del instrumento).';
// ---------- clasificaciones alternativas y orden del anillo
const GRN = {};
for (const k in DATA.grupos || {}) GRN[k] = Object.fromEntries(DATA.grupos[k].map((g) => [g.id, g]));
const AQ = {
  eq: '¿Con qué compite?',
  im: '¿Cómo se mueve?',
  ci: '¿Qué fuerza produce?',
  fi: '¿Cómo responde su cuerpo?',
  wb: '¿Qué se registra en el campo?',
  tr: '¿Cómo se mide y se juzga la competición?',
  da: '¿Qué se decide con los datos?',
};
const ANUM = {};
DATA.areas.filter((a) => !a.core).forEach((a, i) => (ANUM[a.id] = i + 1));
const clsHtml = (n) =>
  n && n.mide && GRN.mide
    ? `<p class="note2"><b>Qué mide:</b> ${esc(GRN.mide[n.mide].name)} · <b>Para qué sirve:</b> ${esc(GRN.prop[n.prop].name)} · <b>Dónde se usa:</b> ${esc(GRN.ctx[n.ctx].name)}</p>`
    : '';
