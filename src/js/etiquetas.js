// nieve marina
const SN = 1400,
  sp = new Float32Array(SN * 3);
for (let i = 0; i < SN; i++) {
  const r = Math.sqrt(Math.random()) * 130,
    a = Math.random() * Math.PI * 2;
  sp[i * 3] = Math.cos(a) * r;
  sp[i * 3 + 1] = 25 - Math.random() * 210;
  sp[i * 3 + 2] = Math.sin(a) * r;
}
const snowG = new THREE.BufferGeometry();
snowG.setAttribute('position', new THREE.BufferAttribute(sp, 3));
scene.add(
  new THREE.Points(
    snowG,
    new THREE.PointsMaterial({
      color: 0x9fd3e0,
      size: 0.7,
      map: glowT,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  ),
);

const axis = mkLine(2, null, 0.22, 0x93b8c4);
const surf = mkLine(129, null, 0.28, 0x9fe7f5);
const ring = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: ringT,
    color: GOLD,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }),
);
ring.visible = false;
scene.add(ring);

// etiquetas
const layer = $('#labels');
const mkLb = (cls, txt, col) => {
  const d = document.createElement('div');
  d.className = 'lb ' + cls;
  d.textContent = txt;
  if (col) d.style.color = col;
  layer.appendChild(d);
  return d;
};
AREAS.forEach(
  (a) =>
    (a.lb = mkLb('lm' + (a.core ? ' core' : ''), (ANUM[a.id] ? ANUM[a.id] + ' · ' : '') + a.name, a.color)),
);
P.forEach((p) => (p.lb = mkLb('lp', p.short)));
FO.lb = mkLb('lm big', 'Pulpo de la frontera · 2024-2026', '#ffe1a0');
CO.lb = mkLb('lm big', 'Pulpo con consigna', '#a8f4e8');
SQ.lb = mkLb('lm big', 'Calamar del mocap', '#ffb3d1');
LM.lb = mkLb('lm big', 'Lobo marino de la ruta andina', '#ffd2a0');
SER.lb = mkLb('lm big', 'Serpiente de la evidencia', '#8dffd8');
EVD.forEach((e) => (e.lb = mkLb('lm', e.short, TEMAC[e.tema])));
DOL.lb = mkLb('lm big', 'Delfín guía', '#bfe3ff');
SEAS.forEach(
  (z) =>
    (z.lb = mkLb(
      'ls',
      (z.kind === 'invierno' ? '❄ ' : z.kind === 'primavera' ? '✿ ' : '≈ ') +
        z.name +
        ' · ' +
        z.a +
        '–' +
        (z.b >= 2026 ? 'hoy' : z.b),
      SCOL[z.kind],
    )),
);
AO.lb = mkLb('lm big', 'Pulpo autómata', '#e8d4ff');
RC.lb = mkLb('lm big', 'Pulpo recolector', '#ffcfa8');
RACK.lbs = DECS.map((d) => mkLb('lm', d.n, d.c));
RACK.head = mkLb('lm big', 'Cartera del recolector', '#ffcfa8');
const TICKS = [2020, 2010, 2000, 1980, 1950, 1900, 1800, 1500, 1000, 1, -1000, -3000, -10000].map((t) => ({
  yr: t,
  y: yOf(t),
  el: mkLb('lt', '— ' + (t === 1 ? 'año 1' : fmt(t, 0))),
}));
$('#ticks').innerHTML = [
  [-10000, '10 000 a. C.', ''],
  [1, 'año 1', 'opt'],
  [1500, '1500', 'opt'],
  [1900, '1900', ''],
  [1980, '1980', 'opt'],
  [2010, '2010', ''],
  [2026, 'hoy', ''],
]
  .map(([y, l, c]) => `<span class="${c}" style="left:${(yearToS(y) * 100).toFixed(1)}%">${l}</span>`)
  .join('');
$('#techs').innerHTML = ALL.map((n) => `<option value="${esc(n.name)}">`).join('');

const v = new THREE.Vector3(),
  lv = new THREE.Vector3();
let W = 1,
  H = 1;
function scr(p) {
  v.copy(p).project(camera);
  return v.z < 1 && v.z > -1 ? [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H] : null;
}
// etiquetas sin superposición: cada cuadro se coloca por prioridad y se oculta si choca con otra etiqueta o con la interfaz
const LQ = [];
function place(el, p, show, mode, pri) {
  const s = show && scr(p);
  if (!s) {
    if (el.style.display !== 'none') el.style.display = 'none';
    return;
  }
  LQ.push({ el, x: s[0], y: s[1], mode, pri: pri || 50 });
}
function flushLabels() {
  const occ = [],
    rr = (e) => {
      if (!e || e.hidden) return;
      const r = e.getBoundingClientRect();
      if (r.width && r.height) occ.push([r.left, r.top, r.right, r.bottom]);
    };
  for (const s of ['#cabecera', '#utiles', '#brujula', '#lente', '#panel', '#cat']) rr($(s));
  rr($('#dock'));rr($('#accion81'));rr($('#nadar81'));
  for(const boton of document.querySelectorAll('#vida81 .bio81:not([hidden])')){rr(boton);rr(boton.firstElementChild)}
  if (!card.hidden) rr(card);
  LQ.sort((a, b) => b.pri - a.pri);
  let bud = Math.round(LBUD[LEVEL] * (W < 600 ? 0.5 : 1) * (presOn ? 0.6 : 1)),
    used = 0;
  for (let i = 0; i < LQ.length; i++) {
    const q = LQ[i];
    if (q.pri >= 90) continue;
    if (used >= bud) {
      if (q.el.style.display !== 'none') q.el.style.display = 'none';
      LQ.splice(i--, 1);
    } else used++;
  }
  if (QLOW && LQ.length > 28) {
    for (const q of LQ.slice(28)) if (q.el.style.display !== 'none') q.el.style.display = 'none';
    LQ.length = 28;
  }
  for (const q of LQ) {
    const el = q.el;
    if (el._w == null || el._t !== el.textContent) {
      el.style.display = '';
      el._w = el.offsetWidth;
      el._h = el.offsetHeight;
      el._t = el.textContent;
    }
    const w = el._w,
      h = el._h,
      x0 = q.mode === 't' ? q.x + 8 : q.mode === 'tl' ? q.x - 8 - w : q.x - w / 2,
      y0 = q.mode === 't' || q.mode === 'tl' ? q.y - h / 2 : q.y - h,
      r = [x0 - 3, y0 - 2, x0 + w + 3, y0 + h + 2];
    if (
      r[0] < 2 ||
      r[2] > W - 2 ||
      r[1] < 0 ||
      r[3] > H ||
      occ.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])
    ) {
      if (el.style.display !== 'none') el.style.display = 'none';
      continue;
    }
    occ.push(r);
    if (el.style.display) el.style.display = '';
    el.style.transform = `translate(${x0.toFixed(1)}px,${y0.toFixed(1)}px)`;
  }
  LQ.length = 0;
}
