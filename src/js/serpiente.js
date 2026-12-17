// serpiente de la evidencia: posicionamientos, consensos y metaanálisis sobre lo que hace avanzar al deporte
const TEMAC = {
  'Deporte adaptado y calzado': '#99f7e5',
  Fuerza: '#ffd166',
  'Velocidad (VBT)': '#ff9f6b',
  'Potencia y salto': '#ffb3d1',
  Sprint: '#ff7a7a',
  Resistencia: '#7fe0ff',
  'Prevención y retorno': '#8dffb1',
  'Nutrición y salud': '#d0ff7a',
  'Monitoreo y recuperación': '#b9a2ff',
  'IA aplicada': '#e0c8ff',
  'Salud mental': '#ffc6e8',
};
const EVD = (DATA.evid || []).map((e) =>
  Object.assign({}, e, {
    kind: 'e',
    by: yOf(e.year),
    pos: V(0, 0, 0),
    col: new THREE.Color(TEMAC[e.tema] || '#ffe1a0'),
    shown: false,
  }),
);
const EVBY = {};
EVD.forEach((e) => (EVBY[e.id] = e)); // Espaciar las escamas vecinas sin alterar el orden ni el año de la ficha.
{
  let anterior = Infinity;
  for (const e of [...EVD].sort((a, b) => b.year - a.year)) {
    e.by = Math.min(e.by, anterior - 0.62);
    anterior = e.by;
  }
}
if (/[?&]debug/.test(location.search))
  window.__OC = {
    EVD,
    get SER() {
      return SER;
    },
    get REC() {
      return REC;
    },
    get RCL() {
      return RCL;
    },
    get RCP() {
      return RC.pos;
    },
    get PEARLS() {
      return PEARLS;
    },
    scr: (p) => scr(p.clone()),
    get sel() {
      return sel;
    },
    get selEv() {
      return selEv;
    },
  };
const SER = (() => {
  const RS = 96,
    yT = Math.min(...EVD.map((e) => e.by), -60) - 12,
    NS = 420,
    C = new THREE.Color('#2fd6a8');
  const mat = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    emissive: new THREE.Color('#0d3a30'),
    shininess: 90,
  });
  const body = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), mat, NS);
  body.frustumCulled = false;
  for (let i = 0; i < NS; i++) {
    const t = i / (NS - 1),
      c = C.clone().lerp(new THREE.Color('#7ff5d0'), 0.5 + 0.5 * Math.sin(i * 0.9));
    body.setColorAt(i, c);
  }
  scene.add(body);
  const finM = new THREE.MeshPhongMaterial({
      color: 0x9ffff0,
      emissive: 0x0d3a30,
      transparent: true,
      opacity: 0.85,
    }),
    NF = 36,
    fins = new THREE.InstancedMesh(new THREE.ConeGeometry(0.55, 2.2, 6), finM, NF);
  fins.frustumCulled = false;
  scene.add(fins);
  const hm = new THREE.MeshPhongMaterial({ color: C, emissive: new THREE.Color('#0d3a30'), shininess: 100 }),
    head = new THREE.Group();
  const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), hm);
  skull.scale.set(1.6, 1.3, 2.7);
  const jaw = new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.6, 14), hm);
  jaw.rotation.x = Math.PI / 2;
  jaw.position.set(0, -0.5, 3.6);
  const hornG = new THREE.ConeGeometry(0.35, 2.6, 8),
    h1 = new THREE.Mesh(hornG, finM),
    h2 = new THREE.Mesh(hornG, finM);
  h1.position.set(1, 1.9, -0.6);
  h1.rotation.set(-0.6, 0, -0.35);
  h2.position.set(-1, 1.9, -0.6);
  h2.rotation.set(-0.6, 0, 0.35);
  const eg = new THREE.SphereGeometry(0.4, 10, 8),
    em = new THREE.MeshBasicMaterial({ color: 0xfff3a0 }),
    e1 = new THREE.Mesh(eg, em),
    e2 = new THREE.Mesh(eg, em);
  e1.position.set(1.5, 0.7, 1.6);
  e2.position.set(-1.5, 0.7, 1.6);
  head.add(skull, jaw, h1, h2, e1, e2, glow(C, 22, 0.5));
  scene.add(head);
  const scaleG = new THREE.OctahedronGeometry(2.4);
  EVD.forEach((e) => {
    e.m = new THREE.Mesh(
      scaleG,
      new THREE.MeshPhongMaterial({
        color: e.col,
        emissive: e.col.clone().multiplyScalar(0.35),
        shininess: 120,
        transparent: true,
        opacity: e.ev === 'A' ? 1 : 0.82,
      }),
    );
    e.gl = glow(e.col, 10, 0.7);
    scene.add(e.m, e.gl);
    e.th = e.techs.map((id) => ({ id, line: mkLine(20, fade(e.col, 20, 0.9, 0.25), 0.16) }));
  });
  const P = (y, T, o) => {
    const an = ((y - yT) * 2 * Math.PI * 1.6) / 95 + 0.9,
      r = RS + Math.sin(y * 0.35 - T * 1.6) * 3 + (o || 0);
    return o === undefined
      ? V(Math.cos(an) * r, y + Math.sin(y * 0.5 - T * 1.2) * 1.2, Math.sin(an) * r)
      : V(Math.cos(an) * r, y + Math.sin(y * 0.5 - T * 1.2) * 1.2, Math.sin(an) * r);
  };
  return { body, fins, head, NS, NF, yT, P, bp: [], headPos: V(0, 0, 0), pos: V(0, 0, 0), lb: null };
})();
function launchFO() {
  FO.launch = T;
}
