// ---------- pulpo autómata: análisis permanente desde la cima, siempre con IA, y registro de nodos superiores
const AUTO_MAX_DAY = 20;
const AUTO = {
  on: lsGet(LS_AUTO, false) === true,
  phase: 'Despertando',
  tied: [],
  target: null,
  analyzed: 0,
  registered: 0,
  rejected: 0,
  log: [],
};
const VARS = {
  eq: ['interacción calzado o implemento-superficie', 'presiones y rigidez'],
  im: ['ángulos articulares 3D', 'velocidades segmentarias'],
  ci: ['fuerza de reacción, impulso y RFD', 'centro de presión'],
  fi: ['frecuencia cardíaca y VFC', 'VO2, lactato o sudor'],
  wb: ['aceleraciones y orientación', 'carga externa'],
  tr: ['posición, velocidad y distancias', 'eventos del juego'],
  da: ['carga aguda y crónica', 'indicadores de rendimiento'],
  se: ['señales filtradas y espectro', 'confiabilidad (ICC, SEM, MDC)'],
  el: ['frecuencia de muestreo, latencia y batería', 'conectividad'],
  ia: ['predicciones con incertidumbre', 'explicación del modelo'],
};
const GOLDS = {
  eq: 'ensayos mecánicos y plataforma de fuerza',
  im: 'captura óptica con marcadores (Qualisys)',
  ci: 'plataforma de fuerza AMTI',
  fi: 'analizador de gases o ECG de 12 derivaciones',
  wb: 'captura óptica e IMU de referencia',
  tr: 'sistema óptico certificado o GPS de referencia',
  da: 'resultados observados en una cohorte prospectiva',
};
const TPL = {
  eq: 'equipamiento que se adapta al deportista',
  im: 'análisis de movimiento automático en el campo',
  ci: 'evaluación de fuerza portátil y calibrada',
  fi: 'monitoreo fisiológico continuo',
  wb: 'seguimiento de carga con sensores corporales',
  tr: 'seguimiento y arbitraje asistidos',
  da: 'tablero predictivo de carga y rendimiento',
};
const APPS = {
  eq: 'Elección y ajuste de calzado e implementos',
  im: 'Análisis técnico en entrenamiento y competencia',
  ci: 'Evaluación de fuerza y salto en pretemporada y retorno al deporte',
  fi: 'Control de intensidad y recuperación',
  wb: 'Seguimiento diario de carga y bienestar',
  tr: 'Análisis táctico y arbitraje',
  da: 'Decisiones de carga y prevención de lesiones',
};
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
function wpick(a, w) {
  let t = 0;
  const ws = a.map((x) => {
    const v = Math.max(0, w(x));
    t += v;
    return v;
  });
  let r = Math.random() * t;
  for (let i = 0; i < a.length; i++) {
    r -= ws[i];
    if (r <= 0) return a[i];
  }
  return a[a.length - 1];
}
const evW = (n) => (n.ev === 'A' ? 1.6 : n.ev === 'B' ? 1 : 0.45);
// Mezcla por tipo de nodo. Desde 8.1 hay muchos más artículos y patentes que productos;
// sin esta mezcla el autómata elegiría casi solo artículos (66 % del peso) y pocas tecnologías.
// Las proporciones reproducen la base 6.13 y reservan un lugar pequeño a las patentes.
const TMIX = { pr: 0.48, p: 0.3, n: 0.12, pt: 0.06, h: 0.04 };
function wpickT(a, w) {
  const g = {};
  for (const x of a) (g[x.type] ||= []).push(x);
  const ks = Object.keys(g);
  if (!ks.length) return undefined;
  return wpick(g[wpick(ks, (t) => TMIX[t] ?? 0.04)], w);
}
const supObj = (inv) => {
  const p = PMAP.get(inv.codigo || inv.id);
  return p
    ? {
        kind: 'inv',
        id: p.k,
        name: inv.titulo || p.k,
        year: 2026,
        area: 'sup',
        ev: 'B',
        nivel: p.lvl,
        pos: p.pos,
        peso: 2,
      }
    : null;
};
const shortN = (n) =>
  String(n.name)
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .split(/[:,]/)[0]
    .trim();
function todayCount() {
  const d = new Date().toISOString().slice(0, 10),
    o = lsGet(LS_DAY, {});
  return o.d === d ? o.n : 0;
}
function bumpToday() {
  const d = new Date().toISOString().slice(0, 10),
    o = lsGet(LS_DAY, {});
  lsSet(LS_DAY, { d, n: (o.d === d ? o.n : 0) + 1 });
}
function autoChoose() {
  const set = [],
    has = (x) => set.includes(x),
    areas = () => new Set(set.map((x) => x.area)),
    add = (x) => {
      if (x && !has(x) && set.length < 8) set.push(x);
    };
  const ring = N.filter((n) => !A[n.area].core && n.year >= 2012);
  const seed = wpickT(ring, (n) => n.peso * evW(n) * (1 + (n.year - 2012) / 5));
  add(seed);
  if (INV.length && Math.random() < 0.45) {
    const sups = INV.slice(0, 30).map(supObj).filter(Boolean);
    if (sups.length) add(wpick(sups, (x) => 1 + x.nivel));
  }
  add(
    wpick(
      N.filter((n) => n.area === 'ia' && n.year >= 2012 && n.strand < 3),
      (n) => n.peso * evW(n),
    ),
  );
  add(
    wpick(
      N.filter((n) => n.ai && !A[n.area].core && !has(n)),
      (n) => n.peso * evW(n),
    ),
  );
  add(
    wpick(
      N.filter((n) => n.area === 'se'),
      (n) => n.peso * (n.year >= 1950 ? 2 : 1),
    ),
  );
  add(
    wpick(
      N.filter((n) => n.area === 'el' && n.year >= 1990),
      (n) => n.peso,
    ),
  );
  for (const n of buscar(seed.name + ' ' + A[seed.area].strands[seed.strand], 14)) {
    if (set.length >= 8) break;
    if (n.kind === 'n' && !has(n) && !A[n.area].core && (!areas().has(n.area) || Math.random() < 0.25))
      add(n);
  }
  let guard = 0;
  while (set.length < 8 && guard++ < 40) {
    const pool = N.filter((n) => !A[n.area].core && n.year >= 2005 && !has(n) && !areas().has(n.area));
    add(pool.length ? wpickT(pool, (x) => x.peso * evW(x)) : rnd(N.filter((x) => !has(x) && x.year >= 2000)));
  }
  return { seed, set };
}
function autoScore(set) {
  const ids = new Set(set.map((x) => x.id));
  let mx = 0;
  for (const i of INV) {
    const o = new Set((i.nodos || []).map((x) => String(x.id)));
    let c = 0;
    for (const k of ids) if (o.has(k)) c++;
    mx = Math.max(mx, c / (ids.size + o.size - c || 1));
  }
  const nov = 1 - mx,
    evid = set.reduce((a, x) => a + (x.ev === 'A' ? 1 : x.ev === 'B' ? 0.65 : 0.25), 0) / set.length,
    div = Math.min(1, new Set(set.map((x) => x.area)).size / 7),
    rec = set.reduce((a, x) => a + cl((x.year - 1990) / 36, 0, 1), 0) / set.length;
  return { nov, evid, div, rec, score: 0.3 * nov + 0.3 * evid + 0.2 * div + 0.2 * rec };
}
function autoFicha(seed, set, ev) {
  const ia = set.find((x) => x.area === 'ia') || set.find((x) => x.ai),
    sups = set.filter((x) => x.kind === 'inv'),
    nodes = set.filter((x) => x.kind === 'n'),
    lvl = 1 + Math.max(0, ...sups.map((x) => x.nivel || 1));
  const ar = [...new Set(nodes.map((n) => n.area))],
    code = nextCode('AUT'),
    first = (t) => {
      const x = String(t),
        i = x.indexOf('. ');
      return i > 0 ? x.slice(0, i + 1) : x;
    };
  const hw = nodes
      .filter(
        (n) => ['el', 'wb', 'ci', 'eq', 'tr', 'im'].includes(n.area) && (n.type === 'pr' || n.type === 'pt'),
      )
      .map((n) => n.name),
    sw = nodes.filter((n) => ['ia', 'se', 'da'].includes(n.area) || n.ai).map((n) => n.name);
  return {
    codigo: code,
    origen: 'autonomo',
    nivel: lvl,
    puntaje: +ev.score.toFixed(3),
    motor: 'Pulpo autómata (local, sin costo)',
    creado: new Date().toISOString(),
    titulo: `${shortN(seed)} × ${shortN(ia)}: ${TPL[seed.area] || 'nueva aplicación deportiva'}`.slice(
      0,
      150,
    ),
    consigna: 'Exploración autónoma desde la cima, siempre con IA',
    resumen: `Propuesta de nivel ${lvl} que parte de «${seed.name}» y la combina con IA («${ia.name}»), señales y electrónica y otras ${Math.max(0, ar.length - 2)} áreas${sups.length ? ', apoyándose en ' + sups.map((x) => x.id).join(', ') : ''}. Es un punto de partida generado sin IA externa: profundízala con Claude si vale la pena.`,
    problema: `¿Cómo llevar «${seed.name}» a un uso deportivo más preciso, accesible y continuo?`,
    propuesta: set
      .map((x) =>
        x.kind === 'inv'
          ? `${x.id} (nodo superior): reutiliza esa invención como componente.`
          : `${x.name}: ${first(x.desc)}`,
      )
      .join(' '),
    nodos: set.map((x) => ({
      id: x.id,
      nombre: x.name,
      aporte: x.kind === 'inv' ? 'Nodo superior reutilizado' : first(x.desc),
    })),
    arquitectura: {
      hardware: hw.slice(0, 6),
      software: sw.slice(0, 6),
      datos: [...new Set(ar.flatMap((a) => VARS[a] || []))].slice(0, 6),
    },
    variables: [...new Set(ar.flatMap((a) => VARS[a] || []))].slice(0, 8),
    validacion: `Validez concurrente frente a ${GOLDS[seed.area] || 'el patrón de oro del área'}; confiabilidad test-retest con ICC(2,1), SEM y MDC; acuerdo con Bland-Altman.`,
    aplicaciones: [...new Set(ar.map((a) => APPS[a]).filter(Boolean))],
    riesgos: ['Combinación elegida por el autómata: revisar la pertinencia de cada nodo']
      .concat(
        nodes.some((n) => n.ev === 'C') ? ['Incluye nodos de evidencia C: verificar fechas y fuentes'] : [],
      )
      .concat(['Privacidad y consentimiento de los datos del deportista']),
    trl: 1,
    proximos_pasos: [
      'Revisar los 8 nodos',
      'Profundizar con Claude',
      'Diseñar un piloto con unas 20 personas',
    ],
    preguntas: [
      `¿Mejora la validez de «${shortN(seed)}» cuando se combina con «${shortN(ia)}»?`,
      '¿Qué error mínimo es aceptable para usarla en el seguimiento de deportistas?',
    ],
    profundizaciones: [],
  };
}
function autoLog(h) {
  AUTO.log.unshift(`<span>${new Date().toLocaleTimeString().slice(0, 5)}</span> ${h}`);
  AUTO.log.length = Math.min(AUTO.log.length, 40);
  refreshAuto();
}
function setAutoPhase(t) {
  AUTO.phase = t;
  const e = $('#autost');
  if (e) e.textContent = t;
}
async function autoCycle() {
  AUTO.tied = [];
  setAutoPhase('Explora la cima');
  const { seed, set } = autoChoose();
  for (const n of set) {
    if (!AUTO.on) {
      AUTO.tied = [];
      AUTO.target = null;
      return;
    }
    AUTO.target = n;
    await wait(900);
    AUTO.tied.push({ n });
    if (n.kind === 'n') n.pulse = 1;
    setAutoPhase(`Ata ${AUTO.tied.length} de 8`);
  }
  AUTO.target = null;
  setAutoPhase('Analiza la combinación');
  await wait(1600);
  if (!AUTO.on) {
    AUTO.tied = [];
    return;
  }
  const ev = autoScore(set);
  AUTO.analyzed++;
  if (ev.nov < 0.5 || ev.score < 0.68) {
    AUTO.rejected++;
    autoLog(
      `Descarta: novedad ${Math.round(ev.nov * 100)}, puntaje ${Math.round(ev.score * 100)} (mínimo 68)`,
    );
    setAutoPhase('Descartada; sigue buscando');
    await wait(1500);
    AUTO.tied = [];
    return;
  }
  if (todayCount() >= AUTO_MAX_DAY) {
    autoLog(
      `Propuesta con puntaje ${Math.round(ev.score * 100)}, sin inscribir: ya hay ${AUTO_MAX_DAY} inscritas hoy`,
    );
    setAutoPhase('Cupo diario completo; sigue analizando');
    await wait(1500);
    AUTO.tied = [];
    return;
  }
  const doc = autoFicha(seed, set, ev);
  setAutoPhase('Inscribe ' + doc.codigo);
  const r = await saveDoc(doc);
  bumpToday();
  AUTO.registered++;
  autoLog(
    `Inscribe <b>${esc(doc.codigo)}</b> (nivel ${doc.nivel}, puntaje ${Math.round(ev.score * 100)}) · ${esc(doc.titulo)} · ${esc(r.ok ? 'base de datos' : 'este navegador')}`,
  );
  await wait(1800);
  AUTO.tied = [];
}
async function autoLoop() {
  await wait(3500);
  for (;;) {
    if (AUTO.on) {
      try {
        await autoCycle();
      } catch (e) {
        autoLog('Error: ' + esc((e && e.message) || e));
        AUTO.tied = [];
      }
      setAutoPhase(AUTO.on ? 'Descansa y vuelve a explorar' : 'Apagado');
      await wait(AUTO.on ? 26000 + Math.random() * 14000 : 1200);
    } else {
      setAutoPhase('Apagado');
      await wait(1000);
    }
  }
}
function setAuto(on) {
  AUTO.on = on;
  lsSet(LS_AUTO, on);
  if (!on) {
    AUTO.tied = [];
    AUTO.target = null;
  }
  updAutoBtn();
  refreshAuto();
  autoLog(on ? 'Encendido' : 'Apagado');
}
function updAutoBtn() {
  const b = $('#autobtn');
  b.setAttribute('aria-pressed', AUTO.on);
  b.textContent = AUTO.on ? 'Autómata activo' : 'Autómata apagado';
}
function showAuto() {
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--ia)">Pulpo autómata · sobre la cima</div><h2>Análisis permanente de nuevos niveles</h2>
  <p>Camina sobre la cima y, mientras está encendido, combina 8 tecnologías: siempre una de IA, una de señales y matemática, una de electrónica y cómputo, y otras de varias áreas del deporte. A veces reutiliza invenciones previas, y así sube de nivel. Solo inscribe las combinaciones nuevas con buen puntaje (hasta ${AUTO_MAX_DAY} por día) con un código AUT. Funciona en tu navegador, sin gastar uso de Claude.</p>
  <div class="row"><button class="act go" id="autotog"></button><button class="act" id="autoreg">Ver registro</button></div>
  <div class="status" id="autost"></div><div class="stat" id="autostat"></div><ul class="log" id="autolog"></ul><h3 id="autobt"></h3><ul id="autobit"></ul>`;
  $('#autotog').onclick = () => setAuto(!AUTO.on);
  $('#autoreg').onclick = showRegistro;
  accesoFauna('automata');
  card.hidden = false;
  card.scrollTop = 0;
  refreshAuto();
}
function refreshAuto() {
  const t = $('#autotog');
  if (!t) return;
  t.textContent = AUTO.on ? 'Apagar' : 'Encender';
  $('#autost').textContent = AUTO.phase;
  $('#autostat').innerHTML =
    `<div><b>${AUTO.analyzed}</b>analizadas</div><div><b>${AUTO.registered}</b>inscritas</div><div><b>${todayCount()}/${AUTO_MAX_DAY}</b>hoy</div>`;
  $('#autolog').innerHTML =
    AUTO.log.map((h) => `<li>${h}</li>`).join('') || '<li>Esperando la primera exploración…</li>';
  const L = INV.filter((i) => i.origen === 'autonomo');
  $('#autobt').textContent = `Nodos superiores del autómata (${L.length})`;
  $('#autobit').innerHTML =
    L.slice(0, 25)
      .map(
        (i) =>
          `<li><button data-inv="${esc(i.codigo)}"><span>${esc(i.codigo)} · nivel ${esc(i.nivel || 1)} · ${esc(String(i.creado || '').slice(0, 10))}</span>${esc(i.titulo || '')}</button></li>`,
      )
      .join('') || '<li class="note2">Aún no hay inscritos.</li>';
}
let regTab = 'todos';
function showRegistro() {
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--gold)">Registro de nodos superiores</div><h2>Invenciones inscritas</h2>
  <p class="note2" id="regstore"></p><div class="tabs" id="regtabs"><button data-t="todos">Todos</button><button data-t="consigna">Consigna (PUL)</button><button data-t="autonomo">Autómata (AUT)</button></div>
  <div class="row"><button class="act go" id="regexp">Exportar registro (JSON)</button></div><p class="note2" id="regnote"></p><ul id="reglist"></ul>`;
  $('#regtabs').onclick = (e) => {
    const b = e.target.closest('[data-t]');
    if (b) {
      regTab = b.dataset.t;
      refreshReg();
    }
  };
  $('#regexp').onclick = () =>
    exportReg((t) => {
      $('#regnote').textContent = t;
    });
  card.hidden = false;
  card.scrollTop = 0;
  refreshReg();
}
function refreshReg() {
  const l = $('#reglist');
  if (!l) return;
  const pend = LOCAL.filter((d) => d._pend).length;
  $('#regstore').textContent =
    storeTxt() +
    (pend ? ` ${pend} pendiente(s) de subir a la base.` : '') +
    ' Para el repositorio, exporta el registro y guárdalo en la carpeta inventos/.';
  $('#regtabs')
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === regTab));
  const L = INV.filter(
    (i) => regTab === 'todos' || (regTab === 'autonomo' ? i.origen === 'autonomo' : i.origen !== 'autonomo'),
  );
  l.innerHTML =
    L.map(
      (i) =>
        `<li><button data-inv="${esc(i.codigo || i.id)}"><span>${esc(i.codigo || i.id)} · ${i.origen === 'autonomo' ? 'autómata' : 'consigna'} · nivel ${esc(i.nivel || 1)} · ${esc(String(i.creado || '').slice(0, 10))}</span>${esc(i.titulo || '')}</button></li>`,
    ).join('') || '<li class="note2">Aún no hay invenciones.</li>';
}
