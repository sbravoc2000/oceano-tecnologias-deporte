// Una geometría dinámica por textura, incluso en las capas con 1 570 fichas.
function crearLoteLuz(textura) {
  const geometria = new THREE.BufferGeometry();
  const buffer = (k) =>
    new THREE.BufferAttribute(new Float32Array(N.length * k), k).setUsage(THREE.DynamicDrawUsage);
  const posicion = buffer(3),
    tinte = buffer(4),
    lado = buffer(1);
  geometria.setAttribute('position', posicion);
  geometria.setAttribute('tinta', tinte);
  geometria.setAttribute('diametro', lado);
  const material = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    uniforms: { trama: { value: textura }, alto: { value: 1 } },
    vertexShader:
      'attribute vec4 tinta;attribute float diametro;uniform float alto; varying vec4 luz;void main(){luz=tinta;vec4 punto=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*punto;gl_PointSize=clamp(diametro*alto*projectionMatrix[1][1]/max(0.01,-2.*punto.z),1.,480.);}',
    fragmentShader:
      'uniform sampler2D trama; varying vec4 luz; void main(){gl_FragColor=texture2D(trama,gl_PointCoord)*luz;}',
  });
  const puntos = new THREE.Points(geometria, material);
  puntos.frustumCulled = false;
  scene.add(puntos);
  let n = 0;
  function agregar(p, col, size, op) {
    posicion.setXYZ(n, p.x, p.y, p.z);
    lado.setX(n, size);
    tinte.setXYZW(n, col.r, col.g, col.b, op);
    n++;
  }
  function enviar() {
    material.uniforms.alto.value = renderer.domElement.height;
    puntos.visible = !!n;
    geometria.setDrawRange(0, n);
    if (n)
      for (const a of [posicion, lado, tinte]) {
        a.updateRange.count = n * a.itemSize;
        a.needsUpdate = true;
      }
    n = 0;
  }
  return { agregar, enviar };
}
const luces8 = crearLoteLuz(glowT),
  anillos8 = crearLoteLuz(haloT);
const esferaLigera = new THREE.SphereGeometry(1, 6, 4);
// Una sola llamada de dibujo por combinación de forma y nivel de verificación.
const GEO = {
  p: new THREE.SphereGeometry(1, 10, 7),
  pt: new THREE.OctahedronGeometry(1.3),
  pr: new THREE.BoxGeometry(1.5, 1.5, 1.5),
  h: new THREE.TetrahedronGeometry(1.4),
  n: new THREE.CylinderGeometry(1.2, 1.2, 0.55, 6),
};
const PS = [0, 0.8, 1.05, 1.4],
  lotes = new Map(),
  molde = new THREE.Object3D();
N.forEach((n) => {
  const a = A[n.area],
    clave = n.type + n.ev;
  if (!lotes.has(clave)) {
    const capacidad = N.filter((p) => p.type + p.ev === clave).length;
    const m = new THREE.InstancedMesh(
      GEO[n.type],
      new THREE.MeshBasicMaterial({
        wireframe: n.ev === 'C',
        transparent: n.ev === 'B',
        opacity: n.ev === 'B' ? 0.77 : 1,
      }),
      capacidad,
    );
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.setColorAt(0, a.col);
    m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    lotes.set(clave, m);
    scene.add(m);
  }
  n.lote = lotes.get(clave);
  n.tamanoLuz = (n.ev === 'A' ? 6 : 4.5) + n.peso * 2.2;
  n.haloIA = n.ai && !a.core;
});

// pulpos
const GOLD = new THREE.Color('#ffe1a0');

const kinCerca81=fauna.crear('dorado',false,true),kinLejos81=fauna.crear('dorado');
const P = DATA.pulpos.map((d, i) => {
  const L = d.links.map((l) => byId[l]);
  let bx = 0,
    bz = 0;
  L.forEach((n) => {
    bx += n.bx;
    bz += n.bz;
  });
  bx = (bx / L.length) * 0.8;
  bz = (bz / L.length) * 0.8;
  const g = new THREE.Group();
  const head = fauna.crear('dorado',false,d.id==='kinovea');
  head.position.y = -0.68;
  // Los pulpos conservan su superficie. La letra de la ficha comunica la verificación.
  head.scale.setScalar(d.id==='kinovea'?.88:.7);
  g.add(head, glow(GOLD, 11, 0.3));
  if (d.ai) {
    const h = sprite(haloT, IAC, 7, 0.8);
    g.add(h);
  }
  scene.add(g);
  const arms = L.map((n) => {
    const dots = [glow(GOLD, 2.2, 0.95), glow(GOLD, 2.2, 0.95)];
    dots.forEach((s) => scene.add(s));
    return { n, line: mkLine(28, fade(GOLD, 28, 0.12, 0.8), 0.75), dots };
  });
  return (byId[d.id] = Object.assign({}, d, {
    kind: 'p',
    type: 'cv',
    bx,
    bz,
    by: yOf(d.year),
    ph: i * 2.1,
    g,
    arms,
    pos: new THREE.Vector3(),
  }));
});
const ALL = N.concat(P);

// aristas entre áreas
const XE = DATA.edges
  .filter(
    (e) =>
      e.kind === 'Impulso IA' ||
      e.kind === 'Transferencia' ||
      e.kind === 'Regulación' ||
      e.kind === 'Habilita',
  )
  .map((e, i) => {
    const ia = e.kind === 'Impulso IA',
      col = ia
        ? IAC
        : e.kind === 'Regulación'
          ? new THREE.Color('#ff7a7a')
          : e.kind === 'Habilita'
            ? new THREE.Color('#ffd27a')
            : new THREE.Color('#bfe6f0');
    const o = {
      e,
      s: byId[e.src],
      d: byId[e.dst],
      ia,
      i,
      line: mkLine(28, fade(col, 28, ia ? 0.25 : 0.15, ia ? 0.95 : 0.6), ia ? 0.8 : 0.55),
    };
    if (ia) {
      o.dots = [sprite(glowT, IAC, 2, 0.95), sprite(glowT, IAC, 2, 0.95)];
      o.dots.forEach((s) => scene.add(s));
    }
    return o;
  });

// estaciones de la IA: anillos de primavera, invierno y deshielo alrededor de la medusa central
const SCOL = { primavera: '#9dffb8', invierno: '#cfeeff', deshielo: '#ffe7a3' },
  SOP = { primavera: 0.07, invierno: 0.2, deshielo: 0.05 };
const SEAS = (DATA.seasons || []).map((d, i) => {
  const yt = yOf(d.b),
    yb = yOf(d.a),
    h = Math.max(0.6, yt - yb),
    col = new THREE.Color(SCOL[d.kind]);
  const g = new THREE.Group();
  g.position.y = (yt + yb) / 2;
  const cyl = new THREE.Mesh(
    new THREE.CylinderGeometry(14.5, 14.5, h, 48, 1, true),
    new THREE.MeshBasicMaterial({
      color: col,
      transparent: true,
      opacity: SOP[d.kind],
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  g.add(cyl);
  [h / 2, -h / 2].forEach((y) => {
    const t = new THREE.Mesh(
      new THREE.TorusGeometry(14.5, d.kind === 'invierno' ? 0.22 : 0.1, 6, 64),
      new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: d.kind === 'invierno' ? 0.85 : 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    t.rotation.x = Math.PI / 2;
    t.position.y = y;
    g.add(t);
  });
  if (d.kind === 'invierno') {
    for (let k = 0; k < 26; k++) {
      const f = sprite(glowT, col, 1.3, 0.9),
        an = (k / 26) * Math.PI * 2;
      f.position.set(Math.cos(an) * 14.5, (hash(d.name + k) - 0.5) * h, Math.sin(an) * 14.5);
      g.add(f);
    }
  }
  scene.add(g);
  return Object.assign({}, d, { g, cyl, ym: (yt + yb) / 2 });
});
