// calamar del mocap: nada por el linaje de la captura de movimiento, del Hombre de Vitruvio a OpenCap
const MOC = (DATA.mocap || []).map((id) => byId[id]).filter(Boolean);
const SQ = (() => {
  const g = new THREE.Group(),
    C = new THREE.Color('#ff9ec4');
  const cuerpo = fauna.crear('calamar');
  g.add(cuerpo, glow(C, 16, 0.3));
  scene.add(g);
  return {
    g,
    cuerpo,
    route: mkLine(240, fade(C, 240, 0.15, 0.85), 0.65),
    pos: V(0, 0, 0),
    u: 0,
    stop: null,
    lb: null,
    shown: false,
  };
})();
// lobo marino de la ruta andina y peruana
const AND = (DATA.andes || []).map((id) => byId[id]).filter(Boolean);
const LM = (() => {
  const g = new THREE.Group(),
    C = new THREE.Color('#e0a86a');
  const mat = new THREE.MeshPhongMaterial({ color: C, emissive: new THREE.Color('#3a2410'), shininess: 70 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 14), mat);
  body.scale.set(1.5, 1.35, 4.2);
  const head = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 12), mat);
  head.scale.set(1.05, 1, 1.25);
  head.position.set(0, 0.9, 4.3);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), mat);
  snout.position.set(0, 0.65, 5.5);
  const eg = new THREE.SphereGeometry(0.26, 10, 8),
    em = new THREE.MeshBasicMaterial({ color: 0x140c06 }),
    e1 = new THREE.Mesh(eg, em),
    e2 = new THREE.Mesh(eg, em);
  e1.position.set(0.55, 1.35, 5);
  e2.position.set(-0.55, 1.35, 5);
  const fg = new THREE.SphereGeometry(1, 12, 8),
    mk = (x, y, z, sx, sz) => {
      const m = new THREE.Mesh(fg, mat);
      m.scale.set(sx, 0.14, sz);
      const piv = new THREE.Group();
      piv.position.set(x, y, z);
      m.position.x = Math.sign(x) * sx * 0.8;
      piv.add(m);
      g.add(piv);
      return piv;
    };
  const fl = mk(1.2, -0.5, 1.4, 1.7, 0.8),
    fr = mk(-1.2, -0.5, 1.4, 1.7, 0.8),
    rl = mk(0.6, -0.2, -4.1, 0.7, 1.6),
    rr = mk(-0.6, -0.2, -4.1, 0.7, 1.6);
  const wm = new THREE.LineBasicMaterial({ color: 0xfff3d6, transparent: true, opacity: 0.7 }),
    wp = [];
  for (const sx of [1, -1])
    for (let k = 0; k < 3; k++)
      wp.push(V(sx * 0.35, 0.55 - k * 0.12, 5.7), V(sx * 1.4, 0.75 - k * 0.25, 5.9));
  g.add(
    body,
    head,
    snout,
    e1,
    e2,
    new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wp), wm),
    glow(C, 16, 0.45),
  );
  g.scale.setScalar(1.6);
  scene.add(g);
  return {
    g,
    fl,
    fr,
    rl,
    rr,
    route: mkLine(240, fade(C, 240, 0.15, 0.85), 0.6),
    pos: V(0, 0, 0),
    u: 0.35,
    stop: null,
    lb: null,
    shown: false,
  };
})();
// delfín guía del tour
const DOL = (() => {
  const g = new THREE.Group(),
    cuerpo = fauna.crear('delfin');
  g.add(cuerpo, glow(new THREE.Color('#9cc9ea'), 15, 0.24));
  g.scale.setScalar(1.62);
  g.visible = false;
  scene.add(g);
  return { g, cuerpo, pos: V(0, 30, 60), prev: V(0, 30, 60), lb: null };
})();
