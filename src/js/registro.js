// ---------- registro persistente: base de datos del artefacto + copia en este navegador + exportación
const LS_KEY = 'oceano.inventos.v1',
  LS_AUTO = 'oceano.autonomo',
  LS_DAY = 'oceano.autonomo.dia';
const lsGet = (k, d) => {
  try {
    const v = localStorage.getItem(k);
    return v == null ? d : JSON.parse(v);
  } catch (e) {
    return d;
  }
};
const lsSet = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch (e) {
    return false;
  }
};
RW = Object.assign({}, RW_DEF, lsGet('oceano.recolector.pesos', {}));
RCL.on = lsGet('oceano.recolector', true) !== false;
let LOCAL = lsGet(LS_KEY, []);
if (!Array.isArray(LOCAL)) LOCAL = [];
let DBDOCS = [],
  REPO = INVENTOS_INTEGRADOS;
const cleanDoc = (d) => {
  const o = {};
  for (const k in d) if (k[0] !== '_' && k !== 'id') o[k] = d[k];
  return o;
};
let LOCAL_OK = true;
function persistLocal() {
  let l = LOCAL.slice(0, 600),
    ok;
  while (!(ok = lsSet(LS_KEY, l)) && l.length > 20) {
    const i = l.map((d) => String(d.codigo).startsWith('AUT') && !d._pend).lastIndexOf(true);
    if (i < 0) break;
    l.splice(i, 1);
  }
  LOCAL = l;
  LOCAL_OK = !!ok;
  return LOCAL_OK;
}
function upsertLocal(d, pend) {
  const k = d.codigo;
  const i = LOCAL.findIndex((x) => x.codigo === k);
  const o = Object.assign({}, cleanDoc(d), { _pend: !!pend });
  if (i >= 0) LOCAL[i] = o;
  else LOCAL.unshift(o);
}
function mergeInv() {
  const m = new Map();
  for (const d of REPO) m.set(d.codigo || d.id, d);
  for (const d of LOCAL) {
    const k = d.codigo;
    if (k) m.set(k, d);
  }
  for (const d of DBDOCS) {
    const k = d.codigo || d.id,
      l = m.get(k);
    if (!l || !l._pend || String(d.actualizado || d.creado || '') >= String(l.actualizado || l.creado || ''))
      m.set(k, d);
  }
  INV = [...m.values()]
    .map((d) => Object.assign({ id: d.codigo || d.id }, d))
    .sort((a, b) => String(b.creado || '').localeCompare(String(a.creado || '')));
  syncPearls();
  rankAll();
  refreshAgent();
  refreshAuto();
  refreshReg();
  refreshRec();
}
async function pushDoc(d) {
  if (!DB) return false;
  try {
    await DB.collection('inventos').doc(d.codigo).set(cleanDoc(d));
    upsertLocal(d, false);
    persistLocal();
    return true;
  } catch (e) {
    return false;
  }
}
async function saveDoc(doc) {
  doc.actualizado = new Date().toISOString();
  if (!doc.uid)
    doc.uid = crypto.randomUUID
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2);
  upsertLocal(doc, true);
  persistLocal();
  mergeInv();
  const ok = await pushDoc(doc);
  mergeInv();
  return {
    ok,
    where: ok
      ? LOCAL_OK
        ? 'base de datos y este navegador'
        : 'base de datos (este navegador no pudo guardar copia)'
      : LOCAL_OK
        ? 'este navegador (se sube a la base cuando esté disponible)'
        : 'ningún lugar: exporta el registro ahora para no perderlo',
  };
}
async function syncPending() {
  for (const d of LOCAL.filter((x) => x._pend)) {
    if (!(await pushDoc(d))) break;
  }
  mergeInv();
}
async function exportReg(note) {
  const data = JSON.stringify(
      {
        exportado: new Date().toISOString(),
        fuente: 'Océano de tecnologías del deporte',
        inventos: INV.map(cleanDoc),
      },
      null,
      2,
    ),
    name = 'oceano-registro-' + new Date().toISOString().slice(0, 10) + '.json';
  const dl = await cu('downloads');
  if (dl) {
    try {
      await dl.save({ filename: name, data });
      note('Registro descargado: ' + name);
      return;
    } catch (e) {}
  }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    note('Registro descargado: ' + name);
  } catch (e) {
    note('No se pudo descargar el registro.');
  }
}
async function saveInv(f, motor) {
  f = f && typeof f === 'object' ? f : {};
  const code = nextCode('PUL');
  const fn = Array.isArray(f.nodos) ? f.nodos : [];
  let nodos = AG.tied.map((t) => {
    const m = fn.find((x) => String(x && x.id) === t.n.id);
    return { id: t.n.id, nombre: t.n.name, rol: t.rol, aporte: String((m && m.aporte) || t.aporte || '') };
  });
  if (!nodos.length)
    nodos = fn
      .filter((x) => x && (byId[String(x.id)] || EVBY[String(x.id)]))
      .slice(0, MAXT)
      .map((x) => {
        const o = byId[String(x.id)] || EVBY[String(x.id)];
        return {
          id: String(x.id),
          nombre: o.name,
          rol: ROLES[x.rol] ? x.rol : o.kind === 'e' ? 'evidencia' : 'extra',
          aporte: String(x.aporte || ''),
        };
      });
  const ar = f.arquitectura && typeof f.arquitectura === 'object' ? f.arquitectura : {};
  const doc = {
    codigo: code,
    titulo: String(f.titulo || 'Invención sin título').slice(0, 160),
    consigna: AG.mission,
    resumen: String(f.resumen || ''),
    problema: String(f.problema || ''),
    propuesta: String(f.propuesta || ''),
    nodos,
    arquitectura: { hardware: arr(ar.hardware), software: arr(ar.software), datos: arr(ar.datos) },
    variables: arr(f.variables),
    validacion: String(f.validacion || ''),
    aplicaciones: arr(f.aplicaciones),
    riesgos: arr(f.riesgos),
    trl: Number(f.trl) || null,
    proximos_pasos: arr(f.proximos_pasos),
    preguntas: arr(f.preguntas),
    motor,
    origen: 'consigna',
    nivel: 1,
    creado: new Date().toISOString(),
    profundizaciones: [],
  };
  const r = await saveDoc(doc);
  return Object.assign({ id: code, _where: r.where }, doc);
}
function goView() {
  setPlay(false);
  setTime(1);
  G.tgt.set(0, 10, 0);
  G.pol = 1.08;
  G.dist = W / H < 0.8 ? 250 : 190;
  lastI = performance.now();
}
async function runMission() {
  if (AG.running) return;
  const ta = $('#agm');
  const m = ((ta && ta.value) || AG.mission).trim();
  if (!m) return;
  AG.mission = m;
  Object.assign(AG, { active: true, running: true, idle: false, tied: [], target: null, log: [] });
  const ul = $('#aglog');
  if (ul) ul.innerHTML = '';
  updBtns();
  goView();
  setStatus('El pulpo autómata se lanza…');
  let f = null,
    motor = 'local';
  try {
    const lim = SAMPLE ? await SAMPLE.limits().catch(() => null) : null;
    if (SAMPLE && lim && lim.tools) {
      AG.ctl = new AbortController();
      setStatus('Esperando a Claude (la primera vez pide permiso)…');
      f = await SAMPLE.json(missionPrompt(m), { tools: TOOLS, signal: AG.ctl.signal, modelTier: 'default' });
      motor = 'Claude';
      if (!rolesOK()) {
        agLog('Completa los tentáculos obligatorios que faltan.');
        await localExplore(m);
      }
    } else {
      await localExplore(m);
      if (SAMPLE) {
        AG.ctl = new AbortController();
        setStatus('Claude redacta la ficha…');
        f = await SAMPLE.json(fichaPrompt(m), { signal: AG.ctl.signal, cache: false });
        motor = 'Claude';
      } else f = localFicha(m);
    }
  } catch (e) {
    const c = e && e.code;
    if (c === 'cancelled') {
      setStatus('Detenido.');
      AG.running = false;
      AG.idle = true;
      AG.target = null;
      updBtns();
      return;
    }
    if (
      [
        'not_granted',
        'sampling_disabled',
        'not_declared',
        'capability_disabled',
        'capability_removed',
      ].includes(c)
    )
      SAMPLE = null;
    agLog(
      'Claude no respondió (' + esc(c || (e && e.message) || 'error') + '); el pulpo sigue en modo local.',
    );
    if (!rolesOK()) await localExplore(m);
    f = localFicha(m);
    motor = 'local';
  }
  setStatus('Inscribiendo la invención…');
  AG.target = null;
  const doc = await saveInv(f, motor);
  AG.running = false;
  AG.idle = true;
  updBtns();
  setStatus(`Invención inscrita: ${doc.codigo} · guardada en ${doc._where}`);
  setTimeout(() => {
    if (!AG.running) AG.tied = [];
  }, 5000);
  showFicha(doc);
}
function showAgent() {
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#a8f4e8">Pulpo con consigna · el más alto</div><h2>Lanzar un pulpo con consigna</h2>
  <p>Escribe una misión. El pulpo baja desde lo más alto, explora el océano y ata un tentáculo a la evidencia (una escama de la serpiente), otro a la IA y otro al software, hardware, sensor o sistema; luego suma solo los que la invención necesite, aunque pasen de 8 (máximo 12). Propone una invención que queda inscrita con su código PUL y su ficha.</p>
  <textarea id="agm" aria-label="Consigna"></textarea>
  <div class="row"><button class="act go" id="aggo">Lanzar pulpo</button><button class="act" id="agstop">Detener</button><button class="act" id="agdef">Consigna de ejemplo</button></div>
  <div class="status" id="agst"></div><ul class="log" id="aglog"></ul>
  <p class="note2" id="agmode"></p><div class="row"><button class="act" id="agreg">Ver registro completo</button></div><h3 id="agbt">Inventos por consigna</h3><ul id="agbit"></ul>`;
  $('#agm').value = AG.mission;
  $('#agm').addEventListener('input', (e) => {
    AG.mission = e.target.value;
  });
  $('#aggo').onclick = runMission;
  $('#agstop').onclick = () => {
    if (AG.ctl) AG.ctl.abort();
  };
  $('#agdef').onclick = () => {
    $('#agm').value = AG.mission = DEFAULT_MISSION;
  };
  $('#aglog').innerHTML = AG.log.map((h) => `<li>${h}</li>`).join('');
  $('#agst').textContent = AG.status;
  $('#agreg').onclick = showRegistro;
  accesoFauna('consigna');
  card.hidden = false;
  card.scrollTop = 0;
  refreshAgent();
}
function refreshAgent() {
  const m = $('#agmode');
  if (!m) return;
  m.textContent =
    (SAMPLE
      ? 'Motor: Claude, en tu cuenta (la primera vez pide permiso). '
      : 'Motor local: Claude no está disponible en esta vista; el pulpo elige por palabras clave y genera una ficha preliminar. ') +
    storeTxt();
  const L = INV.filter((i) => i.origen !== 'autonomo');
  $('#agbt').textContent = `Inventos por consigna (${L.length})`;
  $('#agbit').innerHTML =
    L.map(
      (i) =>
        `<li><button data-inv="${esc(i.codigo || i.id)}"><span>${esc(i.codigo || i.id)} · ${esc(String(i.creado || '').slice(0, 10))} · ${esc(i.motor || '')}</span>${esc(i.titulo || '')}</button></li>`,
    ).join('') || '<li class="note2">Aún no hay inventos.</li>';
  updBtns();
}
const lst = (t, a) =>
  a && a.length
    ? `<div class="sec"><h4>${t}</h4><ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
    : '';
const txt = (t, v) => (v ? `<div class="sec"><h4>${t}</h4><p>${esc(v)}</p></div>` : '');
const strip = (inv) => {
  const o = Object.assign({}, inv);
  delete o.profundizaciones;
  delete o.id;
  delete o._unsaved;
  return o;
};
function fichaMd(inv) {
  const ar = inv.arquitectura || {},
    L = (t, a) => (a && a.length ? `\n## ${t}\n` + a.map((x) => '- ' + x).join('\n') + '\n' : ''),
    P = (t, v) => (v ? `\n## ${t}\n${v}\n` : '');
  return (
    `# ${inv.codigo || inv.id} · ${inv.titulo || ''}\n\nFecha: ${String(inv.creado || '').slice(0, 10)} · Motor: ${inv.motor || ''}${inv.trl ? ' · TRL ' + inv.trl : ''}\n\n${inv.resumen || ''}\n` +
    P('Consigna', inv.consigna) +
    P('Problema', inv.problema) +
    P('Propuesta', inv.propuesta) +
    L(
      'Tentáculos atados',
      (inv.nodos || []).map((x) => {
        const o = byId[x.id] || EVBY[x.id];
        return `${x.rol && ROLES[x.rol] ? ROLES[x.rol] + ': ' : ''}${x.nombre || x.id} (${x.id})${x.aporte ? ': ' + x.aporte : ''}${o && o.ref ? ' — ' + o.ref : ''}`;
      }),
    ) +
    L('Hardware', ar.hardware) +
    L('Software', ar.software) +
    L('Datos', ar.datos) +
    L('Variables', inv.variables) +
    P('Validación', inv.validacion) +
    L('Aplicaciones en el deporte', inv.aplicaciones) +
    L('Riesgos y mitigación', inv.riesgos) +
    L('Próximos pasos', inv.proximos_pasos) +
    L('Preguntas de investigación', inv.preguntas) +
    (inv.profundizaciones || [])
      .map(
        (p, i) =>
          `\n## Profundización ${i + 1} (${String(p.fecha || '').slice(0, 10)})\n\n${p.texto || ''}\n`,
      )
      .join('')
  );
}
function storeTxt() {
  return dbState === 'ok'
    ? 'Registro: base de datos del artefacto y copia en este navegador.'
    : dbState === 'cargando'
      ? 'Conectando la base de datos; mientras tanto se guarda en este navegador.'
      : dbState === 'lento'
        ? 'La base de datos tarda; se guarda en este navegador y se sube después.'
        : dbState === 'repo'
          ? 'Vista de GitHub: inventos del repositorio más los creados en este navegador (expórtalos para subirlos).'
          : 'Sin base de datos: se guarda en este navegador; usa «Exportar registro» para conservarlo.';
}
function showFicha(inv) {
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  const code = inv.codigo || inv.id,
    ar = inv.arquitectura || {};
  card.className = 'card';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--gold)">Hipótesis de diseño · ${esc(code)}</div><h2>${esc(inv.titulo || '')}</h2><p class="warn">Propuesta generada por ${inv.origen === 'autonomo' ? 'combinación heurística (ponderación aleatoria y similitud con lo ya registrado)' : 'el pulpo con consigna'}; no evalúa novedad, patentabilidad ni validez. Requiere revisión humana, búsqueda de anterioridad y un plan de validación propio.</p>
  <div class="badges"><span class="badge">${esc(String(inv.creado || '').slice(0, 10))}</span><span class="badge ia">${inv.origen === 'autonomo' ? 'Pulpo autómata' : 'Consigna'} · nivel ${esc(inv.nivel || 1)}</span><span class="badge">Motor: ${esc(inv.motor || '')}</span>${inv.trl ? `<span class="badge">TRL ${esc(inv.trl)}</span>` : ''}${inv.puntaje ? `<span class="badge">Puntaje ${Math.round(inv.puntaje * 100)}</span>` : ''}${inv._pend ? '<span class="badge C">Solo en este navegador</span>' : ''}</div>
  <p>${esc(inv.resumen || '')}</p>${recFicha(inv)}${txt('Consigna', inv.consigna)}${txt('Problema', inv.problema)}${txt('Propuesta', inv.propuesta)}
  <div class="sec"><h4>Tentáculos atados (${(inv.nodos || []).length})</h4><ul>${(inv.nodos || [])
    .slice()
    .sort(
      (a, b) =>
        ['evidencia', 'ia', 'sistema', 'extra'].indexOf(a.rol || 'extra') -
        ['evidencia', 'ia', 'sistema', 'extra'].indexOf(b.rol || 'extra'),
    )
    .map(
      (x) =>
        `<li style="list-style:none;margin-left:-16px"><button ${byId[x.id] ? `data-id="${esc(x.id)}"` : EVBY[x.id] ? `data-ev="${esc(x.id)}"` : `data-inv="${esc(x.id)}"`}><span>${x.rol && ROLES[x.rol] ? `<b style="color:${ROLEC[x.rol]}">${esc(ROLES[x.rol])}</b> · ` : ''}${esc(byId[x.id] ? areaName(byId[x.id]) : EVBY[x.id] ? 'Serpiente de la evidencia' : 'Nodo superior (invención)')}${x.aporte ? ' · ' + esc(x.aporte) : ''}</span>${esc(x.nombre || x.id)}</button></li>`,
    )
    .join('')}</ul></div>
  ${lst('Hardware', ar.hardware)}${lst('Software', ar.software)}${lst('Datos', ar.datos)}${lst('Variables', inv.variables)}${txt('Validación', inv.validacion)}${lst('Aplicaciones en el deporte', inv.aplicaciones)}${lst('Riesgos y mitigación', inv.riesgos)}${lst('Próximos pasos', inv.proximos_pasos)}${lst('Preguntas de investigación', inv.preguntas)}
  ${(inv.profundizaciones || []).map((p, i) => `<div class="sec"><h4>Profundización ${i + 1} · ${esc(String(p.fecha || '').slice(0, 10))}</h4><pre>${esc(p.texto || '')}</pre></div>`).join('')}
  <div class="sec" id="deepbox" hidden><h4>Profundizando con Claude</h4><pre id="deepout"></pre></div>
  <div class="row"><button class="act go" id="llevar8">Revisar en el laboratorio</button><button class="act" id="fdeep">Profundizar con Claude</button><button class="act" id="fcopy">Copiar ficha</button><button class="act" id="fdl">Descargar .md</button><button class="act" id="fback">Bitácora</button></div><p class="note2" id="fnote"></p>`;
  card.hidden = false;
  card.scrollTop = 0;
  $('#llevar8').onclick=()=>taller.iniciar(4, [inv.consigna, inv.titulo, inv.propuesta].filter(Boolean).join(' · ').slice(0,800),(inv.nodos||[]).map(n=>n.id));
  $('#fdeep').disabled = !SAMPLE;
  if (!SAMPLE) $('#fnote').textContent = 'Profundizar necesita Claude disponible en esta vista.';
  $('#fdeep').onclick = () => deepen(inv);
  $('#fcopy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(fichaMd(inv));
      $('#fnote').textContent = 'Ficha copiada al portapapeles.';
    } catch (e) {
      $('#fnote').textContent = 'No se pudo copiar.';
    }
  };
  $('#fdl').onclick = () => downloadMd(inv);
  $('#fback').onclick = showRegistro;
  $('#fback').textContent = 'Registro';
}
async function downloadMd(inv) {
  const n = $('#fnote'),
    dl = await cu('downloads'),
    name = (inv.codigo || 'invento') + '.md',
    data = fichaMd(inv);
  if (dl) {
    try {
      await dl.save({ filename: name, data });
      n.textContent = 'Descarga lista.';
      return;
    } catch (e) {}
  }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'text/markdown' }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    n.textContent = 'Descarga lista: ' + name;
  } catch (e) {
    n.textContent = 'La descarga no se completó; usa «Copiar ficha».';
  }
}
async function deepen(inv) {
  if (!SAMPLE) return;
  const box = $('#deepbox'),
    out = $('#deepout'),
    b = $('#fdeep'),
    note = $('#fnote');
  box.hidden = false;
  b.disabled = true;
  out.textContent = 'Pensando… (puede tardar uno o dos minutos)';
  const nodes = (inv.nodos || [])
    .map((x) => byId[x.id] || EVBY[x.id])
    .filter(Boolean)
    .map((n) => (n.kind === 'e' ? evBrief(n) : Object.assign(brief(n), { referencia: n.ref })));
  const prompt = `Eres ingeniero biomédico e investigador en biomecánica deportiva. Profundiza esta invención para que un equipo de fisioterapia, ingeniería y ciencias del deporte la desarrolle en un laboratorio con plataformas de fuerza AMTI, captura óptica Qualisys y sensores inerciales.

Ficha (JSON):
${JSON.stringify(strip(inv))}

Nodos del océano en que se basa:
${JSON.stringify(nodes)}

Escribe en español, en Markdown, con estos apartados:
1. Plan de desarrollo por fases (TRL de llegada y duración estimada).
2. Lista de materiales con cantidades y costo aproximado en USD.
3. Esquema de conexiones (en texto).
4. Código inicial comentado: firmware (Arduino/ESP32 u otro que corresponda) y un script de análisis en Python.
5. Protocolo de validación frente al patrón de oro: muestra, pruebas y análisis estadístico (ICC, SEM, MDC, Bland-Altman).
6. Riesgos técnicos y mitigación.
7. El próximo experimento concreto para esta semana.
Sé específico y realista; marca como estimado lo que no sea seguro.`;
  try {
    const r = await SAMPLE(prompt, {
      signal: new AbortController().signal,
      cache: false,
      onText: (u) => {
        out.textContent = u.text;
      },
    });
    const prof = (inv.profundizaciones || []).concat([{ fecha: new Date().toISOString(), texto: r.text }]);
    inv.profundizaciones = prof;
    const sv = await saveDoc(Object.assign({}, cleanDoc(inv), { profundizaciones: prof }));
    note.textContent = 'Profundización guardada en ' + sv.where + '.';
  } catch (e) {
    out.textContent = (e && e.text) || '';
    const c = e && e.code;
    note.textContent =
      c === 'not_granted'
        ? 'No se dio permiso para usar Claude.'
        : 'Claude no respondió (' + (c || 'error') + ').';
    if (c === 'not_granted') SAMPLE = null;
  } finally {
    b.disabled = !SAMPLE;
  }
}
function syncPearls() {
  const aut = INV.filter((i) => i.origen === 'autonomo').slice(0, 48),
    keep = new Set(
      INV.filter((i) => i.origen !== 'autonomo')
        .concat(aut)
        .map((i) => i.codigo || i.id),
    );
  for (const [k, p] of [...PMAP]) {
    if (!keep.has(k)) {
      scene.remove(p.g);
      p.threads.forEach((t) => {
        scene.remove(t.line);
        t.line.geometry.dispose();
      });
      p.lb.remove();
      PMAP.delete(k);
    }
  }
  for (const inv of INV) {
    const k = inv.codigo || inv.id;
    if (!keep.has(k)) continue;
    let p = PMAP.get(k);
    if (!p) {
      const au = inv.origen === 'autonomo',
        g = new THREE.Group();
      g.add(
        au
          ? new THREE.Mesh(
              crystalGeo,
              new THREE.MeshPhongMaterial({
                color: 0xe6d2ff,
                emissive: 0x4a2a7a,
                shininess: 120,
                transparent: true,
                opacity: 0.92,
              }),
            )
          : new THREE.Mesh(
              pearlGeo,
              new THREE.MeshPhongMaterial({ color: 0xfff4e0, emissive: 0x5a3a7a, shininess: 120 }),
            ),
        glow(new THREE.Color(au ? '#cdb4ff' : '#ffe7b8'), au ? 9 : 12, 0.6),
      );
      const hl = sprite(haloT, au ? IAC : GOLD, au ? 6 : 7.5, 0.75);
      g.add(hl);
      scene.add(g);
      p = { k, g, au, halo: hl, threads: [], lb: mkLb('lp' + (au ? ' aut' : ''), k), pos: V(0, 0, 0) };
      PMAP.set(k, p);
    }
    p.inv = inv;
    p.lvl = Math.max(1, +inv.nivel || 1);
    p.recent = !p.au || aut.indexOf(inv) < 6;
    const ids = (inv.nodos || []).map((x) => String(x.id)).slice(0, MAXT);
    if (p.threads.map((t) => t.id).join() !== ids.join()) {
      p.threads.forEach((t) => {
        scene.remove(t.line);
        t.line.geometry.dispose();
      });
      p.threads = ids.map((id) => ({
        id,
        line: mkLine(24, fade(p.au ? IAC : GOLD, 24, 0.85, 0.15), p.au ? 0.45 : 0.6),
      }));
    }
  }
  PEARLS.length = 0;
  const byL = {};
  for (const p of PMAP.values()) {
    PEARLS.push(p);
    const L = p.lvl;
    (byL[L] = byL[L] || []).push(p);
  }
  for (const L in byL)
    byL[L].sort((a, b) => a.k.localeCompare(b.k)).forEach((p, i) => {
      p.ang = i * 2.39996 + +L * 0.7;
      p.rad = 17 + (i % 4) * 5;
      p.hy = (i % 2) * 1.6;
    });
}
cu('sample').then((f) => {
  SAMPLE = f;
  refreshAgent();
});
cu('db').then((d) => {
  DB = d;
  if (!d) {
    dbState = 'sin';
    Promise.resolve(REPO)
      .then((l) => {
        if (Array.isArray(l)) {
          REPO = l.map((x) => Object.assign({ origen: 'consigna', nivel: 1 }, x));
          dbState = 'repo';
          mergeInv();
        }
      })
      .catch(() => {});
    mergeInv();
    return;
  }
  const t = setTimeout(() => {
    if (dbState === 'cargando') {
      dbState = 'lento';
      refreshAgent();
      refreshReg();
    }
  }, 10000);
  let first = true;
  try {
    d.collection('inventos').onSnapshot(
      (s) => {
        if (!s.metadata.fromCache) {
          clearTimeout(t);
          dbState = 'ok';
        }
        DBDOCS = s.docs.map((x) => Object.assign({ id: x.id }, x.data()));
        for (const x of DBDOCS) {
          const l = LOCAL.find((y) => y.codigo === x.codigo);
          if (!l || !l._pend) upsertLocal(x, false);
        }
        persistLocal();
        mergeInv();
        if (first && dbState === 'ok') {
          first = false;
          syncPending();
        }
      },
      (e) => {
        clearTimeout(t);
        dbState = 'error';
        refreshAgent();
        refreshReg();
      },
    );
  } catch (e) {
    dbState = 'error';
    refreshAgent();
  }
});
mergeInv();
