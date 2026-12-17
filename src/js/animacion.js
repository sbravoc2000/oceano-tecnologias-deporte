// animación
let selPearl = null;
function animOcto(O, goal, tied, spd) {
  const dir = goal.clone().sub(O.pos);
  O.pos.lerp(goal, reduced ? 1 : spd);
  O.g.position.copy(O.pos);
  if (dir.length() > 0.3) {
    O.g.lookAt(O.pos.x + dir.x, O.pos.y, O.pos.z + dir.z);
    O.g.rotateY(-Math.PI / 2);
  }
  const nL = O.nLegs || 8,
    gv = O.g.visible !== false;
  for (const l of O.legs) {
    l.line.visible = gv && l.k < nL && !!tied[l.k];
    if (!l.line.visible) continue;
    const tie = tied[l.k],
      ang = (l.k / nL) * Math.PI * 2 + T * 0.2,
      rr = 7 + Math.sin(T * 2 + l.k) * 1.5;
    const free = V(
      O.pos.x + Math.cos(ang) * rr,
      O.pos.y - 6 + Math.sin(T * 2.5 + l.k * 0.8) * 2,
      O.pos.z + Math.sin(ang) * rr,
    );
    l.foot.lerp(tie ? tie.n.pos : free, reduced ? 1 : tie ? 0.12 : 0.3);
    const body = V(O.pos.x, O.pos.y - 1.3, O.pos.z);
    const knee = tie
      ? V((body.x + l.foot.x) / 2, Math.max(body.y, l.foot.y) + 5, (body.z + l.foot.z) / 2)
      : V(O.pos.x + Math.cos(ang) * 4, O.pos.y - 3, O.pos.z + Math.sin(ang) * 4);
    setPts(l.line, new THREE.CatmullRomCurve3([body, knee, l.foot.clone()]).getPoints(15));
  }
}
let last = performance.now(),
  T = 0,
  FROZEN = reduced;
launchFO();
const QP = new URLSearchParams(location.search),
  FPSON = QP.has('fps'),
  fpsEl = $('#fps');
// Vista lejana. Un registro por área, rama y década, más todos los hitos y la selección.
const muestra81 = new Map();
for (const n of N) {
  const clave = [n.area, n.strand, decada(n)].join('/');
  const otro = muestra81.get(clave);
  if (!otro || n.peso > otro.peso || (n.peso === otro.peso && n.ev < otro.ev)) muestra81.set(clave, n);
}
const decenios81 = new Set(muestra81.values());
const cuerpoS81 = SER.body.geometry,
  serpienteLejos81 = new THREE.SphereGeometry(1, 6, 4);
let QLOW =
    QP.get('calidad') === 'baja' ||
    (QP.get('calidad') !== 'alta' && (navigator.hardwareConcurrency || 2) <= 2),
  fAcc = 0,
  fN = 0,
  fT0 = performance.now(),
  fpsNow = 60;
function setLow(on) {
  QLOW = on;
  renderer.setPixelRatio(on ? (W > 1000 ? 0.7 : 0.78) : Math.min(devicePixelRatio || 1, 2));
  resize();
}
if (QLOW) setLow(true);
if (FPSON) fpsEl.hidden = false;
const motBtn = $('#motion');
function setFrozen(f) {
  FROZEN = f;
  motBtn.setAttribute('aria-pressed', f);
  motBtn.textContent = f ? 'Reanudar animación' : 'Pausar animación';
}
setFrozen(FROZEN);
motBtn.addEventListener('click', () => setFrozen(!FROZEN));
function frame(now) {
  inmersion.entorno();
  if (taller.activo() || $('#mar8').open) {
    last = now;
    fT0 = now;
    fAcc = fN = 0;
    requestAnimationFrame(frame);
    return;
  }
  if (galeria.activa()) {
    galeria.dibujar(now);
    last = now;
    fT0 = now;
    fAcc = 0;
    fN = 0;
    requestAnimationFrame(frame);
    return;
  }
  if (!$('#inicio').hidden || mascara !== 'oceano' || CAT.isOpen()) {
    if (playing && $('#inicio').hidden && !CAT.isOpen()) {
      setTime(curS + (now - last) / 20000);
      if (curS >= 1) setPlay(false);
    }
    last = now;
    fT0 = now;
    fAcc = 0;
    fN = 0;
    requestAnimationFrame(frame);
    return;
  }
  const raw = Math.max(0, now - last) / 1000,
    dt0 = Math.min(0.05, raw),
    dt = FROZEN ? 0 : dt0;
  last = now;
  T += dt * MOT;
  fAcc += raw;
  fN++;
  if (now - fT0 > 3000) {
    fpsNow = fN / fAcc;
    fAcc = 0;
    fN = 0;
    fT0 = now;
    if (
      QP.get('calidad') !== 'alta' &&
      !QLOW &&
      fpsNow < (W < 700 ? 30 : 50) &&
      now > 2900 &&
      !document.hidden
    )
      setLow(true);
    if (FPSON) fpsEl.textContent = `${fpsNow.toFixed(0)} cuadros/s · calidad ${QLOW ? 'baja' : 'normal'}`;
  }
  if (playing) {
    setTime(curS + dt0 / 20);
    if (curS >= 1) setPlay(false);
  }
  if (!reduced && !FROZEN && now - lastI > 5000 && !sel && card.hidden) G.az += dt * 0.05;
  if (reduced) {
    az = G.az;
    pol = G.pol;
    dist = G.dist;
    tgt.copy(G.tgt);
  }
  az += (G.az - az) * 0.1;
  pol += (G.pol - pol) * 0.1;
  dist += (G.dist - dist) * 0.1;
  tgt.lerp(G.tgt, 0.08);
  vida81.camara(now, dt0);
  camera.position.set(
    tgt.x + dist * Math.sin(pol) * Math.cos(az),
    tgt.y + dist * Math.cos(pol),
    tgt.z + dist * Math.sin(pol) * Math.sin(az),
  );
  camera.lookAt(tgt);
  const cerca81 = sel?.kind === 'p' && !card.hidden && !TOUR.on && !presOn;
  if (cerca81)
    camera.setViewOffset(W, H, W >= 900 ? Math.min(W * 0.14, 190) : 0, W < 700 ? H * 0.196 : 0, W, H);
  else if (camera.view?.enabled) camera.clearViewOffset();
  const bellY = surfY + 10;
  let maxL = 1;
  for (const p of PEARLS) if (p.lvl > maxL) maxL = p.lvl;
  const pBase = bellY + 22,
    aoAlt = pBase + (maxL - 1) * 5 + 9,
    coAlt = aoAlt + 14;
  {
    const sk = sel || selEv;
    if (sk !== SELP) {
      SELP = sk;
      SELN = new Set(sel ? (adj[sel.id] || []).map((c) => c.o) : selEv ? selEv.techs : []);
    }
  }
  for (const m of lotes.values()) m.count = 0;
  const vf = reduced ? 1 : Math.min(1, dt0 * 2.4),
    VT = VIEW === 'tipo';
  const despejar = vida81.progresivo();
  for (const n of N) {
    const a = A[n.area],
      sw = a.core ? [0, 0] : sway(n.by, bellY, a.ph + n.strand * 1.7, T);
    let tx = n.bx + sw[0],
      tz = n.bz + sw[1];
    if (!a.core) {
      if (!VT && n.gx !== undefined) {
        tx = n.gx + sw[0] * 0.4;
        tz = n.gz + sw[1] * 0.4;
      }
      if (n.px === undefined) {
        n.px = tx;
        n.pz = tz;
      }
      n.px += (tx - n.px) * vf;
      n.pz += (tz - n.pz) * vf;
      tx = n.px;
      tz = n.pz;
    }
    n.pos.set(tx, n.by, tz);
    n.vis = n.year <= curYear && a.on;
    n.shown =
      nodeOn(n) &&
      ((L('menores') &&
        (!cerca81 || sel.links.includes(n.id)) &&
        (!despejar ||
          decenios81.has(n) ||
          (dist < 170 && n.pos.distanceToSquared(tgt) < 625) ||
          n.pulse > 0 ||
          sel?.links?.includes(n.id))) ||
        n.peso >= 3 ||
        n === sel ||
        SELN.has(n.id));
    const dim = iaMode && !n.ai;
    n.pulse = Math.max(0, (n.pulse || 0) - dt * 1.2);
    if (!n.shown) continue;
    if (!dim && (n.peso === 3 || n === sel || n.pulse > 0 || (!QLOW && dist < 70)))
      luces8.agregar(n.pos, a.col, n.tamanoLuz * (1 + 0.25 * n.pulse), n.ev === 'C' ? 0.25 : 0.6);
    if (n.haloIA) anillos8.agregar(n.pos, IAC, 4.6 + n.peso, iaMode ? 1 : 0.6);
    molde.position.copy(n.pos);
    molde.rotation.set(T * 0.3, T * 0.4 + n.bx, 0);
    molde.scale.setScalar(PS[n.peso] * (dim ? 0.55 : iaMode ? 1.3 : 1) * (1 + n.pulse * 1.4));
    molde.updateMatrix();
    const m = n.lote;
    m.setMatrixAt(m.count, molde.matrix);
    m.setColorAt(m.count++, a.col);
  }
  luces8.enviar();
  anillos8.enviar();
  for (const [clave, m] of lotes) {
    if (clave[0] === 'p' && clave.length === 2) m.geometry = QLOW && dist > 92 ? esferaLigera : GEO.p;
    m.visible = m.count > 0;
    if (m.visible) {
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor.needsUpdate = true;
    }
  }
  for (const a of AREAS) {
    if (a.core) {
      const on = a.on;
      a.tube.visible = on;
      if (on) {
        const f = cl((surfY + CTOP - a.y0) / (a.y1 - a.y0), 0, 1);
        a.tube.geometry.setDrawRange(0, Math.floor(f * HSEG) * HRAD * 6);
        a.tube.material.opacity = iaMode && a.id !== 'ia' ? 0.28 : 0.62;
      }
      continue;
    }
    const on = a.on && VT;
    a.g.visible = on;
    a.g.position.set(a.cx, bellY + (a.center ? 4 : 0), a.cz);
    const fase = T * 1.66 + a.ph,
      pu = Math.sin(fase) * 1.12 + 0.42 * Math.sin(fase * 2 + 0.45);
    const bell = a.bell81,
      p0 = a.membrana,
      vv = bell.geometry.attributes.position;
    if (!FROZEN || !a.orla) {
      for (let i = 0; i < p0.length; i += 3) {
        const u = 1 - p0[i + 1] / a.br,
          angle = ((i / 3) % 49) * 0.1309;
        const despeje = u * u * (0.092 * Math.sin(fase - u * 2.7) + 0.035 * Math.sin(8 * angle + fase));
        vv.setXYZ(
          i / 3,
          p0[i] * (1 + despeje),
          p0[i + 1] + u * u * 0.77 * Math.sin(8 * angle + fase * 1.22),
          p0[i + 2] * (1 + despeje),
        );
      }
      vv.needsUpdate = true;
      a.orla = true;
    }
    bell.material.opacity = 0.34 + 0.067 * pu;
    a.g.position.y += 0.65 * pu;
    a.g.scale.set(1 + 0.06 * pu, 1 - 0.08 * pu, 1 + 0.06 * pu);
    const op = iaMode && !a.center ? 0.3 : 0.95;
    for (const s of a.strandL) {
      s.line.visible = on;
      if (!on) continue;
      s.line.material.opacity = op;
      const rim = V(
          a.cx + Math.cos(s.ang) * a.br * 0.8,
          bellY + (a.center ? 2.8 : -1.2),
          a.cz + Math.sin(s.ang) * a.br * 0.8,
        ),
        pts = [rim];
      let lb = rim,
        bx = rim.x,
        bz = rim.z;
      for (const n of s.nodes) {
        if (!n.shown) continue;
        pts.push(n.pos);
        lb = n.pos;
        bx = n.bx;
        bz = n.bz;
      }
      const ty = lb.y - (lb === rim ? 18 : 12),
        sw = sway(ty, bellY, a.ph + s.i * 1.7, T);
      pts.push(V(bx + sw[0], ty, bz + sw[1]));
      setPts(s.line, new THREE.CatmullRomCurve3(pts, false, 'centripetal').getPoints(63));
    }
    for (const f of a.frills) {
      f.line.visible = on && !(despejar || (QLOW && a.frills.indexOf(f) % 2 === 1));
      if (!f.line.visible) continue;
      const pts = [];
      const fx = a.cx + Math.cos(f.ang) * a.br * 0.93,
        fz = a.cz + Math.sin(f.ang) * a.br * 0.93,
        fy = bellY + (a.center ? 3.4 : -0.6);
      for (let k = 0; k < 14; k++) {
        const w = Math.sin(T * 1.2 + k * 0.5 + f.ang * 3) * k * 0.16 * (0.58 + 0.42 * MOT);
        pts.push(V(fx + Math.cos(f.ang) * w, fy - (k / 13) * f.len, fz + Math.sin(f.ang) * w));
      }
      setPts(f.line, pts);
    }
  }
  {
    let c = 0;
    const yv = surfY + CTOP;
    while (c < RUNG.ys.length && RUNG.ys[c] <= yv) c++;
    RUNG.l.geometry.setDrawRange(0, c * 2);
    RUNG.l.visible = CORE.some((a) => a.on);
    CROWN.g.visible = CORE.some((a) => a.on);
    CROWN.g.position.set(0, bellY + 8, 0);
    CROWN.knot.rotation.set(T * 0.2, T * 0.35, 0);
  }
  for (const p of P) {
    const vis =
      L('pul') &&
      (!despejar ||
        p === sel ||
        p.id === 'kinovea' ||
        p === P[0] ||
        p.pos.distanceToSquared(tgt) < 1024 ||
        P.indexOf(p) % 5 === 0) &&
      (!cerca81 || p === sel) &&
      pulpoOn(p) &&
      extra(p) &&
      p.arms.some((m) => m.n.vis) &&
      !(iaMode && !p.ai);
    p.shown = vis;
    p.g.visible = vis;
    if (p.id === 'kinovea' && vis) {
      const obj = p.g.children[0],
        fuente = dist < 110 || p === sel ? kinCerca81 : kinLejos81;
      obj.geometry = fuente.geometry;
      obj.material = fuente.material;
    }
    p.pos.set(
      p.bx + Math.sin(T * 0.23 + p.ph) * 5 * MOT,
      p.by + Math.sin(T * 0.4 + p.ph) * 1.5 * MOT,
      p.bz + Math.cos(T * 0.19 + p.ph * 1.3) * 5 * MOT,
    );
    p.g.position.copy(p.pos);
    p.g.rotation.y = p === sel ? az + 1.57 + 0.26 * Math.sin(T * 0.83) : T * 0.3 + p.ph;
    p.arms.forEach((m, k) => {
      const av = vis && m.n.vis && (!despejar || p === sel || m.n === sel);
      m.line.visible = av;
      m.dots.forEach((d) => (d.visible = av));
      if (!av) return;
      const mid = V(
        (m.n.pos.x + p.pos.x) / 2 + Math.sin(T * 0.5 + k + p.ph) * 4,
        (m.n.pos.y + p.pos.y) / 2 + 6 + Math.sin(T * 0.8 + k) * 2,
        (m.n.pos.z + p.pos.z) / 2,
      );
      const c = new THREE.QuadraticBezierCurve3(m.n.pos.clone(), mid, p.pos.clone());
      setPts(m.line, c.getPoints(27));
      m.dots.forEach((d, j) => d.position.copy(c.getPoint((T * 0.18 + j * 0.5 + k * 0.21) % 1)));
    });
  }
  for (const x of XE) {
    const sh = (x) => (x.kind === 'p' ? x.shown : x.shown),
      hab = x.e.kind === 'Habilita',
      av =
        (hab
          ? sel === x.s || sel === x.d
          : ((L('xe') || (x.e.kind === 'Transferencia' && LEVEL === 1)) &&
              (!despejar || x.ia || x.i % 5 === 0)) ||
            iaMode ||
            sel === x.s ||
            sel === x.d) &&
        sh(x.s) &&
        sh(x.d) &&
        (hab || !iaMode || x.ia);
    x.line.visible = av;
    if (x.dots) x.dots.forEach((d) => (d.visible = av));
    if (!av) continue;
    const a = x.s.pos,
      b = x.d.pos,
      lift = x.ia ? 14 : 5;
    const mid = V(
      ((a.x + b.x) / 2) * (x.ia ? 0.6 : 1),
      Math.max(a.y, b.y) + lift + Math.sin(T * 0.7 + x.i) * 2,
      ((a.z + b.z) / 2) * (x.ia ? 0.6 : 1),
    );
    const c = new THREE.QuadraticBezierCurve3(a.clone(), mid, b.clone());
    setPts(x.line, c.getPoints(27));
    inmersion.corriente(x, c, T);
    x.line.material.opacity = x.ia ? (iaMode ? 1 : 0.7) : sel === x.s || sel === x.d ? 0.95 : 0.5;
    if (x.dots) x.dots.forEach((d, j) => d.position.copy(c.getPoint((T * 0.22 + j * 0.5 + x.i * 0.13) % 1)));
  }
  // pulpo de la frontera
  {
    const on = L('cima') && curYear >= 2024 && typeOn.cv;
    FO.shown = on;
    FO.g.visible = on;
    const th = T * 0.07,
      ent = FROZEN ? 0 : Math.max(0, 1 - (T - FO.launch) / 3.2),
      drop = ent * ent * 70,
      walkY = bellY + 6;
    FO.pos.set(Math.cos(th) * 36, walkY + 9 + Math.sin(T * 2.2) * 0.6 + drop, Math.sin(th) * 36);
    FO.g.position.copy(FO.pos);

    FO.halo.rotation.z = T * 0.9;
    const fx = -Math.sin(th),
      fz = Math.cos(th);
    FO.g.lookAt(FO.pos.x + fx, FO.pos.y, FO.pos.z + fz);
    FO.g.rotateY(-Math.PI / 2);
    for (const l of FO.legs) {
      const vis = on && l.n.shown;
      l.line.visible = on;
      l.thread.visible = vis && ent < 0.5 && !despejar;
      l.seed.visible = false;
      l.suck.forEach((x) => (x.visible = on && !despejar));
      if (!on) continue;
      const ang = (l.k / 8) * Math.PI * 2 + th,
        ph = T * 3.2 + (l.k % 2) * Math.PI,
        stride = Math.sin(ph) * 3.2,
        lift = Math.max(0, Math.cos(ph)) * 3;
      l.foot.set(
        FO.pos.x + Math.cos(ang) * 13 + fx * stride,
        walkY + lift + drop * 0.9,
        FO.pos.z + Math.sin(ang) * 13 + fz * stride,
      );
      const knee = V(
        FO.pos.x + Math.cos(ang) * 7.5,
        FO.pos.y + 2.5 + Math.sin(T * 2 + l.k) * 0.8,
        FO.pos.z + Math.sin(ang) * 6.5,
      );
      const lc = new THREE.CatmullRomCurve3([V(FO.pos.x, FO.pos.y - 1.5, FO.pos.z), knee, l.foot.clone()]);
      setPts(l.line, lc.getPoints(15));
      l.suck.forEach((x, i) => x.position.copy(lc.getPoint((i + 1) / 5)));
      if (!vis) continue;
      const c = new THREE.QuadraticBezierCurve3(
        l.foot.clone(),
        V((l.foot.x + l.n.pos.x) / 2, Math.max(l.foot.y, l.n.pos.y) + 10, (l.foot.z + l.n.pos.z) / 2),
        l.n.pos.clone(),
      );
      setPts(l.thread, c.getPoints(23));
      const cyc = (((T - l.t0) % 4.4) + 4.4) % 4.4;
      if (cyc < 1.8 && ent < 0.2) {
        l.seed.visible = true;
        l.seed.position.copy(c.getPoint(cyc / 1.8));
        l.seed.scale.setScalar(2.4 + Math.sin(cyc * 6) * 0.6);
      }
      if (cyc >= 1.8 && cyc < 1.8 + dt * 1.5) l.n.pulse = 1;
    }
    place(FO.lb, lv.set(FO.pos.x, FO.pos.y + 8, FO.pos.z), on, '', 100);
  }
  // pulpo autómata (sobre la cima) y pulpo con consigna (más arriba)
  {
    const on = AUTO.on;
    let goal;
    if (on && AUTO.target) {
      const p = AUTO.target.pos;
      goal = V(p.x * 0.9, p.y + 11, p.z * 0.9);
    } else {
      const a = T * 0.06;
      goal = V(Math.cos(a) * 30, aoAlt + (on ? Math.sin(T * 2.4) * 0.7 : -2), Math.sin(a) * 30);
    }
    AO.g.visible = L('cima');
    animOcto(AO, goal, AUTO.tied, 0.05);
    AO.radar.visible = on;
    AO.radar.rotation.z = T * 1.8;
    AO.g.scale.setScalar(on ? 1 : 0.85);
    const t = 'Pulpo autómata · ' + (on ? AUTO.phase.toLowerCase() : 'apagado');
    if (AO.lb.textContent !== t) AO.lb.textContent = t;
    place(AO.lb, lv.set(AO.pos.x, AO.pos.y + 6.5, AO.pos.z), L('cima'), '', 100);
  }
  {
    let goal;
    if (AG.target) {
      const p = AG.target.pos;
      goal = V(p.x * 0.9, p.y + 11, p.z * 0.9);
    } else {
      const a = -T * 0.04;
      goal = V(Math.cos(a) * 14, coAlt + Math.sin(T * 0.9), Math.sin(a) * 14);
    }
    const ri = { evidencia: 0, ia: 1, sistema: 2 },
      slots = [null, null, null];
    for (const t of AG.tied) {
      if (t.rol in ri && !slots[ri[t.rol]]) slots[ri[t.rol]] = t;
      else slots.push(t);
    }
    legsFor(CO, Math.max(3, slots.length));
    CO.g.visible = L('cima');
    animOcto(CO, goal, slots, 0.045);
    const t = 'Pulpo con consigna' + (AG.running ? ' · trabajando' : '');
    if (CO.lb.textContent !== t) CO.lb.textContent = t;
    place(CO.lb, lv.set(CO.pos.x, CO.pos.y + 6.5, CO.pos.z), L('cima'), '', 100);
  }
  // pulpo recolector y repisas de la cartera (las repisas miran siempre a la cámara)
  {
    const vis = L('cima'),
      on = vis && RCL.on && PEARLS.length > 0;
    RACK.c.y = pBase + 4;
    RACK.t.set(-Math.sin(az), 0, Math.cos(az));
    RACK.d.set(Math.cos(az), 0, Math.sin(az));
    RACK.g.visible = on;
    RACK.g.position.copy(RACK.c);
    RACK.g.rotation.y = Math.atan2(-Math.cos(az), -Math.sin(az));
    const TY = (i) => RACK.c.y + (3 - i) * 6.5;
    DECS.forEach((d, i) => {
      const n = (RCL.c3 || {})[d.k] || 0,
        sp = i === 3 ? 2.6 : 4.6,
        pr = i === 3 ? 12 : 8,
        w = Math.max(6, Math.min(n, pr) * sp + 3);
      const b = RACK.bars[i];
      b.scale.x = w;
      b.position.set(0, TY(i) - RACK.c.y - 1.8, 0);
      place(
        RACK.lbs[i],
        lv
          .copy(RACK.c)
          .addScaledVector(RACK.t, -w / 2 - 0.5)
          .setY(TY(i) - 1.8),
        on,
        't',
        91,
      );
      RACK.lbs[i].textContent = `${d.n} (${RCL.cnt[d.k] || 0})`;
    });
    place(RACK.head, lv.copy(RACK.c).setY(TY(0) + 7), on, '', 92);
    if (on && (FROZEN || reduced)) {
      for (const p of PEARLS) p.col = true;
      RCL.carry = null;
    }
    let goal = null,
      tied = [];
    if (on) {
      if (RCL.carry && !PMAP.has(RCL.carry.k)) RCL.carry = null;
      if (!RCL.carry) {
        if (RCL.done >= 8) for (const q of PEARLS) q.col = true;
        const nx = RCL.order.find((p) => !p.col);
        if (nx) {
          RCL.carry = nx;
          RCL.ph = 'va';
        }
      }
      const p = RCL.carry;
      if (p) {
        if (RCL.ph === 'va') {
          goal = p.pos.clone().add(V(0, 7, 0));
          if (RC.pos.distanceTo(goal) < 4) RCL.ph = 'trae';
        } else {
          goal = p.slot.clone().add(V(0, 7, 0));
          if (RC.pos.distanceTo(goal) < 4) {
            p.col = true;
            RCL.carry = null;
            RCL.done++;
          }
        }
        tied = [{ n: p }];
      }
    }
    if (!goal) {
      const a = T * 0.5;
      goal = V(
        RACK.c.x + Math.cos(a) * 4,
        RACK.c.y + 30 + Math.sin(T * 1.6) * 0.8,
        RACK.c.z + Math.sin(a) * 4,
      );
    }
    RC.g.visible = vis;
    animOcto(RC, goal, tied, 1 - Math.exp(-dt0 * (on ? 5 : 2)));
    const t =
      'Pulpo recolector' +
      (!RCL.on
        ? ' · en pausa'
        : RCL.carry
          ? ' · recoge ' + RCL.carry.k
          : PEARLS.length
            ? ' · cartera ordenada'
            : ' · esperando invenciones');
    if (RC.lb.textContent !== t) RC.lb.textContent = t;
    place(RC.lb, lv.set(RC.pos.x, RC.pos.y + 6.5, RC.pos.z), vis, '', 100);
  }
  for (const z of SEAS) {
    const on = (L('nuc') || iaMode) && A.ia.on && z.a <= curYear;
    z.g.visible = on;
    if (!on) continue;
    z.g.rotation.y = T * 0.04;
    z.cyl.material.opacity =
      SOP[z.kind] * (iaMode ? 2.2 : 1) * (z.kind === 'invierno' ? 0.8 + 0.2 * Math.sin(T * 1.5) : 1);
  }
  // calamar del mocap
  {
    const vis = L('rutas') ? MOC.filter((n) => n.shown) : [];
    SQ.shown = vis.length > 1;
    SQ.g.visible = SQ.shown;
    SQ.route.visible = SQ.shown;
    if (SQ.shown) {
      const cv = new THREE.CatmullRomCurve3(vis.map((n) => V(n.pos.x * 1.04, n.pos.y + 2.2, n.pos.z * 1.04)));
      setPts(SQ.route, cv.getPoints(239));
      SQ.u += dt / Math.max(24, vis.length * 2.4);
      if (SQ.u > 1) SQ.u = 0;
      const uu = cl(SQ.u, 0.001, 0.998),
        p = cv.getPointAt(uu),
        tg = cv.getTangentAt(uu);
      SQ.pos.copy(p);
      SQ.g.position.copy(p);
      SQ.g.lookAt(p.x + tg.x, p.y + tg.y, p.z + tg.z);
      let best = null,
        bd = 1e9;
      for (const n of vis) {
        const d = n.pos.distanceToSquared(p);
        if (d < bd) {
          bd = d;
          best = n;
        }
      }
      if (best !== SQ.stop) {
        SQ.stop = best;
        best.pulse = 1;
      }
      const t =
        'Calamar del mocap · ' +
        String(best.name)
          .replace(/\s*\(.*?\)\s*/g, ' ')
          .trim() +
        ' · ' +
        yLbl(best.year);
      if (SQ.lb.textContent !== t) SQ.lb.textContent = t;
    }
    place(SQ.lb, lv.set(SQ.pos.x, SQ.pos.y + 4.5, SQ.pos.z), SQ.shown, '', 98);
  }
  {
    const vis = L('rutas') ? AND.filter((n) => n.shown) : [];
    LM.shown = vis.length > 1;
    LM.g.visible = LM.shown;
    LM.route.visible = LM.shown;
    if (LM.shown) {
      const cv = new THREE.CatmullRomCurve3(vis.map((n) => V(n.pos.x * 1.07, n.pos.y - 2, n.pos.z * 1.07)));
      setPts(LM.route, cv.getPoints(239));
      LM.u += dt / Math.max(26, vis.length * 2.6);
      if (LM.u > 1) LM.u = 0;
      const uu = cl(LM.u, 0.001, 0.998),
        p = cv.getPointAt(uu),
        tg = cv.getTangentAt(uu);
      LM.pos.copy(p);
      LM.g.position.copy(p);
      LM.g.lookAt(p.x + tg.x, p.y + tg.y, p.z + tg.z);
      const w = Math.sin(T * 5);
      LM.fl.rotation.z = -0.25 - 0.45 * w;
      LM.fr.rotation.z = 0.25 + 0.45 * w;
      LM.rl.rotation.x = 0.3 * Math.sin(T * 5 + 1);
      LM.rr.rotation.x = -0.3 * Math.sin(T * 5 + 1);
      LM.g.rotateZ(0.12 * Math.sin(T * 2.5));
      let best = null,
        bd = 1e9;
      for (const n of vis) {
        const d = n.pos.distanceToSquared(p);
        if (d < bd) {
          bd = d;
          best = n;
        }
      }
      if (best !== LM.stop) {
        LM.stop = best;
        best.pulse = 1;
      }
      const t =
        'Lobo marino · ' +
        String(best.name)
          .replace(/\s*\(.*?\)\s*/g, ' ')
          .trim() +
        ' · ' +
        yLbl(best.year);
      if (LM.lb.textContent !== t) LM.lb.textContent = t;
    }
    place(
      LM.lb,
      lv.set(LM.pos.x, LM.pos.y + 6, LM.pos.z),
      LM.shown,
      '',
      TOUR.on && TOUR.follow === LM ? 99.5 : 97,
    );
  }
  // serpiente de la evidencia
  {
    const SON = L('ser');
    SER.body.geometry = despejar || (QLOW && dist > 100) ? serpienteLejos81 : cuerpoS81;
    SER.body.visible = SON;
    SER.fins.visible = SON;
    SER.head.visible = SON;
    const yH = surfY + 12,
      NS = SER.NS,
      m = new THREE.Matrix4(),
      q = new THREE.Quaternion(),
      sc = V(1, 1, 1),
      up = V(0, 1, 0);
    let prev = null;
    if (SON)
      for (let i = 0; i < NS; i++) {
        const t = i / (NS - 1),
          y = SER.yT + (yH - SER.yT) * t,
          p = SER.P(y, T);
        p.y += Math.pow(Math.max(0, (t - 0.9) / 0.1), 2) * 7;
        const rad = 0.3 + 0.85 * Math.min(1, t * 4) * (t > 0.93 ? 1 - (t - 0.93) * 4 : 1);
        sc.set(rad, rad, rad);
        if (i % 3 === 0) SER.bp[i / 3] = p;
        m.compose(p, q, sc);
        SER.body.setMatrixAt(i, m);
        if (i % 11 === 0 && i / 11 < SER.NF) {
          const f = i / 11;
          const qq = new THREE.Quaternion();
          m.compose(V(p.x, p.y + rad * 1.1, p.z), qq, V(rad * 0.8, rad * 0.8, rad * 0.8));
          SER.fins.setMatrixAt(f, m);
        }
        if (i === NS - 1) {
          SER.headPos.copy(p);
          if (prev) {
            SER.head.position.copy(p);
            SER.head.lookAt(p.clone().add(p.clone().sub(prev)));
          }
        }
        prev = p;
      }
    if (!SON) SER.headPos.copy(SER.P(yH, T)).add(V(0, 7, 0));
    SER.body.instanceMatrix.needsUpdate = true;
    SER.fins.instanceMatrix.needsUpdate = true;
    SER.pos.copy(SER.headPos);
    place(SER.lb, lv.set(SER.headPos.x, SER.headPos.y + 5, SER.headPos.z), SON, '', 98);
    for (const e of EVD) {
      const on = SON && e.year <= curYear && (!cerca81 || e.techs.includes(sel.id));
      e.shown = e.m.visible =
        on && (!despejar || e === selEv || e.techs.includes(sel?.id) || EVD.indexOf(e) % 4 === 0);
      e.gl.visible = e.m.visible && (!QLOW || e === selEv);
      if (on) {
        e.pos.copy(SER.P(e.by, T, 2.2));
        e.m.position.copy(e.pos);
        e.gl.position.copy(e.pos);
        e.m.rotation.y = T * 0.7;
      }
      const hl = selEv === e || (!!sel && e.techs.includes(sel.id));
      for (const t of e.th) {
        const n = byId[t.id],
          vis = e.shown && n && n.shown && (hl || dist < 72);
        t.line.visible = !!vis;
        if (!vis) continue;
        t.line.material.opacity = hl ? 0.95 : 0.24;
        const c = new THREE.QuadraticBezierCurve3(
          e.pos.clone(),
          V((e.pos.x + n.pos.x) * 0.45, (e.pos.y + n.pos.y) / 2 + 5, (e.pos.z + n.pos.z) * 0.45),
          n.pos.clone(),
        );
        setPts(t.line, c.getPoints(19));
      }
      place(e.lb, lv.set(e.pos.x, e.pos.y + 2.6, e.pos.z), on, '', hl ? 99 : 57);
    }
  }
  // delfín guía
  if (TOUR.on && card.hidden) tourEnd();
  if (TOUR.on) {
    if (TOUR.follow) G.tgt.lerp(TOUR.follow.pos, 0.06);
    const rx = Math.sin(az),
      rz = -Math.cos(az),
      goal = V(
        tgt.x + rx * 12 + Math.sin(T * 0.8) * 2,
        tgt.y + 6 + Math.sin(T * 1.3) * 1.2,
        tgt.z + rz * 12 + Math.cos(T * 0.8) * 2,
      );
    DOL.prev.copy(DOL.pos);
    DOL.pos.lerp(goal, 0.045);
    DOL.g.position.copy(DOL.pos);
    const vdir = DOL.pos.clone().sub(DOL.prev);
    if (vdir.lengthSq() > 0.0004) DOL.g.lookAt(DOL.pos.clone().add(vdir));
    else DOL.g.lookAt(tgt);

    place(DOL.lb, lv.set(DOL.pos.x, DOL.pos.y + 4, DOL.pos.z), true, '', 99);
    if (TOUR.node)
      place(TOUR.lb, lv.set(TOUR.node.pos.x, TOUR.node.pos.y + 4.5, TOUR.node.pos.z), true, '', 99);
    else place(TOUR.lb, lv, false);
  } else {
    place(DOL.lb, lv, false);
    place(TOUR.lb, lv, false);
  }
  const RON = RCL.on && L('cima');
  for (const p of PEARLS) {
    p.g.visible = L('cima');
    const orb = (p.orb || (p.orb = V(0, 0, 0))).set(
      Math.cos(p.ang + T * 0.04) * p.rad,
      pBase + (p.lvl - 1) * 5 + p.hy + Math.sin(T + p.ang) * 0.6,
      Math.sin(p.ang + T * 0.04) * p.rad,
    );
    let tg = orb;
    const ar = p.tier === 3;
    if (RON && p.e) {
      const sp = ar ? 2.6 : 4.6,
        pr = ar ? 12 : 8,
        n = (RCL.c3 || {})[p.e.dec] || 1,
        row = Math.floor(p.si / pr),
        col = p.si % pr,
        inRow = Math.min(pr, n - row * pr);
      (p.slot || (p.slot = V(0, 0, 0)))
        .copy(RACK.c)
        .addScaledVector(RACK.t, ((inRow - 1) / 2 - col) * sp)
        .addScaledVector(RACK.d, -row * 4)
        .setY(RACK.c.y + (3 - p.tier) * 6.5 + row * 1.1);
      if (RCL.carry === p && RCL.ph === 'trae') tg = RC.pos.clone().add(V(0, -6.5, 0));
      else if (p.col) tg = p.slot;
    }
    if (!p.cp) p.cp = orb.clone();
    p.cp.lerp(tg, reduced ? 1 : 1 - Math.exp(-dt0 * (RCL.carry === p ? 14 : 4)));
    p.pos.copy(p.cp);
    p.g.position.copy(p.pos);
    p.g.rotation.y = T * 0.5;
    const sc = RON && p.col && ar ? 0.55 : 1;
    p.g.scale.setScalar(p.g.scale.x + (sc - p.g.scale.x) * 0.1);
    const hc = RON && p.e && p.col ? DECS[p.tier].col : p.au ? IAC : GOLD;
    if (!p.halo.material.color.equals(hc)) p.halo.material.color.copy(hc);
    for (const t of p.threads) {
      const n = byId[t.id] || EVBY[t.id],
        q = n ? (n.shown ? n.pos : null) : (PMAP.get(t.id) || {}).pos,
        show = !!q && (RON ? selPearl === p : p.recent || selPearl === p);
      t.line.visible = show;
      if (!show) continue;
      const c = new THREE.QuadraticBezierCurve3(
        p.pos.clone(),
        V((p.pos.x + q.x) / 2, (p.pos.y + q.y) / 2 + 6, (p.pos.z + q.z) / 2),
        q.clone(),
      );
      setPts(t.line, c.getPoints(23));
    }
    const lt =
      RON && p.e && p.col ? (selPearl === p ? `#${p.e.rank} · ${p.k} · ${p.e.score}` : `#${p.e.rank}`) : p.k;
    if (p.lb.textContent !== lt) p.lb.textContent = lt;
    place(
      p.lb,
      lv.set(p.pos.x, p.pos.y + (p === sel ? 6.7 : 3.4), p.pos.z),
      L('cima') && (!RON || !p.col || p.tier < 2 || selPearl === p),
      '',
      RON && p.col ? (p.tier === 0 ? 80 : 66) : p.au ? 64 : 72,
    );
  }
  const sp = snowG.attributes.position;
  for (let i = 0; i < SN; i++) {
    let y = sp.getY(i) + dt * 0.6 * MOT;
    if (y > 25) y = -185;
    sp.setY(i, y);
  }
  sp.needsUpdate = true;
  if (sel) {
    ring.position.copy(sel.pos);
    ring.visible = !!sel.shown;
    ring.material.rotation = T * 0.6;
  } else if (selEv && selEv.shown) {
    ring.position.copy(selEv.pos);
    ring.visible = true;
    ring.material.rotation = T * 0.6;
  }
  if (!sel && !selEv && Math.abs(tgt.y - ultimaCota) > 2.5) {
    ultimaCota = tgt.y;
    ubicacion();
  }
  const sx = Math.sin(az),
    cz = -Math.cos(az);
  for (const a of AREAS) {
    if (a.core) {
      const y = bellY - 5 - a.hk * 8,
        an = y * HW + a.hph;
      place(a.lb, lv.set(Math.cos(an) * HR, y, Math.sin(an) * HR), a.on, 't', 96);
    } else place(a.lb, lv.set(a.cx, bellY + a.br + 2, a.cz), a.on && VT, '', 90);
  }
  for (const k in GM) if (k !== VIEW) for (const g of GM[k]) place(g.lb, lv, false, '', 0);
  if (!VT)
    for (const g of GM[VIEW]) {
      g.g.visible = true;
      g.g.position.set(g.cx, bellY + 1, g.cz);
      g.g.rotation.y = T * 0.2;
      g.ln.visible = true;
      setPts(g.ln, [V(g.cx, bellY, g.cz), V(g.cx, yOf(-9000), g.cz)]);
      place(g.lb, lv.set(g.cx, bellY + 9, g.cz), true, '', 90);
    }
  RARR.forEach((m, i) => {
    m.visible = VT;
    if (!VT) return;
    const a1 = (i / ring7.length) * Math.PI * 2 - Math.PI / 2,
      a2 = ((i + 1) / ring7.length) * Math.PI * 2 - Math.PI / 2,
      am = (a1 + a2) / 2;
    m.position.set(Math.cos(am) * R, bellY + 1.5, Math.sin(am) * R);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), V(-Math.sin(am), 0, Math.cos(am)));
  });
  for (const p of P)
    place(
      p.lb,
      lv.set(p.pos.x, p.pos.y + (p === sel ? 6.7 : 3.4), p.pos.z),
      p.shown && (!despejar || p === sel || p.id === 'kinovea'),
      '',
      p.id === 'kinovea' || p === sel ? 106 : 60,
    );
  for (const t of TICKS) place(t.el, lv.set(-sx * 17, t.y, -cz * 17), t.yr <= curYear, 'tl', 40);
  for (const z of SEAS)
    place(
      z.lb,
      lv.set(sx * 15.5, z.ym, cz * 15.5),
      (L('nuc') || iaMode) && A.ia.on && z.a <= curYear && (z.kind !== 'deshielo' || iaMode),
      't',
      55,
    );
  vida81.ciclo(T, dt0);
  flushLabels();
  inmersion.paso(tgt.y);
  fauna.nadar(T);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
