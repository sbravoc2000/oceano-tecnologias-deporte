const TOUR = {
  on: false,
  i: 0,
  mode: 'tour',
  seq: [0, 1, 5, 6, 7, 8, 9, 10, 19],
  follow: null,
  node: null,
  lb: mkLb('lm', '', '#ffe1a0'),
};
const nodeStop = (id, dist) => () => {
  const n = byId[id];
  return n ? { p: n.pos.clone(), dist: dist || 95, node: n } : { p: V(0, -20, 0), dist: base() };
};
const TSTEPS = [
  {
    t: 'Bienvenida al océano',
    x: 'Soy el delfín guía. Te llevaré, uno por uno, por los seres de este mundo marino. Empezamos en la capa 1, la más simple; con los botones «Capas» 1 a 4 irás sumando rutas, evidencia y pulpos. Usa «Siguiente» para avanzar; puedes salir cuando quieras.',
    go: () => ({ p: V(0, -20, 0), dist: base(), pol: 1.15 }),
  },
  {
    t: 'La profundidad es el tiempo',
    x: 'Mientras más abajo, más antiguo. La regla marca los años en escala logarítmica: la superficie es hoy y el fondo, 10 000 a. C. El control deslizante de abajo recorre la historia.',
    go: () => ({ p: V(0, -90, 0), dist: 230, pol: 1.3 }),
  },
  {
    t: 'Los orígenes: el arco y la sandalia',
    x: 'En lo más profundo están el arco y la flecha y la sandalia griega de la época de Maratón: puntos de partida simbólicos de la tecnología deportiva (la fecha de la sandalia es ilustrativa).',
    go: nodeStop('sandalia', 110),
  },
  {
    t: 'Leonardo da Vinci',
    x: 'Hacia 1510 Leonardo estudió huesos y músculos como palancas y poleas; su manuscrito anatómico es un precursor de la biomecánica. También dibujó el Hombre de Vitruvio y los bocetos de un podómetro.',
    go: nodeStop('leonardo1510', 90),
  },
  {
    t: 'Borelli y el cuerpo como máquina',
    x: 'En 1680 Borelli publicó De motu animalium: el movimiento animal explicado con la mecánica.',
    go: nodeStop('borelli', 90),
  },
  {
    t: 'Federico Villarreal',
    x: 'En mayo de 1919, en Lima, el matemático peruano Federico Villarreal publicó «Trabajo mecánico del hombre». Trató al cuerpo como un motor y calculó la marcha con carga, el empuje y el lanzamiento; con el impulso y la velocidad del centro de gravedad dedujo la altura del salto, el mismo principio que hoy usan las plataformas de fuerza. Es un pionero peruano del estudio cuantitativo del movimiento.',
    go: nodeStop('villarreal', 85),
  },
  {
    t: 'Las medusas: áreas del deporte',
    x: 'Cada medusa es un área y están numeradas en el orden del recorrido del deportista: 1 con qué compite, 2 cómo se mueve, 3 qué fuerza produce (esta), 4 cómo responde su cuerpo, 5 qué se registra en el campo, 6 cómo se juzga la competición y 7 qué se decide con los datos. Sus tentáculos son linajes que bajan hasta sus orígenes. Con «Ordenar por» puedes reagrupar todo por lo que mide, para qué sirve o dónde se usa.',
    go: () => {
      const a = A.ci;
      return { p: V(a.cx, surfY - 12, a.cz), dist: 125 };
    },
  },
  {
    t: 'Cómo leer un nodo',
    x: 'La forma dice el tipo: círculo paper, rombo patente, cubo producto, triángulo hito y hexágono norma. El aspecto dice cuán verificada está la fuente: sólido verificada (A), translúcido referenciable (B) y alambre aproximada (C); no es la certeza científica. Toca un nodo para ver su ficha y su fuente.',
    go: nodeStop('isb2002', 80),
  },
  {
    t: 'El calamar del mocap',
    x: 'Este calamar nada por la ruta de la captura de movimiento: del Hombre de Vitruvio a Muybridge y Marey, los potenciómetros de Harrison y Karpovich, Selspot y Vicon, los trajes inerciales y la captura sin marcadores de OpenPose, Theia y OpenCap. Tócalo para ver todas sus paradas.',
    go: () => ({ p: SQ.pos.clone(), dist: 115, follow: SQ }),
  },
  {
    t: 'La serpiente de la evidencia',
    x: 'Rodeando todo el océano nada una serpiente marina. Sus escamas son la evidencia de lo que hace avanzar al deporte: posicionamientos del ACSM, consensos del COI y metaanálisis de fuerza, velocidad, sprint, resistencia, prevención y nutrición. Cada escama se une a las tecnologías relacionadas, sin que eso pruebe su validez. Toca su cabeza para ver toda la evidencia.',
    go: () => ({ p: SER.headPos.clone(), dist: 150, follow: SER }),
  },
  {
    t: 'El lobo marino de la ruta andina',
    x: 'Este lobo marino de nuestra costa recorre la ruta peruana y andina: Viault en Morococha, Vergara Lope en México, Villarreal en Lima, la expedición de Monge y Hurtado a La Oroya, la biología andina, la capacidad aeróbica del nativo de altura y México 1968. Llega hasta el Laboratorio de Ciencias del Movimiento de la UPC.',
    go: () => ({ p: LM.pos.clone(), dist: 120, follow: LM }),
  },
  {
    t: 'Los pulpos dorados de innovación',
    x: 'En la profundidad viven los pulpos de innovación: tecnologías que unieron varias áreas, como la estación fisiológica de Marey (1882) o el laboratorio de movimiento 3D (1990). Sus brazos llegan a las tecnologías que combinaron.',
    go: nodeStop('estacionmarey', 95),
  },
  {
    t: 'El núcleo en triple hélice',
    x: 'En el centro se entrelazan tres hebras: inteligencia artificial, señales y matemática, y electrónica y cómputo. Son la base técnica de todo lo demás.',
    go: () => ({ p: V(0, surfY - 35, 0), dist: 115, pol: 1.2 }),
  },
  {
    t: 'Primaveras e inviernos de la IA',
    x: 'Los anillos alrededor del núcleo marcan la historia de la IA: primaveras de optimismo y dos inviernos de recortes (1974-1980 y 1987-1993), hasta la gran primavera actual desde 2012.',
    go: () => ({ p: V(0, yOf(1980), 0), dist: 95, pol: 1.25 }),
  },
  {
    t: 'El pulpo de la frontera',
    x: 'En la cima camina el faro de cristal: siembra las tecnologías de 2024-2026. El botón «Lo más nuevo» las muestra.',
    go: () => ({ p: FO.pos.clone(), dist: 115, follow: FO }),
  },
  {
    t: 'El pulpo autómata',
    x: 'Sobre la cima, el pulpo violeta analiza sin descanso: combina 8 tecnologías, siempre con IA, y registra las mejores como nodos superiores (cristales violetas, código AUT). Se enciende o se apaga con el botón «Autómata».',
    go: () => ({ p: AO.pos.clone(), dist: 120, follow: AO }),
  },
  {
    t: 'El pulpo con consigna',
    x: 'Lo más alto es el pulpo turquesa: le das una misión y ata tres tentáculos obligatorios (evidencia, IA y sistema) más los que la invención necesite, y escribe una ficha de invención (perla dorada, código PUL). Tócalo o usa el botón «Pulpo con consigna».',
    go: () => ({ p: CO.pos.clone(), dist: 120, follow: CO }),
  },
  {
    t: 'El pulpo recolector',
    x: 'El pulpo coral recoge las perlas y los cristales y los evalúa por madurez tecnológica (TRL), madurez de los componentes, evidencia, impacto, viabilidad, novedad y riesgo. Los ordena en cuatro repisas: avanzar a piloto, madurar, vigilar y archivar o fusionar. Así arriba queda solo lo que vale la pena probar.',
    go: () => ({ p: RACK.c.clone().add(V(0, 10, 0)), dist: 120, follow: RC }),
  },
  {
    t: 'El registro',
    x: 'Las hipótesis de diseño se guardan en «Registro» y se pueden exportar. Quedan en este navegador y, cuando está disponible, en la base del artefacto. Con acceso a Claude se puede profundizar cada ficha.',
    go: () => ({ p: V(0, surfY + 30, 0), dist: 175, pol: 1.1 }),
  },
  {
    t: 'Listo para explorar',
    x: 'Arrastra para girar; la rueda del ratón te acerca hacia donde apuntas y el doble clic te lleva dentro; con clic derecho (o Mayús) y arrastrando te desplazas hacia arriba, abajo y a los lados; Mayús + rueda o ▲ ▼ suben y bajan en el tiempo; ▶ recorre la historia. Con «Capas» 1 a 4 eliges cuánto detalle ver. Vuelve a este recorrido con el botón «Tour del delfín».',
    go: () => ({ p: V(0, cl(surfY - 30, -185, -24), 0), dist: base(), pol: 1.18 }),
  },
];
const ESS = [0, 1, 5, 6, 7, 8, 9, 10, 19];
const TLEV = { 8: 2, 9: 3, 10: 2, 11: 3, 13: 4, 14: 4, 15: 4, 16: 4, 17: 4, 18: 4 };
function tourGo(i) {
  TOUR.i = cl(i, 0, TOUR.seq.length - 1);
  ensureLevel(TLEV[TOUR.seq[TOUR.i]] || 1);
  setPlay(false);
  if (curS < 1) setTime(1);
  const r = TSTEPS[TOUR.seq[TOUR.i]].go();
  G.tgt.copy(r.p);
  G.dist = r.dist;
  if (r.pol) G.pol = r.pol;
  TOUR.follow = r.follow || null;
  TOUR.node = r.node || null;
  if (r.node) {
    TOUR.lb.textContent = r.node.name + ' · ' + yLbl(r.node.year);
    r.node.pulse = 1;
    sel = null;
    ring.visible = true;
    ring.position.copy(r.node.pos);
    ring.scale.setScalar(8);
  } else ring.visible = false;
  lastI = performance.now();
  const s = TSTEPS[TOUR.seq[TOUR.i]],
    full = TOUR.seq.length === TSTEPS.length,
    esc_ = TOUR.mode === 'esc';
  card.className = 'card';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#bfe3ff">${esc_ ? `Escena ${TOUR.i + 1} de ${TOUR.seq.length} · ponencia` : `Tour del delfín · ${full ? 'completo' : 'esencial'} · ${TOUR.i + 1} de ${TOUR.seq.length}`}</div><h2>${esc(s.t)}</h2><p>${esc(s.x)}</p>${TOUR.seq[TOUR.i] === 5 ? '<div class="row"><button class="act go" data-calc>Calculadora de Villarreal</button></div>' : ''}${esc_ ? `<div class="row">${shareBtn('escena=' + (TOUR.i + 1))}</div><p class="note2">Avanza con → o Re Pág / Av Pág (también con un control remoto de presentaciones).</p>` : ''}${TOUR.i === 0 && !esc_ ? `<div class="row"><button class="act" id="tmode">${full ? `Cambiar a la versión esencial (${ESS.length} paradas)` : `Cambiar a la versión completa (${TSTEPS.length} paradas)`}</button></div>` : ''}
  <div class="row"><button class="act" id="tprev"${TOUR.i ? '' : ' disabled'}>Anterior</button><button class="act go" id="tnext">${TOUR.i < TOUR.seq.length - 1 ? 'Siguiente' : 'Terminar'}</button><button class="act" id="texit">Salir</button></div>`;
  if (!esc_) accesoFauna('delfin');
  card.hidden = false;
  card.scrollTop = 0;
  $('#tprev').onclick = () => tourGo(TOUR.i - 1);
  $('#tnext').onclick = () => (TOUR.i < TOUR.seq.length - 1 ? tourGo(TOUR.i + 1) : tourEnd());
  $('#texit').onclick = tourEnd;
  const tm = $('#tmode');
  if (tm)
    tm.onclick = () => {
      TOUR.seq = full ? ESS.slice() : TSTEPS.map((_, k) => k);
      tourGo(0);
      $('#tnext').focus();
    };
}
function tourStart(mode, i) {
  lsSet('oceano.tour.visto', true);
  TOUR.mode = mode === 'esc' ? 'esc' : 'tour';
  if (TOUR.mode === 'esc') TOUR.seq = SCENES.slice();
  else if (TOUR.seq.length === SCENES.length && TOUR.seq[1] === 5 && TOUR.seq[0] === 1)
    TOUR.seq = ESS.slice();
  TOUR.on = true;
  CAT.close(true);
  DOL.g.visible = true;
  DOL.pos.set(G.tgt.x, G.tgt.y + 30, G.tgt.z);
  tourGo(i || 0);
}
function tourEnd() {
  TOUR.on = false;
  if (presOn) $('#presbtn').click();
  TOUR.follow = null;
  DOL.g.visible = false;
  ring.visible = false;
  card.hidden = true;
}
$('#tourbtn').addEventListener('click', () => (TOUR.on ? tourEnd() : tourStart()));
addEventListener('oc-pres', (e) => {
  if (e.detail) tourStart('esc');
  else if (TOUR.on && TOUR.mode === 'esc') tourEnd();
});
function goCima() {
  setLevel(4, true);
  setPlay(false);
  setTime(1);
  G.tgt.set(0, 32, 0);
  G.pol = 1.27;
  G.dist = W / H < 0.8 ? 251 : 193;
  lastI = performance.now();
}
$('#newbtn').addEventListener('click', () => ensureLevel(4));
$('#newbtn').addEventListener('click', () => {
  goCima();
  launchFO();
  showFrontier();
});
$('#cima').addEventListener('click', goCima);
let hold = null;
const nudge = (d) => {
  G.tgt.y = cl(G.tgt.y + d * Math.max(0.6, G.dist / 150) * 2.2, -200, 40);
  lastI = performance.now();
};
[
  ['#up', 1],
  ['#dn', -1],
].forEach(([s, d]) => {
  const b = $(s);
  b.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    nudge(d);
    clearInterval(hold);
    hold = setInterval(() => nudge(d), 60);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) =>
    b.addEventListener(ev, () => clearInterval(hold)),
  );
  b.addEventListener('click', (e) => {
    if (e.detail === 0) nudge(d * 4);
  });
});
addEventListener('keydown', (e) => {
  if(taller.activo()||$('#mar8').open)return;
  if (e.key === 'Escape') {
    if (CAT.isOpen()) {
      CAT.close();
      return;
    }
    if (!card.hidden) {
      if (TOUR.on) tourEnd();
      else {
        select(null);
        selEv = null;
        card.hidden = true;
      }
    }
    return;
  }
  const tg = e.target;
  if (
    tg.tagName === 'INPUT' ||
    tg.tagName === 'TEXTAREA' ||
    tg.tagName === 'SELECT' ||
    tg.isContentEditable ||
    tg.closest('#cat')
  )
    return;
  if (TOUR.on && ['PageDown', 'PageUp', 'ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    const d = e.key === 'PageDown' || e.key === 'ArrowRight' ? 1 : -1;
    if (TOUR.i + d >= TOUR.seq.length) {
      if (TOUR.mode !== 'esc') tourEnd();
    } else tourGo(TOUR.i + d);
    return;
  }
  if (e.key === '+' || e.key === '=') {
    G.dist = Math.max(25, G.dist * 0.85);
    lastI = performance.now();
    return;
  }
  if (e.key === '-' || e.key === '_') {
    G.dist = Math.min(600, G.dist * 1.18);
    lastI = performance.now();
    return;
  }
  if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    nudge(e.key === 'PageUp' ? 6 : 1);
    e.preventDefault();
  } else if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    nudge(e.key === 'PageDown' ? -6 : -1);
    e.preventDefault();
  } else if (e.key === 'ArrowLeft') {
    G.az -= 0.08;
  } else if (e.key === 'ArrowRight') {
    G.az += 0.08;
  }
});
