// capas de detalle: se empieza simple y se agregan seres
const LVL = {
  1: { menores: 0, rutas: 0, ser: 0, pul: 0, xe: 0, cima: 0, nuc: 0 },
  2: { menores: 1, rutas: 1, ser: 0, pul: 0, xe: 0, cima: 0, nuc: 0 },
  3: { menores: 1, rutas: 1, ser: 1, pul: 1, xe: 1, cima: 0, nuc: 0 },
  4: { menores: 1, rutas: 1, ser: 1, pul: 1, xe: 1, cima: 1, nuc: 1 },
};
const LVTXT = {
  1: 'Capa 1 · Básico: las medusas de las áreas, el núcleo de IA y los hitos principales.',
  2: 'Capa 2 · Rutas: todas las tecnologías, el calamar del mocap y el lobo marino de la ruta andina.',
  3: 'Capa 3 · Evidencia e innovación: la serpiente de la evidencia, los pulpos dorados y las conexiones entre áreas.',
  4: 'Capa 4 · Todo: la cima con los pulpos de la frontera, autómata, con consigna y recolector, y las primaveras e inviernos de la IA.',
};
let LEVEL = (() => {
  try {
    const v = +localStorage.getItem('oceano.nivel');
    return v >= 1 && v <= 4 ? v : 1;
  } catch (e) {
    return 1;
  }
})();
const L = (k) => !!LVL[LEVEL][k];
let toastT = 0;
function toast(t) {
  const el = $('#toast');
  el.textContent = t;
  el.hidden = false;
  el.style.opacity = 1;
  clearTimeout(toastT);
  toastT = setTimeout(() => {
    el.style.opacity = 0;
    setTimeout(() => (el.hidden = true), 450);
  }, 4200);
  $('#live').textContent = t;
}
function setLevel(n, quiet) {
  n = cl(n | 0, 1, 4);
  const ch = n !== LEVEL;
  LEVEL = n;
  try {
    localStorage.setItem('oceano.nivel', n);
  } catch (e) {}
  document
    .querySelectorAll('.lvl [data-lv]')
    .forEach((b) => b.setAttribute('aria-pressed', +b.dataset.lv === n));
  const sb = $('.top .sub');
  if (sb)
    sb.textContent =
      LVTXT[n].replace(/^Capa \d · /, '') + ' La profundidad es el tiempo: la superficie es hoy.';
  if (ch && !quiet) toast(LVTXT[n]);
  if (typeof updCount === 'function') updCount();
}
const ensureLevel = (n) => {
  if (LEVEL < n) setLevel(n);
};
document
  .querySelectorAll('.lvl [data-lv]')
  .forEach((b) => b.addEventListener('click', () => setLevel(+b.dataset.lv)));
setTimeout(() => setLevel(LEVEL, true), 0);
const LBUD = [0, 7, 12, 15, 18];
let SELP = null,
  SELN = new Set();
let VIEW = 'tipo';
const VTXT = {
  tipo: 'Por tipo de tecnología: las siete medusas siguen el recorrido del deportista, de lo que lleva a lo que se decide con los datos.',
  mide: 'Por lo que mide: cada tecnología viaja al constructo que evalúa (movimiento, fuerza, carga externa, carga interna, juego, salud…).',
  prop: 'Por para qué sirve: rendimiento, salud, competición, talento, espectáculo, población o investigación.',
  ctx: 'Por dónde se usa: laboratorio, campo y entrenamiento, competición o uso masivo.',
};
const GM = {};
for (const k in DATA.grupos || {})
  GM[k] = DATA.grupos[k].map((g, i, arr) => {
    const ang = (i / arr.length) * Math.PI * 2 - Math.PI / 2,
      col = new THREE.Color(g.color),
      gg = new THREE.Group();
    const tor = new THREE.Mesh(
      new THREE.TorusGeometry(7, 0.32, 8, 48),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 }),
    );
    tor.rotation.x = Math.PI / 2;
    gg.add(tor, glow(col, 24, 0.45));
    gg.visible = false;
    scene.add(gg);
    const ln = mkLine(2, fade(col, 2, 0.55, 0.05), 0.55);
    ln.visible = false;
    return Object.assign({}, g, {
      cx: Math.cos(ang) * R,
      cz: Math.sin(ang) * R,
      g: gg,
      ln,
      lb: mkLb('lm big', g.name, g.color),
      n: 0,
    });
  });
function assignView() {
  if (VIEW === 'tipo') return;
  const gs = GM[VIEW],
    idx = {};
  gs.forEach((g) => {
    idx[g.id] = g;
    g.n = 0;
  });
  for (const n of N.filter((x) => x[VIEW]).sort((a, b) => a.year - b.year)) {
    const g = idx[n[VIEW]];
    if (!g) continue;
    const k = g.n++,
      an = k * 2.39996,
      r = 2.2 + Math.sqrt(k) * 1.6;
    n.gx = g.cx + Math.cos(an) * r;
    n.gz = g.cz + Math.sin(an) * r;
  }
  gs.forEach((g) => (g.lb.textContent = `${g.name} (${g.n})`));
}
function setView(v, quiet) {
  if (!GM[v] && v !== 'tipo') return;
  VIEW = v;
  const s_ = $('#viewsel');
  if (s_) s_.value = v;
  for (const k in GM)
    GM[k].forEach((g) => {
      g.g.visible = false;
      g.ln.visible = false;
    });
  assignView();
  if (!quiet) toast(VTXT[v]);
}
$('#viewsel').addEventListener('change', (e) => setView(e.target.value));
const RARR = ring7.map(() => {
  const m = new THREE.Mesh(
    new THREE.ConeGeometry(1.1, 3.4, 10),
    new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: 0.75 }),
  );
  scene.add(m);
  return m;
});
