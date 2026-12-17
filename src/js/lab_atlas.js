function titulo(i, k, tit, p) {
  if (i === 6)
    return `<section class="lhero inv81"><div class="lheroimg"></div><div><span class="meta">${esc(k)}</span><h2 id="l-tit">${esc(tit)}</h2><p>${esc(p)}</p></div></section>`;
  return `<div class="ltitulo"><div><span class="meta">${esc(k)}</span><h2 id="l-tit">${esc(tit)}</h2><p>${esc(p)}</p></div>${anim(i)}</div>`;
}
function navAnimales(idx, ids) {
  return `<div class="l-tabs" id="l-zona">${ids.map((k) => `<button data-animal="${k}" aria-pressed="${k === idx}">${anim(k)}<span>${animalNames()[k]}<small>${roles()[k]}</small></span></button>`).join('')}</div>`;
}
const densidad = (ns) =>
  ns.length ? Math.round((100 * ns.filter((n) => docs.get(n.id)?.length).length) / ns.length) : '–';
const esLat = (n) =>
  /Perú|Brasil|Argentina|Bolivia|Chile|Colombia|Ecuador|México|Uruguay|Venezuela|Paraguay|Panamá|Costa Rica|Cuba/i.test(
    n.pais || '',
  );
const acceso = (n) =>
  /low.cost|bajo cost|economico|smartphone|celular|codigo abierto|velostat|open.source|arduino|free software/i.test(
    textos.get(n),
  );
const ordenada = (ns) => [...ns].sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
const areaOpts = (val) => D.areas.map((a) => opcion(a.id, a.name, val)).join('');
function hero() {
  return `<section class="lhero"><div class="lheroimg"></div><div><span class="meta">LCM / UPC &nbsp; · &nbsp; LIMA &nbsp; — &nbsp; 08.1</span><h2 id="l-tit">${t('Laboratorio de invenciones', 'Invention lab', 'Laboratório de invenções')}</h2><p>${t('¿Qué te gustaría medir en el deporte? Compara instrumentos, diseña alternativas y busca dónde podría fallar tu propuesta.', 'What would you measure in sport? Compare tools, design alternatives and look for ways your idea could fail.', 'O que você gostaria de medir no esporte? Compare instrumentos, crie alternativas e investigue as limitações da proposta.')}</p><div class="l-row">${go(3, t('Crear una propuesta', 'Build a proposal', 'Criar uma proposta'), 'primary')}<button data-study class="light8">${t('Evaluar el atlas', 'Evaluate this atlas', 'Avaliar o atlas')}</button></div></div></section>`;
}
function explora() {
  const ns = tecnologias.filter((n) => n.area === sector);
  const nTodo = tecnologias.filter((n) => n.pais).length;
  const header = hero() + atajos81() + navAnimales(modo, [4, 0, 1, 2, 3]);
  let cuerpo = '';
  if (modo === 4) {
    const tabs = [
      t('Volumen', 'Volume', 'Volume'),
      t('Con documento', 'Linked document', 'Com documento'),
      t('Posible bajo coste', 'Potential low cost', 'Possível baixo custo'),
      t('América Latina', 'Latin America', 'América Latina'),
    ];
    const borders = [-Infinity, 1950, 1980, 2000, 2010, 2020, Infinity],
      fechas = ['< 1950', '50–79', '80–99', '00–09', '10–19', '20–26'];
    const fil = [() => true, (n) => docs.get(n.id).length > 0, acceso, esLat][etapa];
    const filas = D.areas.map((a) =>
      fechas.map((x, c) =>
        tecnologias.filter((n) => n.area === a.id && n.year >= borders[c] && n.year < borders[c + 1]),
      ),
    );
    const valores = filas.map((f) => f.map((g) => g.filter(fil).length)),
      max = Math.max(1, ...valores.flat());
    const sub = filas[D.areas.findIndex((a) => a.id === sector)][j],
      listaF = sub.filter(fil);
    const leyenda = [
      t(
        'Registros por área y periodo. Las columnas tienen duraciones distintas.',
        'Records by area and period. Periods have different lengths.',
        'Registros por área e período. Os períodos têm durações diferentes.',
      ),
      t(
        'Fichas con al menos un documento temático vinculado. El vínculo no acredita validez ni fiabilidad.',
        'Entries linked to at least one research document. A link does not prove validity or reliability.',
        'Fichas com pelo menos um documento temático vinculado. O vínculo não comprova validade ou confiabilidade.',
      ),
      t(
        'Coincidencias de texto sobre bajo coste, teléfono, código abierto o componentes accesibles. Comprueba precios locales.',
        'Text matches for affordability, phones, open source or accessible components. Check local prices.',
        'Correspondências para baixo custo, celular, código aberto ou componentes acessíveis. Confira preços locais.',
      ),
      t(
        'País registrado en la ficha, que puede corresponder al titular de una patente. No identifica necesariamente el lugar del estudio.',
        'The recorded country may be that of the patent holder, not the study site.',
        'O país registrado pode ser o do titular da patente e não o local do estudo.',
      ) +
        ' ' +
        nTodo +
        ' / ' +
        tecnologias.length +
        ' ' +
        t('con país.', 'with country data.', 'com país.'),
    ][etapa];
    const pregunta = [
      t(
        '¿Qué instrumentos faltan en este periodo del archivo?',
        'Which tools might be missing from this period?',
        'Que instrumentos faltam neste período do arquivo?',
      ),
      t(
        '¿Qué estudios comparan estos métodos con una referencia independiente?',
        'Which studies compare these methods against an independent reference?',
        'Quais estudos comparam esses métodos com uma referência independente?',
      ),
      t(
        '¿Se puede conservar la medición con equipos ya disponibles?',
        'Could existing equipment preserve the measurement?',
        'É possível preservar a medição com equipamento disponível?',
      ),
      t(
        '¿Qué adaptaciones locales existen y en qué población se evaluaron?',
        'What local adaptations exist and where were they evaluated?',
        'Que adaptações locais existem e em que população foram avaliadas?',
      ),
    ][etapa];
    cuerpo = `<div class="l-row split"><h3>${t('Mapa de oportunidades', 'Opportunity map', 'Mapa de oportunidades')}</h3><div class="l-seg">${botones(tabs, etapa, 'metric')}</div></div>
  <p class="nota8">${leyenda} ${t('Una celda vacía indica una ausencia en este atlas. No demuestra una laguna científica.', 'An empty cell denotes a gap in this atlas only.', 'Uma célula vazia indica uma ausência apenas neste atlas.')}</p>
  <div class="l-grid"><div><div class="l-matrix"><div></div>${fechas.map((x) => `<b>${esc(x)}</b>`).join('')}${filas
    .map(
      (f, r) =>
        `<span>${esc(D.areas[r].name)}</span>` +
        f
          .map((g, c) => {
            const v = valores[r][c],
              deep = Math.sqrt(v / max);
            return `<button data-cell="${r},${c}" style="--heat:${deep.toFixed(3)};color:${deep > 0.615 ? 'white' : '#041427'}" aria-pressed="${sector === D.areas[r].id && c === j}" aria-label="${esc(D.areas[r].name + ' · ' + fechas[c] + ' · ' + v + ' / ' + g.length)}">${v || '–'}</button>`;
          })
          .join(''),
    )
    .join(
      '',
    )}</div><div class="l-legend">0 <i></i> ${max} &nbsp;·&nbsp; 1950 — 2026 &nbsp; / &nbsp; ${t('primera columna anterior a 1950', 'first column before 1950', 'primeira coluna anterior a 1950')}</div></div>
  <aside class="paper8"><span class="meta">${fechas[j]} &nbsp; · &nbsp; ${listaF.length} / ${sub.length}</span><h3>${esc(area[sector].name)}</h3><p>${pregunta}</p><button class="primary" data-question="${esc(area[sector].name + ' · ' + pregunta)}">${t('Investigar esta pregunta', 'Study this question', 'Investigar esta pergunta')} →</button><p class="nota8">${etapa === 1 ? sub.length - listaF.length + ' ' + t('sin asociación documental en el atlas.', 'without linked documents.', 'sem vínculo documental.') : etapa === 3 ? sub.filter((n) => !n.pais).length + ' ' + t('sin país.', 'without country data.', 'sem país.') : ' '}</p>
  <div class="l-list">${lista(ordenada(listaF), 4)}</div>${sub.length > listaF.length ? `<details><summary>${t('Ver todos los registros del periodo', 'All records for this period', 'Ver todos os registros do período')}</summary>${lista(ordenada(sub))}</details>` : ''}</aside></div>`;
  } else {
    const listaH = [
      'olimpia',
      'muybridge',
      'villarreal',
      'einthoven',
      'kistler',
      'nyquist',
      'gps',
      'vicon',
      'openpose',
      'transformer',
      'opencap',
    ]
      .map((x) => index[x])
      .filter(Boolean)
      .sort((a, b) => a.year - b.year);
    const serie = [...ns].filter((n) => n.year < 1980).sort((a, b) => a.year - b.year);
    const per = (a, y) => tecnologias.filter((n) => n.area === a.id && n.year >= y && n.year < y + 5).length;
    const cruces = D.edges.filter(
      (e) => e.kind === 'Transferencia' && (index[e.src]?.area === sector || index[e.dst]?.area === sector),
    );
    cuerpo = `<div class="l-row split"><h3>${roles()[modo]}</h3>${modo ? `<select data-scope aria-label="Área">${areaOpts(sector)}</select>` : ''}</div>`;
    if (modo === 0)
      cuerpo += `<p>${t('Selección editorial de once hitos. Sigue cada uno hasta sus descendientes.', 'Eleven editorial milestones. Follow their descendants.', 'Onze marcos selecionados. Acompanhe seus desdobramentos.')}</p><div class="l-cards">${listaH.map((n) => `<button data-node="${n.id}"><b>${fmt(n.year, n.approx)}</b><strong>${esc(n.name)}</strong><small>${esc(n.desc.slice(0, 129))}${n.desc.length > 129 ? '…' : ''}</small></button>`).join('')}</div>`;
    if (modo === 1)
      cuerpo += `<div class="l-grid"><div>${lista(serie, 8)}</div><aside class="paper8"><span class="meta">&lt; 1980</span><h3>${t('¿Qué se puede recuperar?', 'What can we recover?', 'O que podemos recuperar?')}</h3><p>${t('Documenta el principio original. Cambia una sola pieza y compara el error de ambos métodos en la misma tarea.', 'Record the original principle. Replace one component and compare errors on the same task.', 'Registre o princípio original. Troque uma peça e compare os erros na mesma tarefa.')}</p>${go(2, names()[2])}</aside></div>`;
    if (modo === 2)
      cuerpo += `<p class="nota8">${t('Dos ventanas de cinco años completos. El cambio describe la composición del archivo, sensible a la selección de fuentes.', 'Two complete five-year windows. Differences describe this collection and reflect selection bias.', 'Duas janelas de cinco anos completos. A diferença reflete a seleção de fontes do arquivo.')}</p><div class="l-grid"><div class="l-bars">${D.areas
        .map((a) => {
          const b = per(a, 2016),
            c = per(a, 2021),
            m = Math.max(...D.areas.flatMap((a) => [per(a, 2016), per(a, 2021)]));
          return `<button data-trend="${a.id}" aria-pressed="${sector === a.id}"><span>${esc(a.name)}</span><span><i style="width:${(100 * b) / m}%"></i><i style="width:${(100 * c) / m}%"></i></span><b>${b} → ${c}</b></button>`;
        })
        .join(
          '',
        )}</div><aside class="paper8"><span class="meta">2016–20 / 2021–25</span><h3>${esc(area[sector].name)}</h3>${lista(ordenada(ns.filter((n) => n.year >= 2021 && n.year <= 2025)), 5)}</aside></div>`;
    if (modo === 3)
      cuerpo += `<p>${cruces.length} ${t('transferencias registradas. Elige un extremo para rastrear la relación.', 'recorded transfers. Pick an endpoint to trace a path.', 'transferências registradas. Escolha um extremo para rastrear a relação.')}</p><div class="l-cards">${cruces.map((e) => `<button data-pair="${e.src},${e.dst}"><strong>${esc(index[e.src].name)} → ${esc(index[e.dst].name)}</strong><small>${esc(e.note)}</small></button>`).join('')}</div>${go(2, names()[2])}`;
  }
  return header + (modo === 4 ? fosa81() : ``) + `<div class="lblock">${cuerpo}</div>`;
}
function search8(key, label, value) {
  return `<div class="l-search"><label>${label}<input type="search" placeholder="${t('Buscar nombre, DOI o patente', 'Search by title, DOI or patent', 'Buscar nome, DOI ou patente')}" data-find="${key}" autocomplete="off"></label><div class="l-hits" hidden></div><small>${esc(index[value]?.name || '')}</small></div>`;
}
function ficha8() {
  const n = index[ficha],
    a = area[n.area],
    f = especiales.get(ficha),
    unit = GRN.mide[n.mide],
    ids = adj.get(ficha),
    vinc = docs.get(ficha);
  const otros = unique(ids.map((e) => (e.src === ficha ? e.dst : e.src)))
    .map((id) => index[id])
    .filter(Boolean);
  const frugal = unique([
    f && f[4] !== ficha ? index[f[4]] : null,
    ...otros.filter(acceso),
    ...tecnologias.filter((x) => x.area === n.area && x.strand === n.strand && x !== n && acceso),
  ])
    .filter(Boolean)
    .slice(0, 3);
  const fuentes = ordenada([
    ...otros.filter((x) => x.type === 'p'),
    ...tecnologias.filter(
      (x) =>
        x !== n &&
        x.type === 'p' &&
        x.area === n.area &&
        x.strand === n.strand &&
        /valid|fiabil|reliab|agreement|precision/.test(textos.get(x)),
    ),
  ]);
  const tipo = n.id === 'kinovea' ? 'im' : a?.id || 'da';
  const tipos = {
    p: t('Estudio', 'Study', 'Estudo'),
    h: t('Hito', 'Milestone', 'Marco'),
    pr: t('Producto', 'Product', 'Produto'),
    pt: t('Patente', 'Patent', 'Patente'),
    n: t('Norma', 'Standard', 'Norma'),
  };
  return (
    titulo(
      1,
      t('Cuaderno de instrumentos', 'Instrument notebook', 'Caderno de instrumentos'),
      names()[1],
      t(
        'Distingue lo que mide una herramienta de lo que permite inferir.',
        'Distinguish the measured variable from the conclusion.',
        'Separe a medida da conclusão.',
      ),
    ) +
    `<div class="lblock l-grid">
 <div><div class="l-row split"><span class="meta">${fmt(n.year, n.approx)} &nbsp; · &nbsp; ${tipos[n.type] || 'Pulpo'} &nbsp; / &nbsp; ${n.ev}</span><button class="plain8" data-map="${ficha}">${t('Abrir ficha original', 'Open original record', 'Abrir ficha original')} →</button></div><h3 class="big8">${esc(n.name)}</h3><p>${esc(n.desc)}</p>
 ${n.id === 'kinovea' ? medicion81() : ''}
 ${familia81[n.id] ? simulador81(familia81[n.id]) : ''}
 <div class="blueprint" ${familia81[n.id] ? 'hidden' : ''}>${plano(n)}<div class="l-row split"><span>${t('Esquema de la familia', 'Family diagram', 'Esquema da família')} · ${L(areasGuia[tipo])}</span><span>${esc(n.id.toUpperCase())}</span></div></div>
 ${historia81(n, otros)}<h4>${t('Cómo funciona', 'How it works', 'Como funciona')}</h4><p>${L(notas[tipo])}</p>
 ${f ? `<div class="paper8"><span class="meta">${t('Ejemplo didáctico del método', 'Method example in Spanish', 'Exemplo didático em espanhol')}</span><h3>${f[1]}</h3><p>${esc(f[2])}</p><p>${esc(f[5])}</p><p><b>${t('Control', 'Check', 'Controle')}</b> · ${esc(f[3])}</p></div>` : ''}
 <dl class="datos8">${[
   [t('Familia', 'Family', 'Família'), areaN(a) + (a ? ' · ' + a.strands[n.strand] : '')],
   [t('Variable', 'Measure', 'Variável'), unit?.name || f?.[1]],
   [t('Uso', 'Use', 'Uso'), GRN.prop[n.prop]?.name],
   [t('Contexto', 'Setting', 'Contexto'), GRN.ctx[n.ctx]?.name],
   [
     t('Coste y precisión', 'Price and accuracy', 'Custo e precisão'),
     t(
       familia81[n.id]
         ? 'Consulta la guía del método y las referencias de la ficha.'
         : 'Sin cifra normalizada. Consulta la fuente primaria y registra tus cotizaciones al diseñar.',
       'No normalized estimate. Check the source and enter local quotes when designing.',
       'Sem valor normalizado. Consulte a fonte e registre cotações ao projetar.',
     ),
   ],
 ]
   .map(
     ([x, y]) =>
       `<dt>${x}</dt><dd>${esc(y || t('Sin clasificar', 'Unclassified', 'Sem classificação'))}</dd>`,
   )
   .join('')}</dl>
 <h4>${t('Fuente del registro', 'Record source', 'Fonte da ficha')}</h4><p class="nota8">${esc(n.ref || '—')} ${enlace(n)}</p>
 </div>
 <aside>${search8('ficha', t('Cambiar tecnología', 'Change technology', 'Trocar tecnologia'), ficha)}<div class="l-row"><button class="primary" data-seed="${ficha}">${t('Diseñar con esta ficha', 'Use as design input', 'Usar no projeto')} →</button>${go(2, names()[2])}</div>
 ${perfil81(n)}<h4>${t('Validación y fiabilidad', 'Validity and reliability', 'Validade e confiabilidade')}</h4><p class="nota8">${mostrarFuente()}</p>
 <details open><summary>${t('Documentos temáticos', 'Related documents', 'Documentos temáticos')} · ${vinc.length}</summary><ul class="l-ref">${vinc.map(ref).join('') || '<li>—</li>'}</ul></details>
 <details><summary>${t('Lecturas para comprobar el método', 'Methods to investigate', 'Leituras metodológicas')}</summary><p class="nota8">${t('Artículos conectados o del mismo linaje. Comprueba si estudiaron este equipo y población.', 'Linked or same-lineage papers. Check device and population.', 'Artigos ligados ou da mesma linhagem. Confira o equipamento e população.')}</p>${lista(unique(fuentes).slice(0, 5))}</details>
 <h4>${t('Posibles alternativas', 'Possible alternatives', 'Possíveis alternativas')}</h4><p class="nota8">${t('Pistas para reducir costes. Pueden medir variables distintas.', 'Cost-saving leads. They may measure different outcomes.', 'Opções para reduzir custos. Podem medir variáveis diferentes.')}</p>${lista(frugal)}
 <h4>${t('Evolución y relaciones', 'History and links', 'Evolução e relações')} · ${otros.length}</h4>${lista(ordenada(otros), 4)}</aside></div>`
  );
}
function ruta(a, b) {
  const visit = new Map([[a, null]]),
    q = [a];
  for (let i = 0; i < q.length && !visit.has(b); i++) {
    const u = q[i];
    for (const e of adj.get(u) || []) {
      const v = e.dst === u ? e.src : e.dst;
      if (!index[v] || visit.has(v)) continue;
      visit.set(v, { u, e });
      q.push(v);
    }
  }
  if (!visit.has(b)) return null;
  const pasos = [];
  for (let v = b; v !== a; ) {
    const { u, e } = visit.get(v);
    pasos.unshift({ u, v, e });
    v = u;
  }
  return pasos;
}
function conectar() {
  const chain = ruta(ficha, par);
  return (
    titulo(
      3,
      t('Arrecife de conexiones', 'Connection reef', 'Recife de conexões'),
      names()[2],
      t(
        'Descubre el camino más corto entre dos fichas. Las flechas conservan la dirección de cada relación.',
        'Find a shortest path. Arrows retain the direction of each link.',
        'Descubra o caminho mais curto. As setas mantêm a direção de cada relação.',
      ),
    ) +
    `<div class="lblock"><div class="l-row preset">${[
      ['villarreal', 'myjump', 'Villarreal ↔ My Jump'],
      ['velostat', 'fscan', 'Velostat ↔ F-Scan'],
      ['vicon', 'opencap', 'Vicon ↔ OpenCap'],
      ['nordbord', 'bahr2016', 'NordBord ↔ Bahr (2016)'],
    ]
      .map(([a, b, nom]) => `<button class="ghost" data-pair="${a},${b}">${nom}</button>`)
      .join('')}</div>
 <div class="l-grid equal">${search8('ficha', 'A', ficha)}${search8('par', 'B', par)}</div>
 <div class="l-grid equal">${[ficha, par].map((k) => `<article class="paper8"><span class="meta">${index[k].year} / ${esc(areaN(area[index[k].area]))}</span><h3>${esc(index[k].name)}</h3><p>${esc(index[k].desc)}</p><button class="plain8" data-node="${k}">${names()[1]} →</button></article>`).join('')}</div>
 <div class="l-row split"><h3>${chain ? chain.length + ' ' + t('enlaces', 'links', 'ligações') : t('Sin camino registrado', 'No recorded path', 'Sem caminho registrado')}</h3><button class="primary" data-combine>${t('Combinar estas dos fichas', 'Combine these records', 'Combinar as fichas')} →</button></div>
 <p class="nota8">${t('Se recorren las conexiones en ambos sentidos. El camino no prueba compatibilidad ni causalidad.', 'Search traverses links both ways. A path does not prove compatibility or causation.', 'A busca percorre os dois sentidos. O caminho não prova compatibilidade ou causalidade.')}</p>
 <div class="l-path">${(chain || []).map(({ u, v, e }, i) => `<article><span class="meta">${String(i + 1).padStart(2, '0')} / ${e.kind} · ${e.ev}</span><div><button data-node="${u}">${esc(index[u].name)}</button> ${e.src === u ? '→' : '←'} <button data-node="${v}">${esc(index[v].name)}</button></div><p>${esc(e.note)}</p></article>`).join('')}</div></div>`
  );
}
