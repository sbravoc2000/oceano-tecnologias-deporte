// ficha
function select(it, fly) {
  selEv = null;
  sel = it || null;
  repintar();
  ring.visible = !!sel;
  if (!sel) {
    vida81.volver();
    card.hidden = true;
    if (!restaurando) registrar();
    return;
  }
  const a = sel.kind === 'n' ? A[sel.area] : null,
    col = a ? a.color : '#ffe1a0';
  const area = a ? a.name + ' · ' + a.strands[sel.strand] : 'Convergencia entre áreas',
    tp = a ? TYPES[sel.type].n : 'Pulpo';
  const con = (adj[sel.id] || [])
    .map((c) => [klab(c.k, c.d, sel, byId[c.o]), byId[c.o], c.note])
    .sort((x, y) => x[1].year - y[1].year);
  card.className = 'card';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:${col}">${esc(area)}</div><h2>${esc(sel.name)}</h2><div class="when">${esc(fmt(sel.year, sel.approx))}</div>
  <div class="badges"><span class="badge">${esc(tp)}</span><span class="badge ${sel.ev}">${EVL[sel.ev]}</span>${sel.ai ? '<span class="badge ia">Usa IA</span>' : ''}</div>
  <p>${esc(sel.desc)}</p>
  ${sel.patente ? `<p class="note2"><b>${esc(sel.patente.numero)}</b> · ${esc(sel.pais)}<br>Primera prioridad ${esc(sel.patente.prioridad)} · Publicación B1 ${esc(sel.patente.concesion)}<br>Titular en la concesión · ${esc(sel.patente.titular)}</p>` : ''}${clsHtml(sel)}${sel.id === 'villarreal' ? '<div class="row"><button class="act go" data-calc>Calculadora de Villarreal</button></div>' : ''}${sel.ref ? `<p class="src">Referencia: ${esc(sel.ref)}${sel.link ? ` · <a href="${esc(sel.link)}" target="_blank" rel="noopener">ver fuente</a>` : ''}</p>` : ''}
  ${(() => {
    const evs = EVD.filter((x) => x.techs.includes(sel.id));
    return evs.length
      ? `<h3>Evidencia relacionada en el deporte (${evs.length})</h3><ul>${evs.map((x) => `<li><button data-ev="${esc(x.id)}"><span style="color:${TEMAC[x.tema]}">${esc(x.tema)} · ${esc(x.tipo)} · ${x.year} <i class="tag">${relTag(x, sel)}</i></span>${esc(x.name)}</button></li>`).join('')}</ul>`
      : '';
  })()}
  ${con.length ? `<h3>Conexiones (${con.length})</h3><ul>${con.map(([l, n, note]) => `<li><button data-id="${esc(n.id)}"><span>${esc(l)}${note && l !== 'Antecesor en el linaje' && l !== 'Sucesor en el linaje' ? ' · ' + esc(note) : ''}</span>${esc(n.name)} <em>${esc(fmt(n.year, n.approx))}</em></button></li>`).join('')}</ul>` : ''}`;
  card.insertAdjacentHTML(
    'beforeend',
    `<div class="row">${shareBtn((mascara !== 'oceano' ? 'mascara=' + mascara + '&' : '') + 'nodo=' + sel.id)}</div>`,
  );
  card.insertAdjacentHTML('beforeend', '<div class="row"><button class="act go" data-lab="1" data-focus8="'+esc(sel.id)+'">Comprender el método</button><button class="act" data-lab="2" data-focus8="'+esc(sel.id)+'">Conectar</button></div>');
  const acciones=card.querySelector('[data-lab="1"]').parentElement;
  card.querySelector('h2').after(acciones);
  acciones.querySelector('[data-lab="1"]').textContent=sel.id==='kinovea'?'Ver Kinovea por dentro':sel.id==='kistler'?'Desmontar plataforma':'Ver instrumento y evidencia';
  if(sel.id==='kinovea')acciones.insertAdjacentHTML('afterend','<div class="filaKin81"><button class="act" data-id="pm32822710">Estudio · 112 adultos</button> <button class="act" data-encargo81>Inventar con el pulpo</button></div>');
  if (sel.kind === 'p') accesoFauna('dorado');
  card.hidden = false;
  card.scrollTop = 0;
  alSeleccionar(sel);
  ring.scale.setScalar(sel.kind === 'p' ? 10 : 4 + sel.peso * 2);
  if (fly) {
    if (sel.year > curYear) setTime(1);
    G.tgt.set(
      VIEW !== 'tipo' && sel.gx !== undefined ? sel.gx : sel.bx,
      sel.by,
      VIEW !== 'tipo' && sel.gz !== undefined ? sel.gz : sel.bz,
    );
    G.dist = Math.min(G.dist, 125);
    vida81.enfocar(sel);
    lastI = performance.now();
  }
}
function showIA() {
  sel = null;
  ring.visible = false;
  const rows = ring7
    .map((a) => {
      const s = N.filter((n) => n.area === a.id && n.year >= 2010),
        ai = s.filter((n) => n.ai).length;
      return { a, n: s.length, ai, pct: s.length ? ai / s.length : 0 };
    })
    .sort((x, y) => y.pct - x.pct || y.n - x.n);
  const pp = P.filter((p) => p.year >= 2010),
    ppa = pp.filter((p) => p.ai).length;
  const all = N.filter((n) => !A[n.area].core && n.year >= 2010).concat(pp),
    allai = all.filter((n) => n.ai).length;
  card.className = 'card';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--ia)">Núcleo de IA</div><h2>¿Cómo está entrando la IA al deporte?</h2>
  <p>En esta base, ${allai} de ${all.length} hitos de las áreas del deporte registrados desde 2010 usan inteligencia artificial. Por área:</p>
  <div class="bars">${rows.map((r) => `<div class="bar"><span>${esc(r.a.name)}</span><b>${r.ai} de ${r.n}</b><div class="t"><i style="width:${Math.round(r.pct * 100)}%;background:${r.a.color}"></i></div></div>`).join('')}
  <div class="bar"><span>Pulpos (convergencia)</span><b>${ppa} de ${pp.length}</b><div class="t"><i style="width:${pp.length ? Math.round((ppa / pp.length) * 100) : 0}%;background:var(--gold)"></i></div></div></div>
  <p>Dos vías dominan: la visión artificial que nace con AlexNet (2012) y alimenta la captura sin marcadores, el tracking y el arbitraje; y la IA generativa posterior a ChatGPT (2022), que llega a wearables y apps como asesor conversacional.</p>
  <p class="src">Fuera de esta muestra curada, la producción científica también crece: una revisión con 1215 documentos en Scopus describe un aumento exponencial (<a href="https://www.mdpi.com/1660-4601/20/1/173" target="_blank" rel="noopener">Dindorf et al., 2023</a>) y un análisis de 2026 cuenta 5811 publicaciones de IA en deporte entre 2014 y 2024 en Web of Science (<a href="https://scholarworks.boisestate.edu/ijpah/vol5/iss1/174/" target="_blank" rel="noopener">IJPAH, 2026</a>). Las barras cuentan hitos de esta base, no el universo de tecnologías.</p>
  <h3>Primaveras e inviernos de la IA</h3>
  <ul class="seas">${SEAS.map((z) => `<li><b style="color:${SCOL[z.kind]}">${z.kind === 'invierno' ? '❄' : z.kind === 'primavera' ? '✿' : '≈'} ${esc(z.name)} · ${z.a}–${z.b >= 2026 ? 'hoy' : z.b}</b> ${esc(z.desc)}</li>`).join('')}</ul>
  <p class="src">Los anillos alrededor del núcleo en triple hélice marcan estas estaciones; las fechas son aproximadas y varían según la fuente.</p>
  <h3>Activa «Modo IA» en Explorar para resaltar lo que la IA toca (el resto se atenúa).</h3>`;
  card.hidden = false;
  card.scrollTop = 0;
}
function showFrontier() {
  sel = null;
  ring.visible = false;
  const list = ALL.filter((n) => n.year >= 2024).sort(
    (a, b) => b.year - a.year || (b.peso || 2) - (a.peso || 2),
  );
  const ai = list.filter((n) => n.ai).length;
  card.className = 'card';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--gold)">La cima · 2024-2026</div><h2>Lo más nuevo en tecnología deportiva</h2>
  <p>El pulpo de la frontera camina por la superficie y con cada tentáculo siembra una tecnología reciente. En la base hay ${list.length} hitos desde 2024; ${ai} usan IA.</p>
  <ul>${list
    .map((n) => {
      const c = n.kind === 'n' ? A[n.area].color : '#ffe1a0';
      return `<li><button data-id="${esc(n.id)}"><span><i class="dot" style="display:inline-block;background:${c};margin-right:6px"></i>${esc(n.kind === 'n' ? A[n.area].name : 'Convergencia')}${n.ai ? ' · usa IA' : ''}${FRONT.includes(n) ? ' · tentáculo del pulpo' : ''}</span>${esc(n.name)} <em>${n.year}</em></button></li>`;
    })
    .join('')}</ul>`;
  accesoFauna('frontera');
  card.hidden = false;
  card.scrollTop = 0;
}
let selEv = null;
function showSerpent() {
  ensureLevel(3);
  sel = null;
  selEv = null;
  repintar();
  ring.visible = false;
  card.className = 'card wide';
  const temas = [...new Set(EVD.map((e) => e.tema))];
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#8dffd8">Serpiente de la evidencia</div><h2>Lo que hace avanzar al deporte</h2>
  <p>La serpiente marina rodea el océano y lleva en sus escamas la evidencia aplicada: posicionamientos del ACSM y la NSCA, consensos del COI y metaanálisis sobre fuerza, velocidad, sprint, resistencia, prevención, nutrición y recuperación. Cada escama se une a las tecnologías relacionadas: las que aplican o miden lo que estudia el documento. Esa unión muestra qué avance del deporte toca cada tecnología, pero no prueba la validez del dispositivo: para eso está la fuente de cada tecnología.</p>
  ${temas
    .map(
      (t) =>
        `<h3 style="color:${TEMAC[t]}">${esc(t)}</h3><ul>${EVD.filter((e) => e.tema === t)
          .sort((a, b) => a.year - b.year)
          .map(
            (e) =>
              `<li><button data-ev="${esc(e.id)}"><span>${e.year} · ${esc(e.tipo)} · evidencia ${e.ev}</span>${esc(e.name)}</button></li>`,
          )
          .join('')}</ul>`,
    )
    .join('')}`;
  card.insertAdjacentHTML('beforeend', `<div class="row">${shareBtn('serpiente')}</div>`);
  card.hidden = false;
  card.scrollTop = 0;
}
function showEvid(e) {
  sel = null;
  selEv = e;
  alSeleccionar(e);
  ring.visible = true;
  ring.position.copy(e.pos);
  ring.scale.setScalar(7);
  card.className = 'card';
  const ts = e.techs.map((id) => byId[id]).filter(Boolean);
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:${TEMAC[e.tema]}">Serpiente de la evidencia · ${esc(e.tema)}</div><h2>${esc(e.name)}</h2><div class="when">${e.year}</div>
  <div class="badges"><span class="badge">${esc(e.tipo)}</span><span class="badge ${e.ev}">${EVL[e.ev]}</span></div>
  <h3>Avance para el deporte</h3><p>${esc(e.avance)}</p>
  <h3>Tecnologías relacionadas (${ts.length})</h3><p class="warn">${REL_NOTE}</p><ul>${ts.map((n) => `<li><button data-id="${esc(n.id)}"><span>${esc(areaName(n))} <i class="tag">${relTag(e, n)}</i></span>${esc(n.name)} <em>${esc(fmt(n.year, n.approx))}</em></button></li>`).join('')}</ul>
  <p class="src">Referencia: ${esc(e.ref)}${e.link ? ` · <a href="${esc(e.link)}" target="_blank" rel="noopener">ver fuente</a>` : ''}</p>
  <div class="row"><button class="act" id="evall">Toda la serpiente</button>${shareBtn('ev=' + e.id)}</div>`;
  card.hidden = false;
  card.scrollTop = 0;
  $('#evall').onclick = showSerpent;
}
function yLbl(y) {
  return y < 0 ? Math.abs(y) + ' a. C.' : String(y);
}
function showMocap() {
  ensureLevel(2);
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#ffb3d1">Calamar del mocap</div><h2>La ruta de la captura de movimiento</h2>
  <p>El calamar nada por el linaje de la captura de movimiento: del dibujo de proporciones de Leonardo a la fotografía de Muybridge y Marey, los potenciómetros de Harrison y Karpovich, los marcadores ópticos, los trajes mecánicos e inerciales y la captura sin marcadores con IA. Toca una parada para ir a ella.</p>
  <ul>${MOC.map((n) => `<li><button data-id="${esc(n.id)}"><span>${yLbl(n.year)} · ${esc(areaName(n))}</span>${esc(n.name)}</button></li>`).join('')}</ul><div class="row">${shareBtn('mocap')}</div>`;
  accesoFauna('calamar');
  card.hidden = false;
  card.scrollTop = 0;
}
function showAndes() {
  ensureLevel(2);
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#ffd2a0">Lobo marino · ruta andina y peruana</div><h2>Del trabajo mecánico del hombre a la altura</h2>
  <p>El lobo marino de la costa peruana nada por una ruta propia: los primeros estudios de la altura en Morococha y México, la mecánica del cuerpo de Federico Villarreal, la respuesta de Monge y Hurtado a Barcroft, la biología andina, la capacidad aeróbica del nativo de altura, México 1968 y, al final, el Laboratorio de Ciencias del Movimiento de la UPC.</p>
  <ul>${AND.map((n) => `<li><button data-id="${esc(n.id)}"><span>${yLbl(n.year)} · ${esc(areaName(n))}</span>${esc(n.name)}</button></li>`).join('')}</ul><div class="row">${shareBtn('andes')}</div>`;
  card.hidden = false;
  card.scrollTop = 0;
}
const SCENES = [1, 5, 8, 9, 10, 14];
