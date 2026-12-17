// Conversación local. La sesión mantiene contexto en memoria, nunca envía mensajes.
let hilo = [],
  tema = '',
  foco = [],
  maximo = '',
  pregunta = '',
  consulta = '',
  ultimas = [];
const ejemplosChat = () => [
  t(
    'Tengo 100 USD para medir el salto vertical con un teléfono. ¿Qué puedo usar?',
    'I have $100 to measure a vertical jump with a phone. What can I use?',
    'Tenho US$ 100 para medir o salto vertical com celular. O que posso usar?',
  ),
  t('Compara Kistler con OptoJump', 'Compare Kistler with OptoJump', 'Compare Kistler com OptoJump'),
  t(
    '¿Cómo estudio los isquiotibiales en futbolistas juveniles?',
    'How can I study hamstrings in young football players?',
    'Como estudar isquiotibiais em jovens do futebol?',
  ),
  t(
    '¿Qué patentes hay sobre natación?',
    'Which swimming patents are in the atlas?',
    'Quais patentes existem sobre natação?',
  ),
];
const sugerencias = () => [
  t('¿Qué evidencia hay?', 'What is the evidence?', 'Qual é a evidência?'),
  t('¿Y algo más barato?', 'A cheaper alternative?', 'E algo mais barato?'),
  t('Compara las dos primeras', 'Compare the first two', 'Compare as duas primeiras'),
  t('¿Qué podría fallar?', 'What could go wrong?', 'O que pode falhar?'),
  t('¿Cómo lo valido?', 'How do I validate it?', 'Como validar?'),
  t('Diseña una propuesta', 'Design a proposal', 'Crie uma proposta'),
];
function limiteEn(q) {
  const a = latin(q).match(
    /(?:us\$|usd|\$|presupuesto de|tope de|budget of|limite de)\s*(\d{1,8}(?:[.,]\d{1,2})?)|(\d{1,8}(?:[.,]\d{1,2})?)\s*(?:dolar|usd|us\$|\$)/,
  );
  return a ? a[1] || a[2] : '';
}
const alias = {
  kistler: 'kistler',
  optojump: 'optojump',
  villarreal: 'villarreal',
  nordbord: 'nordbord',
  velostat: 'velostat',
  arduino: 'arduino',
  vicon: 'vicon',
  kinovea: 'kinovea',
  myjump: 'myjump',
  opencap: 'opencap',
  blazepose: 'blazepose',
  openpose: 'openpose',
  xsens: 'xsens',
  fscan: 'fscan',
  'f-scan': 'fscan',
  garmin: 'forerunner',
  'polar h10': 'polarh10',
  iphone: 'iphone',
  amti: 'amti',
  biodex: 'biodex',
  foster: 'foster',
  tacticai: 'tacticai',
  bosco: 'bosco',
  wii: 'wii',
  seniam: 'seniam',
  gps: 'gps',
  emg: 'seniam',
  'plataforma de fuerza': 'kistler',
  'force plate': 'kistler',
  'plataforma de forca': 'kistler',
  patella: '',
};
const termChat =
  /^(favor|ayudame|ejemplo|sirve|conoces|acerca|podrias|tengo|dame|quiero|saber|necesito|quisiera|sobre|existe|existen|tienes|cuales|define|ayuda|puedes|algo|podria|como|funciona|medir|usar|that|what|quiero|would|podria|explica|explicame|dime|busca|muestra|muestrame|cuanto|referencia|evidencia|estudios|articulos|patentes?|cual|recomiendame|recomiendas|comparar?|administrar|which|have|compare|atlas|first|sources?|segunda|primer[oa]|datos|fichas?|oc[eé]ano|podemos|puedo|puede|dolares|propuesta|herramientas?|tecnologias?|para|precision|costo|barato|barata|opciones|hacer|encuentra|mas|esta|este|estas|estos|esas|esto|otra|otras|sobre|ello|algo|solo|ambas|ambos|valid[oa]|valida[rc]|mejor)$/;
function propuestasChat() {
  const m = pregunta || consulta || foco.map(nombre).join(' + ');
  const r = tema || findDomain(m);
  const d = perfil0();
  d.m = m;
  d.campo = r;
  d.tope = maximo || '';
  d.ancla = foco[0]?.id || '';
  d.segunda = foco[1]?.id || '';
  d.proyecto = true;
  return d;
}
function responder(q) {
  const s = interpretar(q).trim(),
    entrada = findDomain(s),
    num = limiteEn(q);
  const ordinal = s.match(
    /(?:^|\s)(?:la |el |the |a |o |opcion |ficha )?(primer[oa]?|segund[oa]|tercer[oa]?|cuart[oa]|first|second|third|[1-4])(?:\W|$)/,
  );
  const compara = /compar|diferenc|differ|versus| vs\.? |contrasta/.test(s),
    barato =
      /barat|menor cost|economi|bajo cost|cheap|low.cost|menos dinero|menos recursos|mais acessivel|sin comprar/.test(
        s,
      );
  const patente = /patent/.test(s),
    evi =
      /evidenc|document|fuente|articul|paper|referencia|source|estudios|research|evidence|literatura/.test(s);
  const dis =
    /disena|diseno |creame|generame|genera |innovacion|propon|inventa|propuesta|crear |crea |design |crie |proposta|prototip/.test(
      s,
    );
  const valida = /valid|fiabil|reliab|confiabil|protocol|concordan|bland/.test(s);
  const reto = /fallar|objeci|limitaci|riesgo|lesion|injur|lesao|wrong|falh|risk|sesgo|tiburon|bias/.test(s);
  const citas = Object.entries(alias)
    .filter(([k, v]) => index[v] && s.includes(k))
    .sort((a, b) => s.indexOf(a[0]) - s.indexOf(b[0]))
    .map((x) => index[x[1]]);
  const keys = claves(s).filter((z) => !termChat.test(z) && !/^\d+$/.test(z));
  const top = recuperar(todo, keys.join(' '), 9).filter((n) =>
    keys.some(
      (k) =>
        latin(n.name + ' ' + n.id + ' ' + (n.patente?.numero || '')).includes(k) ||
        (k.length > 5 && textos.get(n).includes(k)),
    ),
  );
  const nuevo = entrada !== 'abierta' && entrada !== tema;
  const previo = foco;
  if (nuevo) {
    tema = entrada;
    pregunta = q;
    foco = [];
    maximo = '';
  }
  if (num) maximo = num;
  const g = guias[tema || 'abierta'];
  const related = tema
    ? unique([index[g[7]], ...g[4].flatMap((x) => x.map((z) => index[z]))]).filter(Boolean)
    : [];
  let body = [],
    fuentes = [],
    siguiente = '',
    plan = null;
  const respuesta = () => {
    const lista = unique(fuentes.filter(Boolean)).slice(0, 5);
    if (lista.length) ultimas = lista;
    return { q, body, fuentes: lista, siguiente, plan, limite: maximo, tema: tema ? L(guias[tema][0]) : '' };
  };
  if (/^(hola|hi|hello|buenas|ola|ayuda|help)[.!? ]*$/.test(s)) {
    body.push(
      t(
        'Puedo buscar fichas, comparar dos instrumentos, revisar fuentes o diseñar un protocolo. Dime qué quieres medir y qué recursos tienes.',
        'I can find records, compare tools or draft a study. What do you need to measure?',
        'Posso buscar fichas, comparar instrumentos ou planejar um estudo. O que quer medir?',
      ),
    );
    return respuesta();
  }
  if (
    /que (puedes|sabes) hacer|que (es|hace) (el |este )?(oceano|atlas)|como (te )?uso|cuantas (tecnologias|conexiones|fichas)/.test(
      s,
    )
  ) {
    body.push(
      t(
        'El atlas relaciona 1 570 tecnologías, 22 convergencias y 150 documentos a través de 2 069 conexiones. Puedo buscar una ficha, comparar dos métodos o convertir una pregunta en un proyecto. ¿Qué quieres medir?',
        'I can search 1,570 technologies and compare methods. What would you like to measure?',
        'Posso buscar 1 570 tecnologias e comparar métodos. O que quer medir?',
      ),
    );
    return respuesta();
  }
  if (/^(gracias|muchas gracias|thank you|thanks|obrigad[ao])[\s.!]*$/.test(s)) {
    body.push(
      t(
        'De nada. Puedes guardar el proyecto o descargar la conversación.',
        'You can save the project or export this chat.',
        'Você pode salvar o projeto ou exportar a conversa.',
      ),
    );
    return respuesta();
  }
  if (
    !citas.length &&
    !nuevo &&
    tema &&
    /por que|justific|why|porque|paso a paso|como lo hago|como se hace/.test(s)
  ) {
    body.push(
      receta8(tema, 0),
      t(
        'La comparación requiere una referencia externa',
        'Use an independent reference',
        'Use uma referência independente',
      ) +
        ' · ' +
        L(g[3]) +
        '.',
    );
    fuentes = metodologicas(tema);
    plan = propuestasChat();
    siguiente = 'idea';
    return respuesta();
  }
  const habitante = Object.entries({
    delfin: 'Guía dos recorridos de nueve o veinte paradas por la historia de las tecnologías deportivas.',
    calamar:
      'Sigue la historia de la captura de movimiento desde el dibujo anatómico hasta el análisis sin marcadores.',
    'pulpo automata': 'Propone combinaciones entre áreas y las registra como hipótesis.',
    'pulpo recolector': 'Ordena la cartera de ideas según su madurez, la evidencia y el riesgo.',
    'pulpo dorado': 'Representa una convergencia entre tecnologías. El atlas contiene 22 ejemplos.',
    'pulpo de la frontera': 'Señala avances registrados entre 2024 y 2026.',
    pulpo:
      'El pulpo con consigna recibe tu problema y enlaza tecnologías con documentos. Los pulpos dorados representan convergencias, el autómata propone ideas y el recolector organiza la cartera.',
  }).find(([k]) => s.includes(k));
  if (habitante && !dis && !citas.length) {
    const id = {
      delfin: 'delfin',
      calamar: 'calamar',
      pulpo: 'consigna',
      'pulpo de la frontera': 'frontera',
      'pulpo automata': 'automata',
      'pulpo recolector': 'recolector',
      'pulpo dorado': 'dorado',
    }[habitante[0]];
    body.push(habitante[1]);
    return { ...respuesta(), tema: 'Fauna', limite: '', animal: GLOK ? id : '' };
  }
  if (
    !citas.length &&
    entrada === 'abierta' &&
    !evi &&
    !patente &&
    !dis &&
    !valida &&
    !reto &&
    !num &&
    /futbol|soccer|futebol|football/.test(s)
  ) {
    tema = '';
    maximo = '';
    pregunta = q;
    foco = fuentes = [index.pm34876406, index.pm22004326, index.pm32822710].filter(Boolean);
    body.push(
      t(
        '¿Quieres investigar los isquiotibiales, cronometrar un sprint o medir el salto? Para orientar la búsqueda, aquí tienes una lectura por cada opción. Indica la variable, la población y tu presupuesto.',
        'Hamstrings, sprint timing or vertical jump? These readings introduce each topic. Enter your outcome, population and budget.',
        'Isquiotibiais, sprint ou salto vertical? Veja uma leitura por tema e informe população e orçamento.',
      ),
    );
    return respuesta();
  }
  const identificador = s.match(/\b(?:ep|us|wo)\s?\d{6,12}/i)?.[0].replace(/\s/g, '');
  const citaDoc = doc.find(
    (x) =>
      s.includes(x.id.toLowerCase()) ||
      (x.link && x.link.includes('doi.org/') && s.includes(latin(x.link.split('doi.org/').pop()))),
  );
  const doi = s.match(/\b10\.\d{4,9}\/[a-z0-9./_()\-:]+/)?.[0].replace(/[.]+$/, '');
  const citaPaper = doi && todo.find((x) => latin(x.link).endsWith('/' + doi) || latin(x.ref).includes(doi));
  const citaPat =
    citaPaper ||
    (identificador &&
      todo.find(
        (x) =>
          x.id === identificador || latin(x.patente?.numero).replace(/\s/g, '').startsWith(identificador),
      ));
  if (citaDoc || citaPat) {
    const x = citaDoc || citaPat;
    fuentes = [x];
    tema = '';
    maximo = '';
    pregunta = q;
    foco = x.techs ? x.techs.map((k) => index[k]).filter(Boolean) : [x];
    body.push(x.name + ' · ' + (x.avance || x.desc), x.ref || mostrarFuente());
    return respuesta();
  }
  if (!citas.length && !nuevo && ordinal && ultimas.length && !compara && !num) {
    const i = /seg|second|2/.test(ordinal[1])
      ? 1
      : /terc|third|3/.test(ordinal[1])
        ? 2
        : /4|cuart/.test(ordinal[1])
          ? 3
          : 0;
    const x = ultimas[i];
    if (!x) {
      body.push(
        t(
          'Esa posición no figura en la lista.',
          'That position is not in the list.',
          'Posição ausente na lista.',
        ),
      );
      return respuesta();
    }
    if (x.techs || x.patente) {
      fuentes = [x];
      body.push(x.name + ' · ' + (x.avance || x.desc || ''), x.ref || mostrarFuente());
      return respuesta();
    }
  }
  if (
    !citas.length &&
    entrada === 'abierta' &&
    top.length &&
    !ordinal &&
    !compara &&
    keys.length &&
    /(?:sobre |acerca de |busca |de |del |para )/.test(s) &&
    !num &&
    !/valid|riesgo|barat|fallar/.test(s)
  ) {
    foco = top.slice(0, 5);
    pregunta = q;
    tema = '';
    maximo = '';
  }
  if (
    !citas.length &&
    entrada === 'abierta' &&
    !top.length &&
    !ordinal &&
    keys.length &&
    (patente || evi) &&
    /sobre |acerca de |de /.test(s) &&
    !/(estas?|estos?|ellas?|ellos?|esos?|metodo|opcion|primera|segunda|ellas|comparacion)/.test(s)
  ) {
    body.push(
      t(
        'No encontré referencias suficientes para ese tema. Puedes indicar un instrumento del atlas.',
        'No references for this topic. Try the device name.',
        'Sem referências para esse tema. Tente o nome do instrumento.',
      ),
    );
    return respuesta();
  }
  if (identificador || /\b10\.\d{4,9}\//.test(s) || (!citas.length && !tema && !top.length && !foco.length)) {
    body.push(
      t(
        'No encontré una ficha que respalde esa consulta. Prueba con el nombre de un instrumento, una variable, un DOI o una patente del atlas.',
        'I could not substantiate this. Try a device, outcome, DOI or patent.',
        'Sem respaldo no atlas. Tente instrumento, variável, DOI ou patente.',
      ),
    );
    return respuesta();
  }
  if (citas.length) {
    foco = unique([...citas, ...(compara ? previo : [])]).slice(0, 5);
    if (entrada === 'abierta' && !num && !compara && !citas.some((n) => previo.includes(n))) {
      maximo = '';
      tema = '';
    }
    if (!nuevo && entrada === 'abierta' && !tema) {
      tema =
        Object.keys(guias).find(
          (a) => guias[a][7] === foco[0].id || guias[a][4].flat().includes(foco[0].id),
        ) || '';
    }
    pregunta = q;
  } else if (nuevo || (!foco.length && tema)) {
    foco = unique([...related, ...top]).slice(0, 5);
    pregunta = q;
  } else if (!compara && ordinal && previo.length && !num) {
    const i = /seg|second|2/.test(ordinal[1])
      ? 1
      : /terc|third|3/.test(ordinal[1])
        ? 2
        : /4|cuart/.test(ordinal[1])
          ? 3
          : 0;
    if (previo[i]) foco = [previo[i]];
    else {
      body.push(
        t(
          'Esa posición no figura en la lista.',
          'That position is not in the list.',
          'Posição ausente na lista.',
        ),
      );
      return respuesta();
    }
  } else if (
    !compara &&
    !barato &&
    !dis &&
    !valida &&
    !reto &&
    !evi &&
    !patente &&
    !num &&
    entrada === 'abierta'
  ) {
    if (top.length) {
      foco = top.slice(0, 5);
      tema = '';
      maximo = '';
      pregunta = q;
    } else if (!/funciona|cuenta|explica|amplia|tell me|describe|otra|more|mais|detall/.test(s)) {
      body.push(
        t(
          'No encuentro respaldo para esa pregunta en el atlas. Puedo continuar con las fichas anteriores.',
          'No atlas match. I can continue with the previous records.',
          'Sem correspondência. Posso continuar com as fichas anteriores.',
        ),
      );
      return respuesta();
    }
  } else if (!foco.length) {
    foco = top.slice(0, 5);
    pregunta = q;
  }
  const base = guias[tema || 'abierta'];
  if (!foco.length && !patente && !evi) {
    body.push(
      t(
        'Sin referencias suficientes. Reformula la consulta.',
        'Not enough references. Rephrase your query.',
        'Referências insuficientes. Reformule a pergunta.',
      ),
    );
    return respuesta();
  }
  if (num && pregunta !== q) pregunta = (pregunta + ' / ' + q).slice(0, 800);
  const n = foco[0];
  if (patente) {
    const busqueda = keys.length
      ? keys.join(' ')
      : foco
          .slice(0, 2)
          .map((n) => n.name)
          .join(' ');
    fuentes = patentesDe(tema, busqueda);
    body.push(
      fuentes.length
        ? avisoPat()
        : t(
            'Sin coincidencias entre las patentes indexadas. Esto no demuestra novedad.',
            'No indexed matches. Novelty remains unverified.',
            'Nenhuma patente localizada. Isso não comprova novidade.',
          ),
    );
  } else if (compara) {
    if (foco.length < 2) foco = unique([...foco, ...related, ...top]).slice(0, 2);
    if (foco.length < 2)
      body.push(t('Indica un segundo instrumento.', 'Name a second device.', 'Indique outro instrumento.'));
    else {
      const [a, b] = foco;
      fuentes = [a, b];
      foco = fuentes;
      body.push(...fuentes.map((x) => x.name + ' · ' + x.desc));
      const chain = ruta(a.id, b.id);
      body.push(
        t(
          'Compara la variable, el error y el contexto antes de sustituir un método por otro.',
          'Compare outcomes, error and context before substituting one method for another.',
          'Compare variável, erro e contexto antes de trocar de método.',
        ) +
          ' ' +
          (chain
            ? chain.length + ' ' + t('enlaces en el atlas.', 'links in this atlas.', 'ligações no atlas.')
            : ''),
      );
      siguiente = 'pair';
    }
  } else if (evi && !dis && !valida) {
    fuentes = evidenciaDe(tema, foco);
    if (!tema && !fuentes.length) fuentes = recuperar(doc, keys.join(' '), 4);
    const estudiadas = metodologicas(tema);
    if (estudiadas.length)
      body.push(
        metodoTit() +
          ' · ' +
          estudiadas[0].name +
          '. ' +
          t(
            'Comprueba la variable, la población y el instrumento concretos antes de aplicar sus conclusiones.',
            'Check population, measurement and instrument.',
            'Confira a população, variável e o instrumento.',
          ),
      );
    body.push(
      fuentes.length
        ? t('Antecedente temático. ', 'Related research. ', 'Antecedente temático. ') + fuentes[0].avance
        : t(
            'No encuentro un documento relacionado en esta colección.',
            'No related document in this collection.',
            'Não encontrei documento relacionado nesta coleção.',
          ),
      mostrarFuente(),
    );
    fuentes = unique([...estudiadas.slice(0, 2), ...fuentes, ...estudiadas.slice(2)]);
  } else if (dis || valida || reto) {
    const old = proyecto;
    proyecto = propuestasChat();
    plan = proyecto;
    if (reto && !latin(plan.m).includes(s)) plan.m = (plan.m + ' / ' + q).slice(0, 800);
    const x = generar();
    proyecto = old;
    body.push(x.hip);
    if (reto) body.push(...x.alertas.slice(0, 2).map((a) => a[1]));
    if (valida) body.push(...x.protocolo.slice(2, 5));
    if (dis || !valida) body.push(x.ruta);
    body.push(infoDoc());
    fuentes = unique([...foco.slice(0, 2), ...x.metodos.slice(0, 2), ...x.evidencias]);
    siguiente = valida || reto ? 'critica' : 'idea';
  } else if (barato || num) {
    let alt =
      base === guias.abierta
        ? unique([...foco.map((n) => index[especiales.get(n.id)?.[4]]), ...foco.filter(acceso)]).filter(
            Boolean,
          )
        : base[4][0].map((k) => index[k]);
    const repetida = barato && alt.length && alt.every((n) => previo.includes(n)) && hilo.length;
    if (alt.length) foco = alt;
    fuentes = alt;
    if (repetida) {
      body.push(
        t(
          'Ya estás en la opción de recursos mínimos de esta guía. Para reducir el gasto, separa los equipos que puedes pedir prestados de los que tendrías que comprar. Reserva una sesión con el instrumento de referencia para comprobar el error.',
          'This is the basic option. List equipment available on loan and reserve one reference session to check error.',
          'Esta é a opção básica. Liste equipamentos emprestados e reserve uma sessão de referência para testar o erro.',
        ),
      );
      plan = propuestasChat();
      siguiente = 'idea';
      return respuesta();
    }
    body.push(
      alt.length
        ? t('Probaría primero', 'I would first test', 'Eu testaria primeiro') +
            ' ' +
            alt.map(nombre).join(' + ') +
            '. ' +
            (tema
              ? t('Variable propuesta', 'Suggested outcome', 'Variável sugerida') + ' · ' + L(base[2]) + '. '
              : '') +
            receta8(tema, 0)
        : t(
            'No localicé una alternativa de bajo coste.',
            'No low-cost match.',
            'Sem opção econômica identificada.',
          ),
    );
    body.push(
      (maximo ? money(numero(maximo)) + ' · ' : '') +
        t(
          'No puedo garantizar el coste sin cotizaciones. Anota qué equipo ya tienes, el acceso al patrón y el tiempo de personal.',
          'The cost is unverified. Enter local quotes for equipment, the reference and staff.',
          'Custo não comprovado. Inclua cotações de equipamentos, referência e pessoal.',
        ),
    );
    if (tema === 'salto')
      body.push(
        t(
          'El resultado está en milisegundos. Inferir una altura añade supuestos sobre la postura al despegar y aterrizar.',
          'Results are in milliseconds. Estimating height adds assumptions about take-off and landing.',
          'Resultado em milissegundos. A altura estimada depende de hipóteses sobre a postura.',
        ),
      );
    if (tema === 'nordico')
      body.push(
        t(
          'El vídeo mide un ángulo, no la fuerza excéntrica ni el riesgo individual.',
          'Video measures an angle, not eccentric force or individual risk.',
          'O vídeo mede um ângulo, não a força excêntrica nem o risco individual.',
        ),
      );
    plan = propuestasChat();
    siguiente = 'idea';
  } else {
    fuentes = foco;
    body.push(n.name + ' · ' + n.desc);
    if (especiales.has(n.id)) body.push(especiales.get(n.id)[3]);
    else if (n.area) body.push(L(notas[n.area]));
    siguiente = 'ficha';
  }
  return respuesta();
}
function sala() {
  return `<div class="l-chat"><aside class="l-portrait"><div class="lheroimg"></div><div><span class="meta">${t('Conversación local', 'Local conversation', 'Conversa local')}</span><h2 id="l-tit">${t('Pregúntale al océano', 'Ask the ocean', 'Pergunte ao oceano')}</h2><p>${t('Consulta las fichas, compara métodos y convierte una idea en proyecto.', 'Explore records, compare methods and turn an idea into a project.', 'Consulte fichas, compare métodos e transforme uma ideia em projeto.')}</p></div></aside>
 <section class="chatmain">
 <div class="l-row split"><span class="meta">1 570 · ${t('tecnologías', 'technologies', 'tecnologias')} &nbsp; / &nbsp; 150 · ${t('documentos', 'documents', 'documentos')}</span><button class="plain8" data-newchat>${t('Nueva conversación', 'New chat', 'Nova conversa')}</button></div>
 <p class="nota8">${t('Búsqueda guiada sin conexión. Usa palabras clave y reglas locales. Solo recuerda esta sesión.', 'Offline guided search with keyword rules. Session memory only.', 'Busca guiada offline com regras e palavras-chave. Memória apenas nesta sessão.')}</p>
 <div class="l-turns" tabindex="0" role="log" aria-label="${t('Conversación', 'Conversation', 'Conversa')}">${
   hilo.length
     ? hilo
         .map(
           ({ q, body, fuentes, siguiente, limite, tema, animal }, i) =>
             `<div class="l-ask">${esc(q)}</div><article class="l-reply"><span class="meta">${esc(tema || 'Océano')} ${limite ? ' · ' + esc(limite) + ' USD' : ''}</span>${body.map((b) => `<p>${esc(b)}</p>`).join('')}${fuentes.map((x, j) => `<div class="l-cite"><button ${x.techs ? `data-doc="${x.id}"` : `data-node="${x.id}"`}>${j + 1}. ${esc(x.name)}${x.patente ? ' · ' + esc(x.patente.numero || x.id.toUpperCase()) : ''} · ${x.year}</button> ${enlace(x)}</div>`).join('')}${animal ? `<button class="primary" data-vida="${animal}">Fauna 3D →</button>` : ''}${siguiente ? `<button class="primary" data-follow="${i}">${siguiente === 'pair' ? names()[2] : siguiente === 'critica' ? names()[4] : siguiente === 'idea' ? names()[3] : names()[1]} →</button>` : ''}</article>`,
         )
         .join('')
     : `<h3>${t('¿Qué quieres investigar?', 'What would you like to study?', 'O que quer investigar?')}</h3>${ejemplosChat()
         .map((s, i) => `<button class="l-example" data-prompt="${i}">${esc(s)} <span>→</span></button>`)
         .join('')}`
 }</div>
 ${
   hilo.length
     ? `<div class="l-row">${sugerencias()
         .map((s, i) => `<button class="chip8" data-sug="${i}">${esc(s)}</button>`)
         .join('')}</div>`
     : ''
 }
 <form id="l-send"><input required autocomplete="off" id="l-chattext" aria-label="${t('Pregunta', 'Question', 'Pergunta')}" maxlength="600" placeholder="${t('Escribe una pregunta…', 'Ask a question…', 'Escreva uma pergunta…')}"><button class="primary">${t('Enviar', 'Send', 'Enviar')} ↑</button></form>
 ${hilo.length ? `<button class="plain8" data-chatfile>${t('Descargar conversación', 'Download conversation', 'Baixar conversa')} ↓</button>` : ''}</section></div>`;
}
function enviar8(q) {
  q = clean(q, 600);
  if (!q) return;
  consulta = q;
  hilo.push(responder(q));
  render8();
  const log = $('.l-turns');
  log.scrollTop = Math.max(0, log.querySelector('.l-ask:last-of-type')?.offsetTop - 6 || 0);
  if (innerWidth > 760) $('#l-chattext').focus({ preventScroll: true });
  else root.scrollTop = 0;
}
