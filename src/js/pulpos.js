// pulpo de la frontera: un pulpo ámbar que camina por la cima y siembra lo más nuevo
const FRONT = DATA.frontier.map((id) => byId[id]);
const FO = (() => {
  const g = new THREE.Group(),
    C1 = new THREE.Color('#fff0cf'),
    AMB = new THREE.Color('#ffb84d');
  const cuerpo = fauna.crear('frontera');
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(6, 0.24, 8, 72),
    new THREE.MeshBasicMaterial({
      color: C1,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 1.6;
  const beam = new THREE.Mesh(
    new THREE.ConeGeometry(10, 18, 40, 1, true),
    new THREE.MeshBasicMaterial({
      color: AMB,
      transparent: true,
      opacity: 0.07,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  beam.position.y = -7.5;
  const lamps = Array.from({ length: 8 }, (_, k) => {
    const sp = sprite(glowT, C1, 2.6, 1);
    sp.position.set(Math.cos((k / 8) * Math.PI * 2) * 6, 1.6, Math.sin((k / 8) * Math.PI * 2) * 6);
    return sp;
  });
  g.add(beam, cuerpo, halo, glow(AMB, 32, 0.25), ...lamps);
  scene.add(g);
  const legs = FRONT.map((n, k) => ({
    k,
    n,
    line: mkLine(16, fade(C1, 16, 1, 0.4), 1),
    thread: mkLine(24, fade(IAC, 24, 0.85, 0.2), 0.55),
    foot: V(0, 0, 0),
    seed: sprite(glowT, new THREE.Color('#fff0c8'), 3.2, 1),
    t0: k * 0.55,
    suck: Array.from({ length: 4 }, () => {
      const sp = sprite(glowT, AMB, 1.2, 0.95);
      scene.add(sp);
      return sp;
    }),
  }));
  legs.forEach((l) => scene.add(l.seed));
  return { g, legs, cuerpo, halo, pos: V(0, 0, 0), launch: -10, lb: null, shown: false };
})();
// pulpo autómata: analiza en permanencia desde la cima y crea nuevos niveles superiores (siempre con IA)
function mkOcto(col, tipo, extra) {
  const g = new THREE.Group(),
    C = new THREE.Color(col);
  const head = fauna.crear(tipo);
  g.add(head, ...extra);
  scene.add(g);
  const legs = Array.from({ length: 8 }, (_, k) => ({
    k,
    line: mkLine(16, fade(C, 16, 1, 0.4), 1),
    foot: V(0, 40, 0),
  }));
  return { g, head, legs, C, nLegs: 8, pos: V(0, 60, 0), shown: true, lb: null };
}
const radar = new THREE.Mesh(
  new THREE.CircleGeometry(9, 32, 0, 0.9),
  new THREE.MeshBasicMaterial({
    color: 0xc9a8ff,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }),
);
radar.rotation.x = -Math.PI / 2;
radar.position.y = -1.5;
const radarRing = new THREE.Mesh(
  new THREE.TorusGeometry(9, 0.12, 6, 64),
  new THREE.MeshBasicMaterial({
    color: 0xc9a8ff,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
);
radarRing.rotation.x = Math.PI / 2;
radarRing.position.y = -1.5;
const AO = mkOcto('#e2ccff', 'automata', [glow(IAC, 22, 0.28), radar, radarRing]);
AO.radar = radar;
// pulpo con consigna: flota más arriba y solo trabaja cuando recibe una misión
const CO = mkOcto('#a8f4e8', 'consigna', [
  glow(new THREE.Color('#9ff3e6'), 22, 0.24),
  sprite(ringT, GOLD, 11, 0.7),
]);
// tentáculos con función: evidencia, IA y sistema (obligatorios) y los adicionales que la invención necesite
const MAXT = 12,
  ROLES = {
    evidencia: 'Evidencia',
    ia: 'IA',
    sistema: 'Software, hardware, sensor o sistema',
    extra: 'Adicional',
  },
  ROLEC = { evidencia: '#8dffd8', ia: '#d9b8ff', sistema: '#9fd6ff', extra: '#a8f4e8' };
CO.legs.forEach((l, i) => {
  scene.remove(l.line);
  l.line.geometry.dispose();
  l.line = mkLine(
    16,
    fade(new THREE.Color(ROLEC[['evidencia', 'ia', 'sistema'][i] || 'extra']), 16, 1, 0.4),
    1,
  );
});
CO.nLegs = 3;
// pulpo recolector: reúne perlas y cristales, los evalúa y los ordena en las repisas de la cartera
const RCC = new THREE.Color('#ffc7a0');
const RC = mkOcto('#ffc7a0', 'recolector', [
  glow(new THREE.Color('#ffb38a'), 22, 0.24),
  (() => {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(2.8, 0.4, 8, 28),
      new THREE.MeshPhongMaterial({ color: 0xffa06a, emissive: 0x5a2008 }),
    );
    m.rotation.x = Math.PI / 2;
    m.position.y = -2.3;
    return m;
  })(),
]);
RC.pos.set(-60, 60, 0);
const DECS = [
    { k: 'av', n: 'Avanzar a piloto', c: '#8dffb1' },
    { k: 'ma', n: 'Madurar', c: '#ffd166' },
    { k: 'vi', n: 'Vigilar', c: '#9fd6ff' },
    { k: 'ar', n: 'Archivar o fusionar', c: '#a4a4b4' },
  ],
  DECBY = {};
DECS.forEach((d, i) => {
  d.i = i;
  d.col = new THREE.Color(d.c);
  DECBY[d.k] = d;
});
const RACK = {
  c: V(-62, 0, 0),
  g: new THREE.Group(),
  bars: DECS.map((d) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.3, 0.3),
      new THREE.MeshBasicMaterial({
        color: d.col,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    return m;
  }),
  t: V(0, 0, 1),
  d: V(1, 0, 0),
};
RACK.bars.forEach((b) => RACK.g.add(b));
scene.add(RACK.g);
const RW_DEF = { trl: 15, com: 15, evi: 20, imp: 20, via: 15, nov: 15, rie: 10 };
const RCRIT = [
  ['trl', 'Madurez (TRL)', 'M'],
  ['com', 'Madurez de los componentes', 'C'],
  ['evi', 'Evidencia', 'E'],
  ['imp', 'Impacto deportivo', 'I'],
  ['via', 'Viabilidad: costo y acceso', 'V'],
  ['nov', 'Novedad', 'N'],
  ['rie', 'Riesgo (resta)', 'R'],
];
let RW = Object.assign({}, RW_DEF);
const TRLTXT = {
  1: 'principios básicos observados',
  2: 'concepto formulado',
  3: 'prueba de concepto',
  4: 'validado en laboratorio',
  5: 'validado en un entorno relevante',
  6: 'demostrado en un entorno relevante',
  7: 'demostrado en entorno real',
  8: 'sistema completo y calificado',
  9: 'probado en uso real',
};
const NEXTS = {
  1: 'Revisar la evidencia de cada tentáculo y escribir la ficha completa',
  2: 'Profundizar con Claude y diseñar una prueba de concepto',
  3: 'Construir un prototipo y probarlo en el laboratorio',
  4: 'Validar frente al patrón de oro en el laboratorio (LCM)',
  5: 'Piloto con unos 20 deportistas en su entorno',
  6: 'Piloto ampliado con entrenadores',
  7: 'Demostración en competencia',
  8: 'Producción y certificación',
  9: 'Uso rutinario y vigilancia',
};
const COMPM = { pr: 1, n: 0.85, h: 0.7, pt: 0.55, p: 0.5 };
const ACC =
    /bajo costo|libre|abiert|smartphone|celular|tel[eé]fono|python|kinovea|opencap|mediapipe|openpose|arduino|velostat|webcam|navegador|gratuit|consumo masivo/i,
  LABO = /amti|qualisys|vicon|laboratorio|analizador de gases|dxa|resonancia|isocin/i,
  PRIV = /datos|privacidad|salud|biom[eé]tric|consentimiento|video|c[aá]mara/i;
let REC = [],
  RECBY = new Map();
const CAP = { av: 3, ma: 6 };
let recTab = 'todas';
const RCL = { on: true, carry: null, ph: '', order: [], cnt: { av: 0, ma: 0, vi: 0, ar: 0 }, done: 0 };
function legsFor(O, n) {
  while (O.legs.length < n) {
    const k = O.legs.length;
    O.legs.push({ k, line: mkLine(16, fade(O.C, 16, 1, 0.4), 1), foot: O.pos.clone() });
  }
  O.nLegs = n;
}
// perlas: cada invención inscrita es un nodo superior atado a sus nodos
const PEARLS = [],
  PMAP = new Map(),
  pearlGeo = new THREE.SphereGeometry(2.2, 24, 16),
  crystalGeo = new THREE.OctahedronGeometry(2.3);
