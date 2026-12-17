const vida81 = (() => {
  const hud = $('#vida81'),
    acciones = $('#accion81'),
    nav = $('#nadar81');
  const tanque = new THREE.Group();
  scene.add(camera);
  camera.add(tanque);
  let guia = true,
    quieta = true,
    modoZona = false,
    nadando = false,
    pagina = 0,
    cine = null,
    previo = null,
    lampara = 0,
    ultima = -1;
  const nombres = [
    'Ballena',
    'Tortuga',
    'Cardumen',
    'Arrecife',
    'Fosa abisal',
    'Cangrejo',
    'Kinovea',
    'Tiburón',
    'Perla',
  ];
  const tareas = [
    'Hitos',
    'Rescatar métodos',
    'Tendencias',
    'Transferencias',
    'Oportunidades',
    'Reducir costes',
    'Abrir el pulpo',
    'Revisar idea',
    'Proyectos',
  ];
  const guias = [0, 7, 1, 2, 6, 5, 3, 8].map((k, i) => {
    const g = new THREE.Group();
    tanque.add(g);
    const m = k === 6 ? kinLejos81.clone() : animal81(k);
    g.add(m);
    if (k === 2) {
      for (let l = 1; l < 15; l++) {
        const f = m.clone();
        const a = l * 2.39996,
          r = Math.sqrt(l) * 2.25;
        f.position.set(r * Math.cos(a) * 1.5, r * Math.sin(a) * 0.48, Math.sin(4 * l) * 2);
        f.scale.setScalar(0.45 + (0.35 * (l % 4)) / 3);
        f.rotation.y = Math.sin(l) * 0.4;
        g.add(f);
      }
    }
    const bt = document.createElement('button');
    bt.className = 'bio81';
    bt.dataset.ser = k;
    bt.setAttribute('aria-label', nombres[k] + '. ' + tareas[k]);
    bt.innerHTML = `<span>${nombres[k]}<small>${tareas[k]}</small></span>`;
    hud.append(bt);
    const obj = { k, m, g, bt, i, acerca: 0, activo: false };
    bt.onpointerenter = () => (obj.activo = true);
    bt.onpointerleave = () => (obj.activo = false);
    bt.onfocus = () => (obj.activo = true);
    bt.onblur = () => (obj.activo = false);
    bt.onclick = () => {
      obj.activo = false;
      if (k === 6) irPulpo(byId.kinovea);
      else if (k === 7) taller.tiburon();
      else taller.animal(k);
    };
    return obj;
  });
  function irPulpo(p) {
    if (!p.arms.some((m) => A[m.n.area].on)) toggleArea(p.arms[0].n.area, true);
    if (!typeOn.cv) {
      typeOn.cv = true;
      legB.querySelector('[data-t="cv"]')?.setAttribute('aria-pressed', 'true');
    }
    if (iaMode && !p.ai) $('#iamode')?.click();
    if (!extra(p)) {
      filtro.texto = '';
      filtro.pais = $('#fpais').value = '';
      filtro.decada = $('#fdecada').value = '';
      filtro.ia = $('#fia').value = '';
      qAtlas.value = '';
      actualizarBusqueda();
    }
    if (LEVEL < 3) setLevel(3, true);
    focusItem(p);
    p.pulse = 1;
    lampara = 1;
  }
  for (const p of P) {
    p.lb.dataset.pulpo = p.id;
    p.lb.setAttribute('role', 'button');
    p.lb.tabIndex = 0;
    p.lb.setAttribute('aria-label', 'Abrir pulpo ' + p.name);
    p.lb.onclick = () => irPulpo(p);
    p.lb.onkeydown = (e) => {
      if (['Enter', ' '].includes(e.key)) {
        e.preventDefault();
        irPulpo(p);
      }
    };
  }
  const ray = new THREE.Raycaster(),
    rayo = new THREE.Vector2();
  function pulpo(x, y) {
    if (!L('pul')) return;
    rayo.set((x / W) * 2 - 1, 1 - (y / H) * 2);
    ray.setFromCamera(rayo, camera);
    let mejor,
      puntuacion = Infinity;
    for (const p of P) {
      if (!p.shown) continue;
      const q = scr(p.pos);
      if (!q) continue;
      const distP = camera.position.distanceTo(p.pos),
        radio = (H * 2.9) / Math.max(1, distP);
      const d = Math.hypot(q[0] - x, q[1] - y);
      if (d > Math.max(20, radio * 1.45)) continue;
      const colision = ray.intersectObject(p.g.children[0], false)[0];
      if (!colision && d > Math.max(16, radio * 0.76)) continue;
      const score = colision ? colision.distance * 0.001 : d / Math.max(12, radio) + 1;
      if (score < puntuacion) {
        puntuacion = score;
        mejor = p;
      }
    }
    return mejor;
  }
  function enfocar(p) {
    if (!p || mascara !== 'oceano' || presOn || TOUR.on) return;
    lampara = 1;
    if (p.kind === 'n') p.pulse = 1;
    if (!previo) previo = { d: dist, ang: az, pol, t: tgt.clone() };
    const destino = p.pos?.lengthSq() ? p.pos.clone() : V(p.bx, p.by, p.bz);
    cine = {
      t0: performance.now(),
      ang: az,
      pol,
      dist,
      t: tgt.clone(),
      n: p,
      end: destino,
      d: p.kind === 'p' ? (W < 700 ? 55 : 29) : 51,
    };
    if (reduced || FROZEN) {
      G.dist = cine.d;
      G.tgt.copy(destino);
      cine = null;
    }
  }
  const keys = new Set();
  const tecla = (k) => ['w', 's', 'a', 'd', 'q', 'e'].includes(k);
  addEventListener(
    'keydown',
    (e) => {
      if (
        !nadando ||
        mascara !== 'oceano' ||
        presOn ||
        CAT.isOpen() ||
        galeria.activa() ||
        taller.activo() ||
        !$('#inicio').hidden ||
        e.target.closest('input,textarea,select,[contenteditable]') ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        document.querySelector('dialog[open]')
      )
        return;
      const k = e.key.toLowerCase();
      if (!tecla(k)) return;
      keys.add(k);
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    true,
  );
  addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
  addEventListener('blur', () => keys.clear());
  function cancelar() {
    cine = null;
    lastI = performance.now();
  }
  el.addEventListener('pointerdown', cancelar);
  el.addEventListener('wheel', cancelar, { passive: true });
  $('#time').addEventListener('input', cancelar);
  for (const b of nav.querySelectorAll('[data-nado]')) {
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      keys.add(b.dataset.nado);
    };
    b.onpointerup = b.onlostpointercapture = b.onpointercancel = () => keys.delete(b.dataset.nado);
    b.onclick = (e) => {
      if (!e.detail) {
        keys.add(b.dataset.nado);
        setTimeout(() => keys.delete(b.dataset.nado), 300);
      }
    };
  }
  function reset() {
    cine = null;
    keys.clear();
    nadando = false;
    nav.hidden = true;
    $('#bucear81').setAttribute('aria-pressed', false);
    if (!card.hidden) {
      card.hidden = true;
      select(null);
    }
    G.az = 0.052;
    G.pol = 0.958;
    G.dist = base();
    G.tgt.set(0, surfY - 28, 0);
    lastI = performance.now();
    previo = null;
  }
  $('#superficie81').onclick = reset;
  $('#bucear81').onclick = () => {
    cancelar();
    nadando = !nadando;
    nav.hidden = !nadando;
    $('#bucear81').setAttribute('aria-pressed', nadando);
    if (nadando) {
      G.dist = Math.min(95, G.dist);
      G.pol = 1.38;
      toast('W y S avanzan y retroceden · A y D giran · Q y E cambian la profundidad');
    } else keys.clear();
  };
  $('#fauna81').onclick = (e) => {
    guia = !guia;
    e.currentTarget.setAttribute('aria-pressed', guia);
  };
  $('#densidad81').onclick = (e) => {
    quieta = !quieta;
    e.currentTarget.textContent = quieta ? 'Detalle progresivo' : 'Todo visible';
    e.currentTarget.setAttribute('aria-pressed', quieta);
    updCount();
  };
  $('#audio81').onclick = () => $('#sonar8').click();
  $('#pag81').onclick = () => {
    pagina = (pagina + 1) % 4;
  };
  const anillo = new THREE.Group();
  scene.add(anillo);
  const anillos = [0, 1, 2].map((j) => {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1, 56),
      new THREE.MeshBasicMaterial({
        color: 0x93ffd7,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      }),
    );
    anillo.add(ring);
    return ring;
  });
  const zonas = taller.zonas();
  const sitios = zonas.map((z, i) => {
    const bt = document.createElement('button');
    bt.dataset.zona81 = i;
    bt.className = 'zona81';
    bt.innerHTML = `<span>0${i + 1} &nbsp; ${esc(z.nombre)}</span><small>${esc(z.cifra)}</small>`;
    bt.onclick = () => taller.verZona(i);
    hud.append(bt);
    const g = new THREE.Group();
    const aro = new THREE.Mesh(
      new THREE.RingGeometry(0.94, 1, 72),
      new THREE.MeshBasicMaterial({
        color: 0x6dfedf,
        opacity: 0.72,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    g.add(aro, glow(new THREE.Color(0x42e4db), 4, 0.71));
    tanque.add(g);
    return { bt, g, aro };
  });
  function alternar() {
    modoZona = !modoZona;
    $('#sonda81').textContent = modoZona ? 'Volver al mapa' : 'Oportunidades';
    $('#sonda81').setAttribute('aria-pressed', modoZona);
    if (modoZona) {
      reset();
      $('#sondaTexto81').textContent = 'Fosa abisal · Cobertura del atlas completo';
    }
  }
  $('#sonda81').onclick = alternar;
  function volver() {
    if (previo && !presOn && !TOUR.on && !nadando) {
      G.az = previo.ang;
      G.pol = previo.pol;
      G.dist = previo.d;
      G.tgt.copy(previo.t);
    }
    previo = null;
    cine = null;
  }
  function camara(now, dt) {
    if (cine && (sel !== cine.n || presOn || TOUR.on || card.hidden)) cine = null;
    if (cine) {
      const r = cl((now - cine.t0) / 1260, 0, 1),
        u = r * r * (3 - 2 * r);
      G.az = az = cine.ang + 0.32 * u;
      G.pol = pol = cine.pol * (1 - u) + u * 1.36;
      G.dist = dist = cine.dist * (1 - u) + u * cine.d + Math.sin(r * Math.PI) * 8;
      if (cine.n.shown) cine.end.copy(cine.n.pos);
      tgt.lerpVectors(cine.t, cine.end, u);
      G.tgt.copy(tgt);
      if (r >= 1) cine = null;
    }
    if (nadando && !presOn && !taller.activo() && !TOUR.on) {
      lastI = now;
      const dir = (a, b) => Number(keys.has(a)) - Number(keys.has(b));
      G.az += dir('a', 'd') * dt * 1.48;
      const av = dir('w', 's') * dt * 58;
      G.tgt.x = cl(G.tgt.x - av * Math.cos(G.az), -129, 129);
      G.tgt.z = cl(G.tgt.z - av * Math.sin(G.az), -129, 129);
      G.tgt.y = cl(G.tgt.y + dir('e', 'q') * dt * 48, -195, 71);
    }
  }
  function colocar(g, x, y, diam, ancho, d) {
    const escala = (2 * d * Math.tan((camera.fov * Math.PI) / 360)) / H;
    g.position.set((x - W / 2) * escala, (H / 2 - y) * escala, -d);
    g.scale.setScalar((diam * escala) / ancho);
  }
  function ciclo(t, dt) {
    const pan =
      card.hidden && $('#panel').hidden && !presOn && !TOUR.on && mascara === 'oceano' && !CAT.isOpen();
    const movil = W < 840;
    const permitido =
      pan && guia && !nadando && !modoZona && (LEVEL === 1 || dist > (movil ? 180 : 148)) && H >= 485;
    const sondeo = pan && modoZona;
    if (acciones.hidden === pan) acciones.hidden = !pan;
    if (hud.hidden === pan) hud.hidden = !pan;
    tanque.visible = permitido || sondeo;
    if ($('#densidad81').hidden === (LEVEL === 4)) $('#densidad81').hidden = LEVEL !== 4;
    if ($('#pag81').hidden === (movil && permitido)) $('#pag81').hidden = !movil || !permitido;
    if ($('#sondaTexto81').hidden === sondeo) $('#sondaTexto81').hidden = !sondeo;
    $('#audio81').setAttribute('aria-pressed', $('#sonar8').getAttribute('aria-pressed'));
    if (nav.hidden === (nadando && pan)) nav.hidden = !nadando || !pan;
    $('#vida81').classList.toggle('zonaActiva', sondeo);
    const y0 = movil ? 157 : Math.min(H * 0.237, 209),
      fin = H - (movil ? Math.min(268, H * 0.4) : 188);
    for (const o of guias) {
      const { bt, g, m, i, k } = o;
      const on =
        permitido &&
        (!movil ||
          [
            [6, 7],
            [0, 2],
            [1, 5],
            [3, 8],
          ][pagina].includes(k)) &&
        (movil || i < 6 || H >= 731);
      if (bt.hidden === on) bt.hidden = !on;
      g.visible = on;
      if (!on) continue;
      const afinidad =
        (k === 1 && curYear < 1980) ||
        (k === 0 && curYear < 1900) ||
        (k === 3 && LEVEL >= 3) ||
        (k === 2 && curYear >= 2016 && LEVEL >= 2) ||
        (k === 8 && LEVEL === 4) ||
        (k === 6 && filtro.texto?.includes('kinovea'));
      o.acerca += ((o.activo ? 1 : afinidad ? 0.55 : 0) - o.acerca) * Math.min(1, dt * 5);
      const f = FROZEN ? 0 : o.acerca;
      const lado = movil ? (k === 6 || k === 0 || k === 1 || k === 3 ? 1 : -1) : i % 2 ? -1 : 1;
      let ancho = movil ? Math.min(W * 0.235, 112) : Math.min(W * 0.155, H * (H >= 731 ? 0.157 : 0.183), 232);
      const y = movil
        ? fin - (W < 365 ? 29 : LEVEL === 4 ? 17 : 6)
        : y0 + (Math.floor(i / 2) * (fin - y0)) / (H >= 731 ? 3 : 2);
      const x = (lado > 0 ? 0 : W) + lado * (movil ? W * 0.182 : W * 0.104);
      const osc = FROZEN ? 0 : Math.sin(0.81 * t + 1.22 * i);
      const medida = ancho * (k === 3 || k === 8 ? 0.68 : 1);
      colocar(
        g,
        x + lado * (osc * 6 + f * 9),
        y + 4 * Math.sin(t * 1.65 + i),
        medida * (1 + f * 0.28),
        k === 6 ? 15 : k === 2 ? 26 : k === 1 ? 6.9 : k === 8 ? 6 : 8.3,
        19 - 4 * f,
      );
      if (k === 6) {
        const lod = o.activo || !QLOW ? kinCerca81 : kinLejos81;
        m.geometry = lod.geometry;
        m.material = lod.material;
        g.rotation.set(0.29 + 0.09 * osc, 0.46 * Math.sin(t * 0.5), -0.08);
      } else {
        m.material.uniforms.t.value = t + i;
        g.rotation.set(
          k === 1 ? 0.67 : k === 0 ? 0.24 : 0.1,
          k === 5 || k === 8 ? -0.17 : lado === 1 ? -0.24 + 0.21 * osc : Math.PI + 0.27 + 0.19 * osc,
          0.065 * osc,
        );
        if (k === 2)
          g.children.forEach((fish, j) => {
            fish.rotation.z = 0.1 * Math.sin(t * 1.55 + j);
          });
      }
      const h = ancho * (k === 6 ? 0.78 : 0.55);
      if (o.layout !== W + ':' + H + ':' + y) {
        o.layout = W + ':' + H + ':' + y;
        bt.style.cssText = `left:${x}px;top:${y}px;width:${Math.max(ancho * 1.1, movil ? 96 : 132)}px;height:${h}px`;
      }
    }
    sitios.forEach(({ bt, g, aro }, i) => {
      if (bt.hidden === sondeo) bt.hidden = !sondeo;
      g.visible = sondeo;
      if (!sondeo) return;
      const col = movil ? 2 : 3,
        row = movil ? 3 : 2;
      const x = (((i % col) + 0.5) * W) / col,
        y = H * 0.21 + ((Math.floor(i / col) + 0.5) / row) * (H * 0.6);
      const radio = Math.min(W / (col * 3.4), H / (row * 6.8));
      colocar(g, x, y, radio * (1 + 0.08 * Math.sin(t + i)), 1, 22);
      aro.rotation.x = 0.13 * Math.sin(t + i);
      bt.style.cssText = `left:${x}px;top:${y}px;width:${Math.min(248, W / col - 15)}px`;
    });
    anillo.visible = !!sel && lampara > 0;
    if (anillo.visible) {
      anillo.position.copy(sel.pos);
      anillo.quaternion.copy(camera.quaternion);
      anillos.forEach((r, i) => {
        const ciclo = ((1 - lampara) * 1.4 + i / 3) % 1;
        r.scale.setScalar(2 + ciclo * 7);
        r.material.opacity = (1 - ciclo) * lampara * 0.66;
      });
      lampara = Math.max(0, lampara - dt * 0.37);
    }
    const nivel = cl(Math.round((17 - tgt.y) / 2), 0, 100);
    if (nivel !== ultima) {
      ultima = nivel;
      tank.style.setProperty('--inmersion81', nivel / 100);
    }
  }
  function progresivo() {
    return (
      LEVEL === 4 &&
      quieta &&
      dist > 99 &&
      !presOn &&
      !TOUR.on &&
      !iaMode &&
      !filtro.texto &&
      !filtro.pais &&
      !filtro.decada &&
      !filtro.ia &&
      VIEW === 'tipo'
    );
  }

  return { pulpo, irPulpo, ciclo, camara, progresivo, enfocar, reset, volver };
})();
