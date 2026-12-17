// ---------- pulpo autómata con consigna
const DEFAULT_MISSION =
  'Crear un sistema de baropodometría con Velostat y una plataforma de fuerza integrada que sirva para el deporte. Explora el océano y conecta presión plantar, plataformas de fuerza, IMU, IA y análisis de datos.';
const AG = {
  active: false,
  running: false,
  tied: [],
  target: null,
  idle: false,
  ctl: null,
  mission: DEFAULT_MISSION,
  log: [],
  status: '',
};
let SAMPLE = null,
  DB = null,
  INV = [],
  dbState = 'cargando';
const cu =
  window.claude && window.claude.use
    ? (n) =>
        Promise.resolve()
          .then(() => window.claude.use(n))
          .catch(() => null)
    : async () => null;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const arr = (v) => (Array.isArray(v) ? v.map((x) => String(x)).slice(0, 24) : []);
const areaName = (n) => (n.kind === 'n' ? A[n.area].name : 'Convergencia (pulpo)');
const brief = (n) => ({
  id: n.id,
  nombre: n.name,
  anio: n.year,
  area: areaName(n),
  linaje: n.kind === 'n' ? A[n.area].strands[n.strand] : '',
  evidencia: n.ev,
  usa_ia: !!n.ai,
  descripcion: n.desc,
});
const STOP = new Set(
  'para con que del las los una uno por sus este esta como entre sobre desde hacia sistema crear integrada integrado sirva sirve explora explorar oceano conecta conectar nuevas nuevo nueva deporte deportes etc'.split(
    ' ',
  ),
);
const SYN = {
  baropodometr: ['presion', 'plantar', 'plantilla', 'pedobarograf', 'huella'],
  presion: ['presion', 'plantar', 'plantilla'],
  plantar: ['plantar', 'huella', 'plantilla'],
  velostat: ['velostat', 'piezorresistiv', 'bajo costo'],
  plataforma: ['plataforma', 'fuerza', 'reaccion del suelo'],
  fuerza: ['fuerza', 'plataforma', 'potencia'],
  imu: ['imu', 'inercial', 'acelerometr', 'mems'],
  inercial: ['inercial', 'acelerometr', 'imu'],
  ia: ['inteligencia artificial', 'aprendizaje', 'redes neuronales', 'profundo'],
  datos: ['datos', 'analitica', 'carga', 'estadistic'],
  analisis: ['analisis', 'analitica', 'datos'],
  salto: ['salto', 'vuelo', 'bosco'],
  marcha: ['marcha'],
  video: ['video', 'camara', 'sin marcadores'],
  lesion: ['lesion', 'riesgo'],
  fourier: ['fourier', 'espectr', 'frecuencia'],
  senal: ['senal', 'muestreo', 'filtro', 'espectr'],
  filtro: ['filtro', 'suavizado', 'ruido', 'kalman'],
  emg: ['emg', 'electromiograf', 'senal'],
  electronica: ['transistor', 'circuito', 'chip', 'galga', 'piezoelectric'],
  sensor: ['sensor', 'galga', 'piezoelectric', 'mems'],
  software: ['python', 'matlab', 'software', 'codigo', 'abierto'],
  python: ['python', 'codigo'],
  bluetooth: ['bluetooth', 'inalambric', 'bateria'],
  orientacion: ['orientacion', 'kalman', 'madgwick', 'imu'],
  confiabilidad: ['confiabilidad', 'icc', 'bland', 'error tipico'],
  estadistica: ['estadistic', 'regresion', 'bayes', 'efectos mixtos'],
  composicion: ['composicion', 'dxa', 'bioimpedancia', 'volumen'],
  camara: ['camara', 'video', 'tof', 'profundidad'],
  arbitraje: ['arbitraje', 'linea de gol', 'hawk', 'var'],
  norma: ['norma', 'reglamento', 'ley', 'consenso'],
  musculo: ['emg', 'electromiograf', 'muscul', 'tensiomiograf'],
  glucosa: ['glucosa', 'sudor', 'lactato'],
};
function expand(q) {
  const toks = norm(q)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t));
  const out = new Set(toks);
  for (const t of toks)
    for (const k in SYN)
      if ((t.length > 3 && k.startsWith(t.slice(0, 6))) || t.startsWith(k)) SYN[k].forEach((x) => out.add(x));
  return [...out];
}
const hayOf = (n) =>
  norm(
    n.name +
      ' ' +
      n.desc +
      ' ' +
      (n.ref || '') +
      ' ' +
      (n.kind === 'n'
        ? A[n.area].name + ' ' + A[n.area].strands[n.strand]
        : 'convergencia ' + (n.short || '')),
  );
function buscar(q, k = 10) {
  const toks = expand(q);
  return ALL.map((n) => {
    const h = hayOf(n);
    let s = 0;
    for (const t of toks) {
      if (t === 'ia') {
        if (n.ai) s += 1;
        continue;
      }
      if (t.length < 3) continue;
      if (h.includes(t)) s += t.length > 5 ? 2 : 1;
    }
    if (s) s += (n.ev === 'A' ? 0.4 : n.ev === 'B' ? 0.2 : 0) + (n.year >= 2010 ? 0.3 : 0);
    return { n, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map((x) => x.n);
}
function agLog(html) {
  AG.log.push(html);
  const ul = $('#aglog');
  if (ul) {
    const li = document.createElement('li');
    li.innerHTML = html;
    ul.appendChild(li);
    ul.scrollTop = 1e6;
  }
}
function setStatus(t) {
  AG.status = t;
  const e = $('#agst');
  if (e) e.textContent = t;
}
function updBtns() {
  const g = $('#aggo'),
    s = $('#agstop');
  if (g) g.disabled = AG.running;
  if (s) s.disabled = !AG.running;
}
const isSis = (n) =>
  n.kind === 'n' && (['el', 'wb', 'se'].includes(n.area) || n.type === 'pr' || n.type === 'pt');
const isIAn = (n) => n.kind === 'n' && (n.ai || n.area === 'ia');
const rolesOK = () => ['evidencia', 'ia', 'sistema'].every((r) => AG.tied.some((t) => t.rol === r));
function tieStatus() {
  const f = (r) => (AG.tied.some((t) => t.rol === r) ? '✓' : 'pendiente');
  const x = AG.tied.filter((t) => t.rol === 'extra').length;
  return `Tentáculos: ${AG.tied.length} · evidencia ${f('evidencia')} · IA ${f('ia')} · sistema ${f('sistema')}${x ? ` · ${x} adicional${x > 1 ? 'es' : ''}` : ''}`;
}
const evBrief = (e) => ({
  id: e.id,
  nombre: e.name,
  anio: e.year,
  tema: e.tema,
  tipo: e.tipo,
  evidencia: e.ev,
  avance: e.avance,
  referencia: e.ref,
  tecnologias: e.techs.map((t) => (byId[t] ? byId[t].name : t)),
});
function buscarEv(q, k = 6) {
  const toks = expand(q);
  return EVD.map((e) => {
    const h = norm(
      e.name +
        ' ' +
        e.short +
        ' ' +
        e.tema +
        ' ' +
        e.tipo +
        ' ' +
        e.avance +
        ' ' +
        e.techs.map((t) => (byId[t] ? byId[t].name : '')).join(' '),
    );
    let s = 0;
    for (const t of toks) {
      if (t.length < 3) continue;
      if (h.includes(t)) s += t.length > 5 ? 2 : 1;
    }
    if (s) s += e.ev === 'A' ? 0.5 : 0;
    return { e, s };
  })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, k)
    .map((x) => x.e);
}
async function tie(n, aporte, rol) {
  rol = ROLES[rol] ? rol : 'extra';
  if (AG.tied.length >= MAXT) throw new Error(`Ya hay ${MAXT} tentáculos atados.`);
  if (AG.tied.some((t) => t.n === n)) throw new Error('Ese nodo ya está atado.');
  if (rol !== 'extra' && AG.tied.some((t) => t.rol === rol)) rol = 'extra';
  if (rol === 'evidencia' && n.kind !== 'e')
    throw new Error('El tentáculo de evidencia va a una escama de la serpiente: usa atar_evidencia.');
  if (n.kind === 'e' && rol !== 'evidencia') rol = 'evidencia';
  if (rol === 'ia' && !isIAn(n)) throw new Error('Ese nodo no usa IA: elige otro para el tentáculo de IA.');
  if (rol === 'sistema' && !isSis(n))
    throw new Error('Ese nodo no es software, hardware, sensor ni sistema.');
  if (n.kind === 'n' && !A[n.area].on) toggleArea(n.area, true);
  if (n.kind === 'e') ensureLevel(3);
  AG.target = n;
  agLog(`Va hacia <b>${esc(n.name)}</b>`);
  await wait(1200);
  AG.tied.push({ n, aporte: String(aporte || ''), rol });
  n.pulse = 1;
  agLog(
    `Tentáculo de ${ROLES[rol].toLowerCase()}: <b>${esc(n.name)}</b> (${n.year})${aporte ? ' · ' + esc(aporte) : ''}`,
  );
  setStatus(tieStatus());
  return {
    atados: AG.tied.length,
    faltan: ['evidencia', 'ia', 'sistema'].filter((r) => !AG.tied.some((t) => t.rol === r)),
    maximo: MAXT,
  };
}
const TOOLS = [
  {
    name: 'buscar_nodos',
    description:
      'Busca tecnologías del océano por palabras clave en español (por ejemplo "presión plantar", "plataforma de fuerza", "IMU", "aprendizaje automático"). Devuelve hasta 10 nodos con id, nombre, año, área, evidencia y descripción.',
    inputSchema: { type: 'object', properties: { consulta: { type: 'string' } }, required: ['consulta'] },
    execute: async (inp) => {
      const q = String(inp.consulta || '');
      agLog(`Busca: «${esc(q)}»`);
      setStatus('Explorando el océano…');
      const r = buscar(q, 10);
      if (r[0]) AG.target = r[0];
      await wait(500);
      return r.map(brief);
    },
  },
  {
    name: 'ver_nodo',
    description: 'Devuelve la ficha de un nodo por su id, con su referencia y sus conexiones en el océano.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
    execute: async (inp) => {
      const n = byId[String(inp.id)];
      if (!n) throw new Error('No existe ese id');
      AG.target = n;
      agLog(`Examina <b>${esc(n.name)}</b>`);
      await wait(600);
      return Object.assign(brief(n), {
        referencia: n.ref,
        conexiones: (adj[n.id] || []).slice(0, 12).map((c) => ({ tipo: c.k, id: c.o, nodo: byId[c.o].name })),
      });
    },
  },
  {
    name: 'buscar_evidencia',
    description:
      'Busca en la serpiente de la evidencia (posicionamientos del ACSM, la NSCA y el COI, y metaanálisis) los documentos que respaldan un objetivo deportivo. Devuelve hasta 6 con id, tema, avance para el deporte y tecnologías relacionadas.',
    inputSchema: { type: 'object', properties: { consulta: { type: 'string' } }, required: ['consulta'] },
    execute: async (inp) => {
      const q = String(inp.consulta || '');
      agLog(`Busca evidencia: «${esc(q)}»`);
      ensureLevel(3);
      const r = buscarEv(q, 6);
      if (r[0]) AG.target = r[0];
      await wait(500);
      return r.map(evBrief);
    },
  },
  {
    name: 'atar_evidencia',
    description:
      'Ata el tentáculo de evidencia a una escama de la serpiente por su id. Obligatorio y único. En "aporte" di qué respalda ese documento.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string' }, aporte: { type: 'string' } },
      required: ['id', 'aporte'],
    },
    execute: async (inp) => {
      const e = EVBY[String(inp.id)];
      if (!e) throw new Error('No existe esa evidencia');
      return tie(e, inp.aporte, 'evidencia');
    },
  },
  {
    name: 'atar_nodo',
    description:
      'Ata un tentáculo a un nodo por su id. "rol" es "ia" (una tecnología que usa IA; obligatorio y único), "sistema" (el software, hardware, sensor o sistema que la hace funcionar; obligatorio y único) o "extra" (cualquier otro nodo que la invención de verdad necesite). Máximo 12 tentáculos en total. En "aporte" di qué toma la invención de ese nodo.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        rol: { type: 'string', enum: ['ia', 'sistema', 'extra'] },
        aporte: { type: 'string' },
      },
      required: ['id', 'rol', 'aporte'],
    },
    execute: async (inp) => {
      const n = byId[String(inp.id)];
      if (!n) throw new Error('No existe ese id');
      return tie(n, inp.aporte, inp.rol);
    },
  },
];
const AREAS_TXT = () => AREAS.map((a) => a.name + ' (' + a.strands.join(', ') + ')').join('; ');
const FORMAT = `{"titulo":"nombre corto y memorable","resumen":"2-3 frases","problema":"qué problema resuelve","propuesta":"cómo funciona","nodos":[{"id":"id del nodo o de la evidencia","rol":"evidencia | ia | sistema | extra","aporte":"qué aporta"}],"arquitectura":{"hardware":["..."],"software":["..."],"datos":["..."]},"variables":["variables que mide"],"validacion":"protocolo frente a patrón de oro y estadística","aplicaciones":["usos en deporte"],"riesgos":["riesgo y mitigación"],"trl":2,"proximos_pasos":["..."],"preguntas":["preguntas de investigación"]}`;
const CTX =
  'Lo usa un fisioterapeuta e investigador en ciencias del movimiento que dirige un laboratorio con plataformas de fuerza AMTI, captura óptica Qualisys y sensores inerciales, y que desarrolla herramientas propias de análisis de huella plantar.';
function missionPrompt(m) {
  return `Eres el «pulpo autómata» del Océano de tecnologías del deporte: un mapa 3D de ${ALL.length} tecnologías del deporte (medusas por área, tentáculos = linajes en el tiempo). ${CTX}

Consigna: «${m}»

Áreas del océano: ${AREAS_TXT()}; además hay pulpos de convergencia.

Procedimiento:
1. Explora con buscar_nodos (al menos 3 consultas distintas) y examina con ver_nodo los nodos más prometedores.
2. Ata los tres tentáculos obligatorios, uno de cada uno: (a) con buscar_evidencia y atar_evidencia, el documento de evidencia aplicada que respalda el objetivo deportivo; (b) con atar_nodo y rol "ia", la tecnología de IA; (c) con atar_nodo y rol "sistema", el software, hardware, sensor o sistema que hará funcionar la invención.
3. Suma con atar_nodo y rol "extra" solo los nodos adicionales que la invención de verdad necesite: pueden ser ninguno o varios, y el total puede pasar de 8 si hace falta (máximo 12). No ates nodos de relleno. Prioriza evidencia A y di en «aporte» qué toma la invención de cada uno.
4. Inventa UNA aplicación nueva, concreta y factible, que combine esos tentáculos para cumplir la consigna.

Tu mensaje final debe ser SOLO un objeto JSON en español con esta forma:
${FORMAT}
No inventes datos de los nodos: usa solo lo que devuelven las herramientas.`;
}
function fichaPrompt(m) {
  return `Eres el «pulpo autómata» del Océano de tecnologías del deporte. ${CTX}
Consigna: «${m}»
El pulpo ató estos tentáculos (JSON; «rol» dice su función): ${JSON.stringify(AG.tied.map((t) => Object.assign({ rol: t.rol }, t.n.kind === 'e' ? evBrief(t.n) : brief(t.n))))}
Inventa UNA aplicación nueva, concreta y factible, que los combine para cumplir la consigna. Responde SOLO con un objeto JSON en español con esta forma:
${FORMAT}`;
}
async function localExplore(m) {
  const toks = norm(m).split(/[^a-z0-9]+/),
    concepts = [];
  for (const t of toks)
    for (const k in SYN)
      if (((t.length > 3 && k.startsWith(t.slice(0, 6))) || t.startsWith(k)) && !concepts.includes(k))
        concepts.push(k);
  const qs = concepts.length ? concepts.map((k) => SYN[k].join(' ')) : expand(m).filter((t) => t.length > 3);
  const res = [];
  for (const q of qs.slice(0, 5)) {
    agLog(`Busca: «${esc(q)}»`);
    setStatus('Explorando el océano (modo local)…');
    const r = buscar(q, 8);
    if (r[0]) AG.target = r[0];
    res.push(r);
    await wait(400);
  }
  const pool = [...new Set(res.flat().concat(buscar(m, 12)))],
    free = (n) => n && !AG.tied.some((t) => t.n === n),
    has = (r) => AG.tied.some((t) => t.rol === r);
  if (!has('evidencia')) {
    agLog(`Busca evidencia: «${esc(m.slice(0, 60))}»`);
    const e = buscarEv(m, 3).find(free) || EVD.filter((x) => x.ev === 'A').find(free);
    if (e) await tie(e, '', 'evidencia');
  }
  if (!has('ia')) {
    const n =
      pool.find((x) => isIAn(x) && free(x)) ||
      N.filter((x) => x.ai && x.ev === 'A' && free(x)).sort((a, b) => b.year - a.year)[0];
    if (n) await tie(n, '', 'ia');
  }
  if (!has('sistema')) {
    const n =
      pool.find((x) => isSis(x) && free(x)) ||
      N.filter((x) => isSis(x) && x.ev === 'A' && free(x)).sort((a, b) => b.year - a.year)[0];
    if (n) await tie(n, '', 'sistema');
  }
  let extra = 0;
  for (const r of res) {
    if (AG.tied.length >= MAXT || extra >= 4) break;
    const n = r.find(free);
    if (n) {
      await tie(n, '', 'extra');
      extra++;
    }
  }
}
function localFicha(m) {
  const ns = AG.tied.map((t) => t.n);
  return {
    titulo: 'Propuesta preliminar: ' + m.split(/[.;:]/)[0].slice(0, 70),
    resumen:
      'Ficha generada sin IA a partir de los tentáculos que el pulpo ató por coincidencia de palabras clave: uno a la evidencia, uno a la IA, uno al sistema y los adicionales que encontró. Es un punto de partida: profundízala con Claude cuando esté disponible.',
    problema: m,
    propuesta: 'Combinar: ' + ns.map((n) => n.name).join('; ') + '.',
    nodos: AG.tied.map((t) => ({ id: t.n.id, rol: t.rol, aporte: t.n.kind === 'e' ? t.n.avance : t.n.desc })),
    arquitectura: {
      hardware: ns.filter((n) => n.type === 'pr' || (n.kind === 'n' && isSis(n))).map((n) => n.name),
      software: ns.filter((n) => n.ai).map((n) => n.name),
      datos: ['Variables de cada nodo atado'],
    },
    variables: [],
    validacion:
      'Comparar contra el patrón de oro del área (por ejemplo, plataforma de fuerza de laboratorio) con ICC, SEM y Bland-Altman.',
    aplicaciones: [],
    riesgos: ['Selección por palabras clave: revisar la pertinencia de cada nodo.'],
    trl: 1,
    proximos_pasos: ['Revisar los tentáculos', 'Profundizar con Claude'],
    preguntas: [],
  };
}
function nextCode(pre) {
  const y = new Date().getFullYear(),
    re = new RegExp('^' + pre + '-(\\d{4})-(\\d{3,4})$');
  let mx = 0;
  for (const i of INV) {
    const r = re.exec(String(i.codigo || i.id));
    if (r && +r[1] === y) mx = Math.max(mx, +r[2]);
  }
  return `${pre}-${y}-${String(mx + 1).padStart(pre === 'AUT' ? 4 : 3, '0')}`;
}
