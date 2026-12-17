// Índices de consulta independientes del renderer. Los registros originales son de solo lectura.
const root = $('#lab8'),
  panel = $('#l-content'),
  barra = $('#l-nav'),
  estado = $('#l-status');
const D = DATA,
  tecnologias = D.nodes,
  todo = [...D.nodes, ...D.pulpos],
  doc = D.evid;
const index = Object.fromEntries(todo.map((n) => [n.id, n])),
  area = Object.fromEntries(D.areas.map((n) => [n.id, n]));
const adj = new Map(todo.map((n) => [n.id, []])),
  docs = new Map(todo.map((n) => [n.id, []]));
for (const e of D.edges) {
  adj.get(e.src)?.push(e);
  adj.get(e.dst)?.push(e);
}
for (const e of doc) for (const id of e.techs) docs.get(id)?.push(e);
const latin = (s) =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
const nombre = (n) => n.name,
  txt = (n) =>
    latin(
      [n.name, n.ref, n.desc, n.avance, n.tema, n.id, n.patente?.numero, n.pais].filter(Boolean).join(' '),
    );
const textos = new Map([...todo, ...doc].map((n) => [n, txt(n)]));
const leer = (k, f) => {
  try {
    return JSON.parse(localStorage.getItem('oceano.8.' + k)) ?? f;
  } catch {
    return f;
  }
};
const guardar = (k, v) => {
  try {
    localStorage.setItem('oceano.8.' + k, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
};
const idiomas = ['es', 'en', 'pt'];
let lang = idiomas.indexOf(leer('idioma', 'es'));
if (lang < 0) lang = 0;
const t = (...v) => v[lang] || v[0],
  L = (s) => (Array.isArray(s) ? t(...s) : s);
const money = (n) =>
  new Intl.NumberFormat(['es-PE', 'en-US', 'pt-BR'][lang], { style: 'currency', currency: 'USD' }).format(n);
const names = () => [
  t('Explorar', 'Explore', 'Explorar'),
  t('Comprender', 'Understand', 'Compreender'),
  t('Conectar', 'Connect', 'Conectar'),
  t('Inventar', 'Invent', 'Inventar'),
  t('Validar', 'Validate', 'Validar'),
];
const routes = ['explorar', 'comprender', 'conectar', 'inventar', 'validar'];
const animalNames = () => [
  t('Ballena', 'Whale', 'Baleia'),
  t('Tortuga', 'Turtle', 'Tartaruga'),
  t('Cardumen', 'School of fish', 'Cardume'),
  t('Arrecife', 'Reef', 'Recife'),
  t('Fosa abisal', 'Trench', 'Fossa abissal'),
  t('Cangrejo', 'Crab', 'Caranguejo'),
  t('Pulpo', 'Octopus', 'Polvo'),
  t('Tiburón', 'Shark', 'Tubarão'),
  t('Perla', 'Pearl', 'Pérola'),
];
const animales = ['whale', 'turtle', 'fish', 'reef', 'trench', 'crab', 'octopus', 'shark', 'pearl'];
const roles = () => [
  t('Hitos que cambiaron el deporte', 'Milestones in sport', 'Marcos do esporte'),
  t('Recupera métodos históricos', 'Revisit historical methods', 'Recupere métodos históricos'),
  t('Compara periodos recientes', 'Compare recent periods', 'Compare períodos recentes'),
  t('Cruza áreas y tecnologías', 'Cross fields and technologies', 'Cruze áreas e tecnologias'),
  t('Localiza preguntas abiertas', 'Find open questions', 'Encontre perguntas abertas'),
  t('Adapta con menos recursos', 'Design with fewer resources', 'Adapte com menos recursos'),
  t('Diseña tres alternativas', 'Design three alternatives', 'Crie três alternativas'),
  t('Pon a prueba tu idea', 'Challenge your idea', 'Teste sua ideia'),
  t('Guarda y recupera proyectos', 'Save and reopen projects', 'Salve e recupere projetos'),
];
const areaN = (a) => a?.name || t('Convergencia', 'Convergence', 'Convergência');
const traducir = () =>
  t(
    'Las fuentes y sus títulos se conservan en su idioma.',
    'Records and the new instrument and invention guides retain their source language.',
    'Os registros e os novos guias de instrumentos e invenções mantêm o idioma original.',
  );
const botones = (arr, sel, key) =>
  arr.map((x, i) => `<button data-${key}="${i}" aria-pressed="${i === sel}">${esc(x)}</button>`).join('');
const opcion = (v, k, s) =>
  `<option value="${esc(v)}" ${String(v) === String(s) ? 'selected' : ''}>${esc(k)}</option>`;
const go = (k, s, c = 'ghost') =>
  `<button class="${c}" data-step="${k}">${s} <span aria-hidden="true">→</span></button>`;
const anim = (i, cl = '') =>
  `<svg viewBox="0 0 180 105" class="art8 ${cl}" aria-hidden="true"><use href="#l-${animales[i]}"/></svg>`;
const unique = (a) => [...new Set(a)];
const clean = (x, len = 300) => (typeof x === 'string' ? x.trim().slice(0, len) : '');
function enlace(n) {
  return n.link
    ? `<a href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">${t('Consultar fuente', 'Open source', 'Abrir fonte')} →</a>`
    : '';
}
function ref(n) {
  return `<li><b>${esc(n.name)}</b> <span class="meta">${n.year} · ${n.ev}</span><div>${esc(n.ref || n.desc || n.avance || '')} ${enlace(n)}</div></li>`;
}
function fila(n) {
  return `<button class="lfila" data-node="${esc(n.id)}"><span class="year">${fmt(n.year, n.approx)}</span><span>${esc(n.name)}<small>${esc(areaN(area[n.area]))} · ${n.ev} ${n.pais ? ' / ' + esc(n.pais) : ''}</small></span><span>→</span></button>`;
}
function lista(ns, n = 6) {
  return ns.length
    ? ns.slice(0, n).map(fila).join('') +
        (ns.length > n
          ? `<details><summary>+ ${ns.length - n} ${t('registros', 'records', 'registros')}</summary>${ns.slice(n).map(fila).join('')}</details>`
          : '')
    : `<p class="nota8">${t('Sin coincidencias en esta selección.', 'No matches in this selection.', 'Nenhum resultado nesta seleção.')}</p>`;
}
function descarga(nombre, contenido, tipo = 'text/plain') {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo + ';charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nombre;
  root.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 20000);
}
let avisoT;
function avisar(s) {
  estado.textContent = s;
  estado.hidden = false;
  clearTimeout(avisoT);
  avisoT = setTimeout(() => (estado.hidden = true), 5500);
}
// Cada ficha metodológica agrupa un principio y límites de interpretación.
// Las agrupaciones por familia no se atribuyen a cada dispositivo o artículo.
const areasGuia = {
  eq: ['material', 'material', 'material'],
  im: ['óptica', 'optics', 'óptica'],
  ci: ['fuerza', 'force', 'força'],
  fi: ['fisiología', 'physiology', 'fisiologia'],
  wb: ['inercia', 'inertia', 'inércia'],
  tr: ['posición', 'position', 'posição'],
  da: ['análisis', 'analysis', 'análise'],
  se: ['señal', 'signal', 'sinal'],
  el: ['circuitos', 'circuits', 'circuitos'],
  ia: ['modelo', 'model', 'modelo'],
};
const notas = {
  eq: [
    'Compara la respuesta del material bajo una carga y una geometría controladas. Los cambios de rigidez, masa y ajuste pueden alterar el gesto.',
    'Compare under controlled load and geometry. Stiffness, mass and fit can change the movement.',
    'Compare com carga e geometria controladas. Rigidez, massa e ajuste podem alterar o gesto.',
  ],
  im: [
    'La imagen proyecta el espacio sobre el sensor. Escala, perspectiva y frecuencia de imagen condicionan la medida. Una sola vista pierde profundidad.',
    'Projection depends on scale, perspective and frame rate. A single view loses depth.',
    'A projeção depende de escala, perspectiva e taxa de quadros. Uma vista perde profundidade.',
  ],
  ci: [
    'Relaciona fuerza y tiempo. El impulso es el área bajo la curva de fuerza neta. Confirma el cero, la dirección, la calibración y el evento de inicio.',
    'Net force integrated over time yields impulse. Check zero, direction, calibration and onset.',
    'A integral da força resultante no tempo é o impulso. Confira zero, sentido, calibração e início.',
  ],
  fi: [
    'Una señal fisiológica depende del momento y del contexto. Estandariza el esfuerzo, el ambiente y la colocación del sensor.',
    'Standardize effort, environment, timing and sensor placement before interpreting a physiological signal.',
    'Padronize esforço, ambiente, tempo e posição do sensor antes de interpretar um sinal fisiológico.',
  ],
  wb: [
    'El sensor se mueve con el segmento al que está unido. Comprueba la fijación y el sistema de coordenadas. La integración puede acumular deriva.',
    'Check attachment and coordinate frame. Numerical integration can accumulate drift.',
    'Confira a fixação e o sistema de coordenadas. A integração pode acumular deriva.',
  ],
  tr: [
    'Relaciona posición y tiempo. Delimita el recorrido, sincroniza relojes y contrasta la detección de eventos con una referencia independiente.',
    'Define the course, synchronize clocks and compare event detection against an independent reference.',
    'Delimite o percurso, sincronize relógios e compare eventos com uma referência independente.',
  ],
  da: [
    'Define de antemano las variables y el resultado. La selección de casos y los datos faltantes pueden sesgar cualquier comparación.',
    'Prespecify variables and outcomes. Selection and missing data can bias comparisons.',
    'Defina as variáveis e os desfechos antes da análise. Seleção e dados ausentes podem gerar viés.',
  ],
  se: [
    'El muestreo y el filtrado cambian la señal observada. Registra frecuencia, ventana y transformación para que el análisis pueda repetirse.',
    'Sampling and filtering change the signal. Document frequency, window and transformation.',
    'Amostragem e filtragem alteram o sinal. Documente frequência, janela e transformação.',
  ],
  el: [
    'Sigue la conversión de una magnitud física en una señal digital. Verifica resolución, alimentación, saturación y pérdidas de transmisión.',
    'Trace physical input to digital output. Check resolution, power, saturation and data loss.',
    'Siga a conversão da entrada física em sinal digital. Verifique resolução, energia, saturação e perdas.',
  ],
  ia: [
    'Separa entrenamiento y prueba por persona. Contrasta el modelo con una regla sencilla y evalúa su comportamiento en una población externa.',
    'Separate participants between training and testing. Compare with a simple baseline and test externally.',
    'Separe pessoas no treino e teste. Compare com uma regra simples e avalie em uma população externa.',
  ],
};
const fichasTipo = [
  [
    'kistler amti bertec forcedecks hawkin lowcostfp',
    'Fuerza de reacción · N',
    'Un transductor convierte una carga en señal eléctrica. Tras la calibración se obtiene una curva de fuerza.',
    'Tarar, aplicar cargas conocidas y revisar la linealidad y la deriva. Un tiempo de vuelo por vídeo no mide fuerza.',
    'lowcostfp',
    'Registrar apoyos o fases de un salto en condiciones repetibles.',
  ],
  [
    'optojump harrismat sargent bosco villarreal myjump linthorne pm20647944',
    'Altura de salto · m',
    'Si la altura del centro de masas coincide en el despegue y el aterrizaje, h = g·t²/8 a partir del tiempo de vuelo.',
    'La flexión al aterrizar, el umbral de contacto y los fotogramas elegidos cambian el resultado.',
    'slowmophone',
    'Cuantificar cambios de rendimiento sin inferir fuerza a partir de la altura sola.',
  ],
  [
    'nordbord',
    'Fuerza excéntrica · N',
    'Las celdas de carga registran la fuerza transmitida en el apoyo durante la flexión nórdica.',
    'Ángulo, fijación y brazo de palanca deben mantenerse. Una medición aislada no predice lesiones.',
    'slowmophone',
    'Comparar la ejecución entre sesiones. El vídeo describe el movimiento y no sustituye las celdas de carga.',
  ],
  [
    'fscan velostat emed pedobaro loadsol opengo smartinsole',
    'Presión plantar · kPa',
    'La presión media corresponde a la fuerza normal dividida por el área. Una matriz describe cómo se reparte el apoyo.',
    'Calibrar cada elemento. La histéresis, la temperatura y la deriva alteran la respuesta.',
    'velostat',
    'Estudiar el reparto de cargas en el calzado.',
  ],
  [
    'xsens opal awinda bluetrident movesense pm34320904 pm34021091',
    'Orientación · grados',
    'Una IMU combina mediciones inerciales y puede alimentar un algoritmo de estimación de orientación.',
    'La deriva y la alineación con el segmento requieren una verificación independiente.',
    'iphone',
    'Comparar ciclos técnicos en un mismo plano o con captura 3D.',
  ],
  [
    'slowmophone vicon theia openpose blazepose opencap kinect kinovea',
    'Ángulo proyectado · grados',
    'La identificación de puntos permite estimar el ángulo entre dos segmentos. Varias vistas calibradas aportan profundidad.',
    'La oclusión y la perspectiva limitan el análisis. Verificar la concordancia con marcadores o anotación independiente.',
    'kinovea',
    'Revisar patrones de movimiento con consentimiento para el vídeo.',
  ],
  [
    'polarh10 polar holter polarppg einthoven ecgwatch',
    'Frecuencia cardiaca · lat/min',
    'El intervalo entre eventos consecutivos se convierte en frecuencia. El ECG registra actividad eléctrica y la fotopletismografía variaciones ópticas.',
    'Revisar artefactos por movimiento y latidos mal identificados. Validar por intensidad.',
    'borg',
    'Monitorizar la respuesta al esfuerzo. La percepción es una medida complementaria distinta.',
  ],
  [
    'foster banister trimp tss gabbett',
    'Carga de sesión · unidades arbitrarias',
    'En el método sRPE se multiplica la duración de la sesión por la percepción global del esfuerzo.',
    'Usar la misma escala y momento de recogida. Los índices de carga no son pronósticos individuales.',
    'borgcr10',
    'Comparar demandas en ciclos de entrenamiento.',
  ],
  [
    'gps navstar lps catapult forerunner',
    'Distancia recorrida · m',
    'La trayectoria se reconstruye a partir de posiciones sucesivas. Los receptores satelitales y los sistemas locales usan referencias distintas.',
    'Las curvas, la frecuencia de adquisición y la pérdida de señal cambian la distancia estimada.',
    'slowmophone',
    'Contrastar recorridos cortos con un trayecto medido.',
  ],
  [
    'seniam hdemg wirelessemg deluca97',
    'Actividad eléctrica · µV',
    'Dos electrodos registran diferencias de potencial en la superficie de la piel.',
    'Atender a la colocación, el ruido y la interferencia de músculos vecinos. La amplitud no equivale directamente a fuerza.',
    'seniam',
    'Examinar el momento de activación muscular bajo un protocolo definido.',
  ],
  [
    'xg tacticai pitchcontrol',
    'Probabilidad o decisión táctica',
    'Se representan las acciones y su contexto espacial. El modelo estima un resultado condicionado por las observaciones.',
    'Separar equipos o temporadas y evaluar la calibración fuera de la muestra de entrenamiento.',
    'reep',
    'Contrastar una predicción con el registro manual de eventos.',
  ],
];
const especiales = new Map();
for (const f of fichasTipo) for (const id of f[0].split(' ')) especiales.set(id, f);
const guias = {
  salto: [
    ['Salto vertical', 'Vertical jump', 'Salto vertical'],
    /salt|jump|vuelo|cmj|pliometr|voo|pliometria/,
    ['tiempo de vuelo (ms)', 'flight time (ms)', 'tempo de voo (ms)'],
    ['plataforma de fuerza sincronizada', 'synchronized force plate', 'plataforma de força sincronizada'],
    [
      ['slowmophone', 'kinovea'],
      ['optojump', 'python'],
      ['kistler', 'blazepose'],
    ],
    [
      'fotogramas de despegue y aterrizaje',
      'take-off and landing frames',
      'quadros de decolagem e aterrissagem',
    ],
    'markovic2007',
    'slowmophone',
  ],
  nordico: [
    ['Isquiotibiales', 'Hamstrings', 'Isquiotibiais'],
    /isquio|hamstring|nordic|posterior de coxa/,
    [
      'ángulo de tronco en la pérdida de control (°)',
      'trunk angle at loss of control (°)',
      'ângulo do tronco na perda de controle (°)',
    ],
    [
      'captura óptica 3D con un evento definido a priori',
      '3D optical capture with a predefined event',
      'captura óptica 3D com evento pré-definido',
    ],
    [
      ['slowmophone', 'kinovea'],
      ['iphone', 'blazepose'],
      ['xsens', 'vicon'],
    ],
    [
      'secuencia lateral de hombro, cadera y rodilla',
      'lateral shoulder, hip and knee sequence',
      'sequência lateral de ombro, quadril e joelho',
    ],
    'vandyk2019',
    'nordbord',
  ],
  plantar: [
    ['Presión plantar', 'Plantar pressure', 'Pressão plantar'],
    /plantar|insole|plantilla|velostat|baropod|palmilha/,
    ['presión media por región (kPa)', 'regional mean pressure (kPa)', 'pressão média regional (kPa)'],
    [
      'sistema de presión calibrado sobre la misma superficie',
      'calibrated pressure system on the same surface',
      'sistema de pressão calibrado na mesma superfície',
    ],
    [
      ['velostat', 'arduino'],
      ['fscan', 'python'],
      ['emed', 'opengo'],
    ],
    [
      'serie de celdas calibradas por zona',
      'regional calibrated pressure cells',
      'células calibradas por região',
    ],
    null,
    'velostat',
  ],
  natacion: [
    ['Natación', 'Swimming', 'Natação'],
    /nataci|natacao|swim|piscina|brazada|crol|bracada/,
    ['duración del ciclo de brazada (s)', 'stroke cycle duration (s)', 'duração do ciclo de braçada (s)'],
    [
      'vídeo sincronizado anotado por dos observadores',
      'synchronized video labelled by two raters',
      'vídeo sincronizado anotado por dois avaliadores',
    ],
    [
      ['slowmophone', 'kinovea'],
      ['pm34021091', 'python'],
      ['pm34320904', 'doc7_1'],
    ],
    [
      'eventos sucesivos de entrada de la misma mano',
      'consecutive entries of the same hand',
      'entradas sucessivas da mesma mão',
    ],
    null,
    'pm34320904',
  ],
  carrera: [
    ['Carrera y velocidad', 'Running and speed', 'Corrida e velocidade'],
    /sprint|carrera|esprint|runni|velocid|corrida|cronomet|tracking|gps/,
    ['tiempo en un tramo fijo (s)', 'fixed split time (s)', 'tempo em trecho fixo (s)'],
    [
      'cronometraje fotoeléctrico sincronizado',
      'synchronized photoelectric timing',
      'cronometragem fotoelétrica sincronizada',
    ],
    [
      ['slowmophone', 'kinovea'],
      ['photofinish', 'python'],
      ['lps', 'radargun'],
    ],
    [
      'marcas de entrada y salida del tramo',
      'split start and finish events',
      'marcas de entrada e saída do trecho',
    ],
    'haugen2019',
    'gps',
  ],
  carga: [
    ['Carga interna', 'Internal load', 'Carga interna'],
    /fatiga|fatigue|fadiga|carga|esfuerz|esforco|pulso|cardia|heart rate/,
    [
      'frecuencia cardiaca media por etapa (lat/min)',
      'mean heart rate per stage (bpm)',
      'frequência cardíaca média por etapa (bpm)',
    ],
    ['ECG sincronizado y revisado', 'reviewed synchronized ECG', 'ECG sincronizado e revisado'],
    [
      ['polarh10', 'python'],
      ['polarppg', 'polarh10'],
      ['ecgpatch', 'kubios'],
    ],
    [
      'intervalos entre latidos con marcas de etapa',
      'beat intervals with stage markers',
      'intervalos entre batimentos e marcas de etapa',
    ],
    'bourdon2017',
    'polarh10',
  ],
  tecnica: [
    ['Análisis del gesto', 'Movement analysis', 'Análise de movimento'],
    /gait|marcha|limb|angulo|tecnica|rodilla|joelho|knee|postur|movim|movement|video|\bimu\b/,
    ['ángulo articular en un evento (°)', 'joint angle at an event (°)', 'ângulo articular em um evento (°)'],
    ['captura óptica calibrada', 'calibrated optical motion capture', 'captura óptica calibrada'],
    [
      ['slowmophone', 'kinovea'],
      ['iphone', 'blazepose'],
      ['xsens', 'vicon'],
    ],
    ['coordenadas de tres puntos y tiempo', 'three landmarks and time', 'coordenadas de três pontos e tempo'],
    null,
    'vicon',
  ],
  abierta: [
    ['Pregunta abierta', 'Open question', 'Pergunta aberta'],
    /$^/,
    ['variable por definir', 'outcome to define', 'variável a definir'],
    [
      'referencia independiente por definir',
      'independent reference to define',
      'referência independente a definir',
    ],
    [
      ['jupyter', 'python'],
      ['arduino', 'ble'],
      ['rlang', 'blandaltman'],
    ],
    ['observaciones pareadas', 'paired observations', 'observações pareadas'],
    null,
    'python',
  ],
};
const escenarios = [
  [
    'Medir el salto vertical con un teléfono en un equipo escolar.',
    'Measure vertical jump with a phone in a school team.',
    'Medir o salto vertical com celular em uma equipe escolar.',
  ],
  [
    'Estudiar el riesgo de lesión de isquiotibiales en futbolistas juveniles con un teléfono.',
    'Study hamstring injury risk in youth football players using a phone.',
    'Estudar o risco de lesão de isquiotibiais em jovens do futebol com celular.',
  ],
  [
    'Medir la presión plantar durante la carrera con Velostat.',
    'Measure plantar pressure during running with Velostat.',
    'Medir a pressão plantar na corrida com Velostat.',
  ],
  [
    'Medir la duración de cada brazada de crol en piscina.',
    'Measure each freestyle stroke cycle in a pool.',
    'Medir o ciclo de cada braçada de crawl na piscina.',
  ],
  [
    'Cronometrar un sprint de 20 m en pista.',
    'Time a 20 m sprint on a track.',
    'Cronometrar um sprint de 20 m na pista.',
  ],
  [
    'Registrar la frecuencia cardiaca por etapas durante el entrenamiento.',
    'Monitor heart rate by stage during training.',
    'Monitorar a frequência cardíaca por etapa no treino.',
  ],
  [
    'Estimar el ángulo de rodilla mediante vídeo de perfil.',
    'Estimate knee angle from a side video.',
    'Estimar o ângulo do joelho por vídeo lateral.',
  ],
];
const interpretar = (q) =>
  latin(q)
    .replace(/\b(saltoo|salot|sato|slato)\b/g, 'salto')
    .replace(/\b(natacionn|natacon|nadador\w*|nadar)\b/g, 'natacion')
    .replace(/\b(kinobea|kinoveia)\b/g, 'kinovea')
    .replace(/\bmy jump\b/g, 'myjump')
    .replace(/\b(evidenica|evidncia)\b/g, 'evidencia')
    .replace(/\b(celuar|celualr)\b/g, 'celular');
const findDomain = (q) => Object.keys(guias).find((k) => guias[k][1].test(interpretar(q))) || 'abierta';
const claves = (q) =>
  unique(
    latin(q)
      .split(/[^a-z0-9]+/)
      .filter(
        (k) =>
          k.length > 3 &&
          !/^(para|medir|como|sobre|cada|equipo|durante|entre|with|from|measure|using|sistema|tener|este|bajo|costo|esta|that|para|tiene|mais|compara|datos|valor|evaluar|entrenamiento|training|deporte|jugador|persona|hacer|crear|proyecto|poder)$/.test(
            k,
          ),
      ),
  ).slice(0, 26);
function recuperar(ns, q, num = 8) {
  const c = claves(q);
  return ns
    .map((n) => {
      let p = 0;
      const titulo = latin(n.name);
      for (const k of c)
        if (titulo.includes(k)) p += 4;
        else if (textos.get(n).includes(k)) p += 1;
      return { n, p };
    })
    .filter((r) => r.p > 0)
    .sort((a, b) => b.p - a.p || b.n.year - a.n.year)
    .slice(0, num)
    .map((r) => r.n);
}
const options = (a, v) => a.map(([k, b]) => opcion(k, b, v)).join('');
const perfil0 = () => ({
  m: L(escenarios[0]),
  tope: '100',
  campo: 'auto',
  var: '',
  patron: '',
  nota: '',
  ruta: 0,
  ancla: '',
  costes: {},
  examen: {},
  proyecto: false,
});
let paso = 0,
  modo = 4,
  j = 5,
  origen = '',
  proyecto = perfil0(),
  ficha = 'kistler',
  par = 'slowmophone',
  tipoFiltro = 'all',
  sector = 'ci',
  etapa = 1,
  pais = '',
  destino = 'wb',
  desde = 2016,
  modoVal = 0,
  focoDoc = null;
const actual = () => (proyecto.campo === 'auto' ? findDomain(proyecto.m) : proyecto.campo);
const guia = () => guias[actual()];
const mostrarFuente = () =>
  t(
    'A, B y C indican verificación de la fuente. La validez del instrumento requiere un estudio específico.',
    'A, B and C describe source verification. Device validity requires a specific study.',
    'A, B e C indicam verificação da fonte. A validade exige estudo específico.',
  );
