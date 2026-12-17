const galeria = (() => {
  const caja = $('#fauna'),
    cursor = $('#giro'),
    lente = new THREE.PerspectiveCamera(30, 1, 0.1, 180),
    estudio = new THREE.Scene();
  const items = [
    [
      'Delfín',
      'Delfín guía',
      'Recorrido guiado',
      'Sigue al delfín por nueve paradas o elige la ruta completa de veinte. Cada parada conecta una tecnología con su historia.',
      'Iniciar el tour',
      () => tourStart(),
    ],
    [
      'Calamar',
      'Calamar',
      'Captura de movimiento',
      'Del dibujo de Leonardo a la captura sin marcadores. El calamar sigue las técnicas que permiten medir cómo se mueve un deportista.',
      'Seguir la ruta',
      () => {
        showMocap();
        G.tgt.copy(SQ.pos);
        G.dist = 110;
      },
    ],
    [
      'Frontera',
      'Pulpo de la frontera',
      '2024 — 2026',
      'Recorre la superficie del océano y señala los avances más recientes del atlas. Cada hilo conduce a una ficha.',
      'Ver los avances',
      () => {
        goCima();
        showFrontier();
      },
    ],
    [
      'Consigna',
      'Pulpo con consigna',
      'Diseño bajo demanda',
      'Dale un problema deportivo. Sus brazos conectan evidencia, inteligencia artificial y un sistema de medición para proponer una hipótesis.',
      'Dar una consigna',
      () => {
        goCima();
        showAgent();
      },
    ],
    [
      'Autómata',
      'Pulpo autómata',
      'Exploración automática',
      'Busca combinaciones entre áreas y propone diseños para evaluar. Tú decides cuándo activar la búsqueda.',
      'Ver el autómata',
      () => {
        goCima();
        showAuto();
      },
    ],
    [
      'Recolector',
      'Pulpo recolector',
      'Cartera de invenciones',
      'Ordena las propuestas según la evidencia, la madurez y el riesgo. Revisa cuáles podrían pasar a una prueba piloto.',
      'Revisar la cartera',
      () => {
        goCima();
        showRec();
      },
    ],
    [
      'Dorados',
      'Pulpo dorado',
      'Convergencia entre áreas',
      'Cada uno de los ' +
        P.length +
        ' pulpos dorados une varias tecnologías. Sigue los enlaces de un ejemplo para descubrir qué aporta cada una.',
      'Ver un ejemplo',
      () => {
        focusItem(P[0]);
      },
    ],
  ];
  let i = 0,
    pieza,
    ultimo = 0,
    reloj = 0,
    zoom = 1,
    inclinacion = 0,
    rotacion = 0,
    pausa = reduced,
    origen = false,
    reiniciar = false,
    antes = '',
    arrastre;
  const activos = items.map((item, j) => {
    const b = document.createElement('button');
    b.textContent = item[0];
    b.setAttribute('aria-label', item[1]);
    b.onclick = () => elegir(j);
    $('#especies').append(b);
    return b;
  });
  const puntos = [];
  for (let j = 0; j < 670; j++)
    puntos.push(
      (hash('p' + j * 17) - 0.5) * 47,
      (hash('q' + j * 819) - 0.5) * 24,
      hash('a' + j * 139) * 24 - 9,
    );
  const ge = new THREE.BufferGeometry();
  ge.setAttribute('position', new THREE.Float32BufferAttribute(puntos, 3));
  const agua = new THREE.Points(
    ge,
    new THREE.PointsMaterial({
      size: 0.106,
      map: glowT,
      color: 0xc9f7ff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  estudio.add(agua);
  function url(fragmento) {
    try {
      history.replaceState(null, '', location.pathname + location.search + fragmento);
    } catch {}
  }
  function encuadrar() {
    rotacion = i === 0 ? -0.902 : i === 1 ? 2.12 : [0.27, -0.39, 0.43, -0.29, 0.55][i - 2];
    inclinacion = i === 0 ? 0.088 : i === 1 ? 0.06 : -0.068;
    zoom = 1;
    reloj = i === 0 ? 1.24 : i === 1 ? 1.34 : 0;
  }
  function elegir(j) {
    i = (j + items.length) % items.length;
    const [nav, nombre, papel, accion, boton] = items[i];
    if (pieza) estudio.remove(pieza);
    pieza = fauna.crear(fauna.tipos[i], true);
    estudio.add(pieza);
    caja.style.setProperty('--acento', i === 0 ? '#8be3ff' : fauna.tintas[i]);
    $('#indiceAnimal').textContent = '0' + (i + 1) + ' — 07';
    $('#nombreAnimal').textContent = nombre;
    $('#papelAnimal').textContent = papel;
    $('#accionAnimal').textContent = accion;
    $('#irAnimal span').textContent = boton;
    cursor.setAttribute(
      'aria-label',
      nombre + '. Modelo 3D. Arrastra para girar y usa la rueda para acercarte.',
    );
    activos.forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    encuadrar();
    url('#fauna=' + fauna.tipos[i]);
  }
  function abrir(tipo = 'delfin', portada = false) {
    if (caja.hidden) {
      previo = '';
      origen = portada;
      antes = location.hash.startsWith('#fauna=') ? '#explorar' : location.hash;
      reiniciar = playing;
      setPlay(false);
      if (presOn) $('#presbtn').click();
      cerrar();
      CAT.close(true);
      $('#app').inert = true;
      document.body.classList.add('museo');
      caja.hidden = false;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      resize();
      ultimo = performance.now();
    }
    elegir(Math.max(0, fauna.tipos.indexOf(tipo)));
    $('#finFauna span').textContent = origen ? 'Portada' : 'Océano';
    $('#finFauna').setAttribute('aria-label', origen ? 'Volver a la portada' : 'Volver al océano');
    caja.tabIndex = -1;
    caja.focus({ preventScroll: true });
  }
  function salir(volver = true, seguir = false) {
    caja.hidden = true;
    dedos.clear();
    arrastre = null;
    document.body.classList.remove('museo');
    $('#app').inert = false;
    setLow(QLOW);
    lastI = performance.now();
    if (volver || seguir) url(antes);
    if (volver && origen) {
      url('');
      portadilla.mostrar(mascara);
      $('[data-ir=fauna]').focus();
      return;
    }
    if (volver && reiniciar) setPlay(true);
    const destino = !card.hidden && card.querySelector('[data-fauna]');
    (destino || $('#mascara')).focus({ preventScroll: true });
  }
  let previo = '';
  addEventListener('resize', () => (previo = ''));
  function dibujar(now) {
    if (!pieza) return;
    if (!pausa && !arrastre) reloj += Math.min(0.09, (now - ultimo) * 0.001);
    ultimo = now;
    const actual = [i, zoom, inclinacion, rotacion, reloj, W, H].join('/');
    if (previo === actual) return;
    previo = actual;
    const vertical = (W <= 800 && H > 540) || W <= H;
    const z0 = i === 0 ? 12 : i === 1 ? 20 : 16.5;
    const ancho = vertical ? 0.89 : i === 0 ? 0.69 : i === 1 ? 0.665 : 0.55;
    const altura = i === 0 ? 5.3 : i === 1 ? 9.6 : 14.3;
    const altoAjustado = vertical ? (H < 690 ? 0.36 : 0.437) : 0.78;
    const campo = Math.max(altura / altoAjustado, (z0 * H) / (W * ancho)) / zoom;
    lente.aspect = W / H;
    lente.position.z = campo / (2 * Math.tan(Math.PI / 12));
    lente.setViewOffset(
      W,
      H,
      -W * (vertical ? (i === 0 ? -0.047 : i === 1 ? 0.044 : 0) : i === 0 ? 0.124 : 0.169),
      H * (vertical ? (H < 690 ? 0.229 : 0.153) : i === 0 ? 0.087 : i === 1 ? 0.06 : 0.029),
      W,
      H,
    );
    lente.updateProjectionMatrix();
    pieza.material.uniforms.tiempo.value = reloj;
    pieza.rotation.order = 'YXZ';
    pieza.rotation.set(
      inclinacion + 0.041 * Math.sin(reloj * 1.12),
      rotacion + 0.117 * Math.sin(reloj * 0.55),
      i === 0 ? -0.54 : i === 1 ? 0.49 : 0.1 * Math.cos(reloj * 0.67),
    );
    pieza.position.set(
      i === 1 ? 1.84 : i === 0 ? 0.22 : 0,
      (i === 1 ? 0.54 : 0) + 0.23 * Math.sin(reloj * 1.16),
      0,
    );
    agua.position.y = 1.9 * Math.sin(0.12 * reloj);
    agua.rotation.z = reloj * 0.015;
    renderer.render(estudio, lente);
  }
  function acercar(n) {
    zoom = cl(zoom * n, 0.67, 2.25);
  }
  function pausar() {
    const b = $('#pausaFauna');
    b.title = pausa ? 'Animar' : 'Pausar';
    b.setAttribute('aria-label', b.title);
    b.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="' + (pausa ? 'M6 3 20 12 6 21Z' : 'M8 4v16m8-16v16') + '"/></svg>';
  }
  $('#pausaFauna').onclick = () => {
    pausa = !pausa;
    pausar();
  };
  pausar();
  $('#masFauna').onclick = () => acercar(1.2);
  $('#menosFauna').onclick = () => acercar(1 / 1.2);
  $('#finFauna').onclick = () => salir();
  $('#reponer').onclick = encuadrar;
  $('#prevAnimal').onclick = () => elegir(i - 1);
  $('#sigAnimal').onclick = () => elegir(i + 1);
  $('#irAnimal').onclick = () => {
    salir(false, true);
    if (TOUR.on) tourEnd();
    cambiarVista('oceano');
    setTime(1);
    items[i][5]();
    if (!card.hidden) card.focus({ preventScroll: true });
  };
  const dedos = new Map();
  let separacion = 0;
  function distancia() {
    const [a, b] = dedos.values();
    return Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1]));
  }
  cursor.onpointerdown = (e) => {
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size === 2) separacion = distancia();
    cursor.setPointerCapture(e.pointerId);
    arrastre = [e.clientX, e.clientY, rotacion, inclinacion];
  };
  cursor.onpointermove = (e) => {
    if (!arrastre || !dedos.has(e.pointerId)) return;
    dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size >= 2) {
      const d = distancia();
      acercar(d / separacion);
      separacion = d;
      return;
    }
    rotacion = arrastre[2] + (e.clientX - arrastre[0]) * 0.009;
    inclinacion = cl(arrastre[3] + (e.clientY - arrastre[1]) * 0.008, -1.52, 1.52);
  };
  cursor.onlostpointercapture =
    cursor.onpointerup =
    cursor.onpointercancel =
      (e) => {
        dedos.delete(e.pointerId);
        arrastre = dedos.size ? [...dedos.values().next().value, rotacion, inclinacion] : null;
      };
  cursor.onwheel = (e) => {
    e.preventDefault();
    acercar(Math.exp(-cl(e.deltaY, -180, 180) * 0.0014));
  };
  addEventListener(
    'keydown',
    (e) => {
      if (caja.hidden||taller.activo()) return;
      e.stopImmediatePropagation();
      const tecla = e.key;
      if (tecla === 'Escape') salir();
      if (tecla === 'ArrowLeft' || tecla === 'ArrowRight') elegir(i + (tecla === 'ArrowRight' ? 1 : -1));
      if (tecla === '+' || tecla === '-') acercar(tecla === '+' ? 1.2 : 1 / 1.2);
      if (tecla === 'ArrowUp' || tecla === 'ArrowDown') inclinacion += tecla === 'ArrowUp' ? -0.19 : 0.19;
      if (tecla === 'Tab') {
        const primero = $('#finFauna'),
          fin = $('#sigAnimal');
        if (document.activeElement === (e.shiftKey ? primero : fin)) {
          e.preventDefault();
          (e.shiftKey ? fin : primero).focus();
        }
      }
    },
    true,
  );
  card.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fauna]');
    if (b) abrir(b.dataset.fauna);
  });
  boton('#aprender', 'verFauna', 'Fauna 3D · girar y acercar', () => abrir());
  return { abrir, salir, dibujar, activa: () => !caja.hidden };
})();

function accesoFauna(tipo) {
  const nombre = tipo === 'delfin' ? 'delfín' : tipo === 'calamar' ? 'calamar' : 'pulpo';
  const ranura = card.querySelector('p') || card.querySelector('h2');
  ranura.insertAdjacentHTML(
    'afterend',
    '<div class="row"><button class="act" data-fauna="' +
      tipo +
      '">Ver el ' +
      nombre +
      ' en 3D</button></div>',
  );
}
