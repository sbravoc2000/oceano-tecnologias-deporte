const IAC = new THREE.Color('#d9b8ff');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOT = reduced ? 0.15 : 1;
const R = 66,
  BR = 9,
  BRIA = 12,
  K = 42,
  MAXD = Math.log10(12027);
const yOf = (yr) => -K * Math.log10(Math.max(1, 2027 - yr));
const sToYear = (s) => Math.round(2027 - Math.pow(10, MAXD * (1 - s)));
const yearToS = (yr) => 1 - Math.log10(Math.max(1, 2027 - yr)) / MAXD;

const AREAS = DATA.areas,
  A = {};
const ring7 = AREAS.filter((a) => !a.core),
  CORE = ['ia', 'se', 'el'].map((id) => AREAS.find((a) => a.id === id)).filter(Boolean);
const HW = (2 * Math.PI) / 40,
  HR = 8.5;
CORE.forEach((a, k) => {
  a.hph = (k * 2 * Math.PI) / 3 + 0.4;
  a.hk = k;
});
ring7.forEach((a, i) => {
  const ang = (i / ring7.length) * Math.PI * 2 - Math.PI / 2;
  a.cx = Math.cos(ang) * R;
  a.cz = Math.sin(ang) * R;
});
AREAS.forEach((a, i) => {
  if (a.core) {
    a.cx = 0;
    a.cz = 0;
  }
  a.br = a.center ? BRIA : BR;
  a.ph = i * 1.3;
  a.col = new THREE.Color(a.color);
  a.on = true;
  A[a.id] = a;
});
const byId = {};
const N = DATA.nodes.map((n) => {
  const a = A[n.area],
    h1 = hash(n.id),
    h2 = hash(n.id + 'z'),
    by = yOf(n.year);
  let bx, bz;
  if (a.core) {
    const an = by * HW + a.hph + (n.strand - (a.strands.length - 1) / 2) * 0.2 + (h2 - 0.5) * 0.1,
      r = HR + (h1 - 0.5) * 1.6 + (n.strand % 2) * 0.9;
    bx = Math.cos(an) * r;
    bz = Math.sin(an) * r;
  } else {
    const sa = (n.strand * Math.PI * 2) / a.strands.length + a.ph,
      rr = 4.5 + h1 * 3;
    bx = a.cx + Math.cos(sa) * rr + (h2 - 0.5) * 2;
    bz = a.cz + Math.sin(sa) * rr + (h1 - 0.5) * 2;
  }
  return (byId[n.id] = Object.assign({}, n, { kind: 'n', bx, bz, by, pos: new THREE.Vector3() }));
});
const adj = {};
const link = (id, o) => (adj[id] = adj[id] || []).push(o);
DATA.edges.forEach((e) => {
  link(e.src, { o: e.dst, k: e.kind, d: 1, note: e.note });
  link(e.dst, { o: e.src, k: e.kind, d: 0, note: e.note });
});

// escena
const tank = $('#tank');
const renderer = (() => {
  try {
    return new THREE.WebGLRenderer({
      antialias: new URLSearchParams(location.search).get('calidad') === 'alta' || (navigator.hardwareConcurrency>=6 && devicePixelRatio<=1 && new URLSearchParams(location.search).get('calidad')!=='baja'),
      alpha: true,
    });
  } catch (e) {
    noGL('Este navegador o equipo no pudo iniciar el modo 3D (WebGL).');
    throw new Error('Sin WebGL: modo catálogo');
  }
})();
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
renderer.setClearColor(0x000000, 0);
tank.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.5, 2000);
scene.add(new THREE.AmbientLight(0x6fa8bd, 0.75));
const dl = new THREE.DirectionalLight(0xd8f6ff, 0.9);
dl.position.set(30, 100, 40);
scene.add(dl);

function tex(draw) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  draw(c.getContext('2d'));
  return new THREE.CanvasTexture(c);
}
const glowT = tex((g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,255,255,1)');
  r.addColorStop(0.22, 'rgba(255,255,255,.5)');
  r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
});
const ringT = tex((g) => {
  g.strokeStyle = '#fff';
  g.lineWidth = 7;
  g.setLineDash([22, 12]);
  g.beginPath();
  g.arc(64, 64, 52, 0, Math.PI * 2);
  g.stroke();
});
const haloT = tex((g) => {
  g.strokeStyle = '#fff';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(64, 64, 50, 0, Math.PI * 2);
  g.stroke();
});
const sprite = (t, col, sc, op) => {
  const s = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: t,
      color: col,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
      opacity: op,
    }),
  );
  s.scale.set(sc, sc, 1);
  return s;
};
const glow = (col, sc, op) => sprite(glowT, col, sc, op);
function fade(col, n, a, b) {
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = a + ((b - a) * i) / (n - 1);
    c[i * 3] = col.r * k;
    c[i * 3 + 1] = col.g * k;
    c[i * 3 + 2] = col.b * k;
  }
  return c;
}
function mkLine(n, colors, op, hex) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  if (colors) g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const l = new THREE.Line(
    g,
    new THREE.LineBasicMaterial({
      vertexColors: !!colors,
      color: hex || 0xffffff,
      transparent: true,
      opacity: op,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  l.frustumCulled = false;
  scene.add(l);
  return l;
}
function setPts(line, pts) {
  const p = line.geometry.attributes.position;
  for (let i = 0; i < pts.length; i++) p.setXYZ(i, pts[i].x, pts[i].y, pts[i].z);
  p.needsUpdate = true;
  line.geometry.setDrawRange(0, pts.length);
}
const sway = (y, bellY, ph, t) => {
  const a = Math.min(5, Math.max(0, bellY - y) * 0.05) * MOT;
  return [Math.sin(t * 0.6 + y * 0.05 + ph) * a, Math.cos(t * 0.5 + y * 0.045 + ph * 1.3) * a];
};
const V = (x, y, z) => new THREE.Vector3(x, y, z);
