// medusas
function campana8(r) {
  const geo = new THREE.SphereGeometry(r, 48, 10, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      y = p.getY(i),
      z = p.getZ(i),
      a = Math.atan2(z, x);
    const f = Math.pow(1 - y / r, 2);
    const onda = Math.cos(16 * a),
      radio = 1 + f * 0.023 * onda;
    p.setXYZ(i, x * radio, y - f * (0.76 - 0.53 * onda), z * radio);
  }
  geo.computeVertexNormals();
  return geo;
}
AREAS.forEach((a) => {
  if (a.core) {
    a.strandL = [];
    a.frills = [];
    return;
  }
  const r = a.br,
    g = new THREE.Group();
  const bell = new THREE.Mesh(
    campana8(r),
    new THREE.MeshPhongMaterial({
      color: a.col,
      emissive: a.col.clone().multiplyScalar(0.35),
      transparent: true,
      opacity: a.center ? 0.26 : 0.3,
      side: THREE.DoubleSide,
      depthWrite: false,
      shininess: 90,
    }),
  );
  const inner = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.6, 20, 9, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({
      color: a.col,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(r, 0.17, 5, 54),
    new THREE.MeshBasicMaterial({
      color: a.col,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  rim.rotation.x = Math.PI / 2;
  const gl = glow(a.col, a.center ? 46 : 34, a.center ? 0.4 : 0.33);
  gl.position.y = 3;
  // Nervaduras y una orla ondulada en una sola geometría estática por campana.
  const trazos = [];
  function linea(fn, pasos) {
    let p = fn(0);
    for (let i = 1; i <= pasos; i++) {
      const q = fn(i / pasos);
      trazos.push(...p, ...q);
      p = q;
    }
  }
  for (let j = 0; j < 16; j++) {
    linea((t) => {
      const an = (Math.PI * j) / 8 + 0.13 * Math.sin(t * 5),
        u = (t * Math.PI) / 2;
      return [r * Math.sin(u) * Math.cos(an), r * Math.cos(u), r * Math.sin(u) * Math.sin(an)];
    }, 14);
  }
  linea(
    (t) => [
      r * Math.cos(2 * Math.PI * t),
      -1 + 0.52 * Math.cos(32 * Math.PI * t),
      r * Math.sin(2 * Math.PI * t),
    ],
    144,
  );
  const filamentos = new THREE.BufferGeometry();
  filamentos.setAttribute('position', new THREE.Float32BufferAttribute(trazos, 3));
  const canales = new THREE.LineSegments(
    filamentos,
    new THREE.LineBasicMaterial({
      color: a.col.clone().lerp(new THREE.Color(0xffffff), 0.35),
      opacity: 0.36,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  g.add(bell, inner, rim, gl, canales);
  scene.add(g);
  a.g = g;
  a.bell81=bell; a.membrana=bell.geometry.attributes.position.array.slice();
  a.strandL = a.strands.map((s, i) => ({
    i,
    ang: (i * Math.PI * 2) / a.strands.length + a.ph,
    line: mkLine(64, fade(a.col, 64, 1, 0.12), 0.95),
    nodes: N.filter((n) => n.area === a.id && n.strand === i).sort((x, y) => y.year - x.year),
  }));
  a.frills = Array.from({ length: a.center ? 12 : 8 }, (_, i, arr) => ({
    ang: (i / (a.center ? 12 : 8)) * Math.PI * 2 + 0.2,
    len: 9 + hash(a.id + i) * 18,
    line: mkLine(14, fade(a.col, 14, 0.75, 0), 0.8),
  }));
});

// núcleo en triple hélice: IA, señales y matemática, electrónica y cómputo
class HelixC extends THREE.Curve {
  constructor(ph, y0, y1) {
    super();
    this.ph = ph;
    this.y0 = y0;
    this.y1 = y1;
  }
  getPoint(t, o = new THREE.Vector3()) {
    const y = this.y0 + (this.y1 - this.y0) * t,
      an = y * HW + this.ph;
    return o.set(Math.cos(an) * HR, y, Math.sin(an) * HR);
  }
}
const HSEG = 256,
  HRAD = 6,
  CTOP = 13;
CORE.forEach((a) => {
  const ys = N.filter((n) => n.area === a.id).map((n) => n.by);
  a.y0 = Math.min(...ys) - 6;
  a.y1 = CTOP;
  a.tube = new THREE.Mesh(
    new THREE.TubeGeometry(new HelixC(a.hph, a.y0, a.y1), HSEG, 0.55, HRAD, false),
    new THREE.MeshPhongMaterial({
      color: a.col,
      emissive: a.col.clone().multiplyScalar(0.5),
      transparent: true,
      opacity: 0.62,
      shininess: 90,
      depthWrite: false,
    }),
  );
  scene.add(a.tube);
});
const RUNG = (() => {
  const ymin = Math.min(...CORE.map((a) => a.y0)),
    pos = [],
    col = [],
    ys = [];
  let j = 0;
  for (let y = ymin; y <= CTOP; y += 2.4, j++) {
    const a = CORE[j % 3],
      b = CORE[(j + 1) % 3];
    if (y < a.y0 || y < b.y0) continue;
    for (const [c, w] of [
      [a, 1],
      [b, 1],
    ]) {
      const an = y * HW + c.hph;
      pos.push(Math.cos(an) * HR, y, Math.sin(an) * HR);
      col.push(c.col.r * 0.7, c.col.g * 0.7, c.col.b * 0.7);
    }
    ys.push(y);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const l = new THREE.LineSegments(
    g,
    new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  l.frustumCulled = false;
  scene.add(l);
  return { l, ys };
})();
const CROWN = (() => {
  const g = new THREE.Group();
  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(4.6, 0.9, 220, 14, 2, 3),
    new THREE.MeshPhongMaterial({
      color: 0xf4eeff,
      emissive: 0x3c2e62,
      shininess: 110,
      transparent: true,
      opacity: 0.9,
    }),
  );
  g.add(knot, glow(new THREE.Color('#e6d6ff'), 38, 0.42));
  CORE.forEach((a) => {
    const s = glow(a.col, 15, 0.65);
    s.position.set(Math.cos(a.hph) * 6, 0, Math.sin(a.hph) * 6);
    g.add(s);
  });
  scene.add(g);
  return { g, knot };
})();
