// Selección local y reproducible. Una coincidencia léxica es una pista de lectura.
const modos = () => [
  t('Recursos mínimos', 'Minimal resources', 'Recursos mínimos'),
  t('Captura asistida', 'Assisted acquisition', 'Captura assistida'),
  t('Doble registro', 'Double recording', 'Registro duplo'),
];
const consignas = () => [
  t(
    'Usa un único canal y repite la lectura sin mostrar el resultado previo. Mide cuánto cambia entre observadores.',
    'Use one channel. Repeat readings blinded to previous results and quantify between-observer variation.',
    'Use um canal e repita a leitura sem mostrar o resultado anterior. Meça a variação entre avaliadores.',
  ),
  t(
    'Automatiza la detección del evento. Revisa manualmente las discrepancias y conserva un conjunto de prueba independiente.',
    'Automate event detection. Manually check discrepancies and reserve an independent test set.',
    'Automatize a detecção. Revise divergências manualmente e reserve um conjunto independente.',
  ),
  t(
    'Sincroniza dos registros con un evento común. Analiza el desfase antes de comparar y mantén separada la referencia.',
    'Synchronize two streams with a common event. Check lag first and keep a separate reference.',
    'Sincronize dois registros com um evento comum. Verifique o atraso e mantenha uma referência separada.',
  ),
];
const pendientes = () => t('Por definir', 'To be defined', 'A definir');
const sinCifras = () => t('Faltan cotizaciones', 'Missing quotes', 'Faltam cotações');
const infoDoc = () =>
  t(
    'Hipótesis de diseño. Los antecedentes orientan la búsqueda. No prueban novedad, seguridad ni validez clínica.',
    'Design hypothesis. References are leads, not proof of novelty, safety or clinical validity.',
    'Hipótese de projeto. Os antecedentes não comprovam novidade, segurança nem validade clínica.',
  );
function generar() {
  const p = proyecto,
    g = guia(),
    q = p.m,
    especial = actual() === 'abierta',
    r = p.ruta;
  const pistas = recuperar(todo, q, 10);
  const variable = p.var || L(g[2]),
    patron = p.patron || L(g[3]);
  const adicionales = unique([p.ancla, p.segunda].filter((k) => index[k]));
  const principales = unique([
    ...adicionales,
    ...g[4][r],
    ...(especial ? pistas.slice(0, 2).map((x) => x.id) : []),
  ])
    .map((id) => index[id])
    .filter(Boolean);
  const clavePat = [q, variable, ...principales.map((x) => x.name)].join(' ');
  const pat = patentesDe(actual(), clavePat);
  const metodos = metodologicas(actual());
  const papers = recuperar(
    tecnologias.filter((n) => n.type === 'p' && !principales.includes(n) && !metodos.includes(n)),
    q + ' ' + variable,
    6,
  );
  const evidencias = evidenciaDe(actual(), [...principales, index[g[7]]]);
  const precaucion = /lesion|injur|lesao|diagnos|riesgo|risco|risk|retorno|return to|rehab|clinica/.test(
    latin(q),
  );
  const menor =
    /juven|escolar|menor|nino|nina|adolesc|youth|school|child|minor|jove|crianc|infant|sub.?1[0-9]/.test(
      latin(q),
    );
  const fecha = actual();
  const titulo = L(g[0]) + ' · ' + modos()[r];
  const componentes = principales.map((x) => x.name);
  const hip = t(
    `¿Qué diferencia hay entre la estimación de ${variable} con esta propuesta y el resultado obtenido con ${patron}?`,
    `How far does this estimate of ${variable} differ from ${patron}?`,
    `Qual é a diferença entre a estimativa de ${variable} e o resultado de ${patron}?`,
  );
  const hip2 = t(
    'La hipótesis es que el error absoluto se mantendrá dentro del margen acordado antes del estudio.',
    'Hypothesis: absolute error stays within the limit set before the study.',
    'Hipótese de que o erro absoluto permanecerá dentro da margem definida antes do estudo.',
  );
  const protocolo = [
    t(
      'Define población, tarea y criterios de exclusión. Obtén revisión ética, consentimiento y un plan de protección de datos antes de incluir personas.',
      'Define population, task and exclusion criteria. Obtain ethics review, consent and a data protection plan before recruitment.',
      'Defina população, tarefa e exclusões. Obtenha revisão ética, consentimento e plano de proteção de dados antes da inclusão.',
    ),
    t(
      'Ensaya primero con datos de prueba. Registra unidades, versión del software, frecuencia y condiciones de calibración.',
      'Start with test data. Record units, software version, sampling rate and calibration conditions.',
      'Comece com dados de teste. Registre unidades, versão, frequência e condições de calibração.',
    ),
    t('Registra por pares', 'Collect paired data', 'Registre em pares') +
      ' · ' +
      L(g[5]) +
      ' / ' +
      patron +
      '. ' +
      receta8(fecha, r),
    t(
      'Predefine el margen útil y calcula el tamaño muestral según la precisión deseada. Separa a las personas entre desarrollo y prueba.',
      'Prespecify the useful margin. Calculate sample size for the desired precision and separate participants across development and test sets.',
      'Defina a margem e dimensione a amostra pela precisão desejada. Separe participantes entre desenvolvimento e teste.',
    ),
    t(
      'Estima sesgo, error absoluto medio y límites de concordancia con incertidumbre. Modela las repeticiones por participante. Repite otra sesión para evaluar fiabilidad y pérdidas.',
      'Estimate bias, MAE and limits of agreement with uncertainty. Account for within-person repeats. Repeat on another day for reliability and missingness.',
      'Estime viés, erro absoluto médio e limites de concordância com incerteza. Modele as repetições por pessoa. Repita em outra sessão para avaliar confiabilidade e perdas.',
    ),
    t(
      'Si el error o su incertidumbre superan el margen, rediseña. Contrasta luego en otro centro antes de plantear una aplicación.',
      'Redesign if error or uncertainty exceeds the margin. Test at another site before considering use.',
      'Reformule se o erro ou a incerteza superar a margem. Teste em outro centro antes de considerar o uso.',
    ),
  ];
  const alertas = [
    [
      t('Novedad', 'Novelty', 'Novidade'),
      t(
        'Contrasta la combinación con las reivindicaciones de las patentes. Revisa otras oficinas y literatura reciente.',
        'Compare against patent claims. Check other offices and recent publications.',
        'Compare com as reivindicações das patentes. Consulte outros escritórios e literatura recente.',
      ),
    ],
    [
      t('Medición', 'Measurement', 'Medição'),
      t(
        'Define el evento exacto, fija la unidad y cuantifica el error frente a',
        'Define the event, fix the unit and quantify error against',
        'Defina o evento, fixe a unidade e quantifique o erro em relação a',
      ) +
        ' ' +
        patron +
        '.',
    ],
    [
      t('Factibilidad', 'Feasibility', 'Viabilidade'),
      t(
        'Documenta disponibilidad, licencias, acceso al patrón y coste real por sesión.',
        'Document availability, licenses, access to the reference and cost per session.',
        'Documente disponibilidade, licenças, acesso à referência e custo por sessão.',
      ),
    ],
    [
      t('Sesgo y privacidad', 'Bias and privacy', 'Viés e privacidade'),
      t(
        'Comprueba fallos por subgrupo, separa datos de prueba y fija un plazo de borrado de imágenes y señales.',
        'Check subgroup failures, isolate test data and set deletion times for images and signals.',
        'Verifique falhas por subgrupo, isole dados de teste e fixe o prazo para excluir imagens e sinais.',
      ),
    ],
  ];
  if (fecha === 'nordico')
    alertas.unshift([
      t('Qué puedes medir', 'Measurement boundary', 'O que medir'),
      t(
        'El ángulo del tronco no equivale a fuerza excéntrica. La técnica y el ángulo de cadera pueden cambiar el resultado.',
        'Trunk angle is not eccentric force. Control technique and hip angle.',
        'O ângulo do tronco não equivale à força excêntrica. Controle técnica e quadril.',
      ),
    ]);
  if (precaucion || fecha === 'nordico')
    alertas.unshift([
      t('Riesgo clínico', 'Clinical risk', 'Risco clínico'),
      t(
        'Una medición no predice lesiones individuales. Para estudiar riesgo necesitas seguimiento prospectivo, exposición, definición de lesión, calibración y validación externa.',
        'A measurement cannot predict individual injuries. Risk studies require prospective follow-up, exposure, case definitions, calibration and external validation.',
        'Uma medida não prevê lesões individuais. Estudar risco exige seguimento prospectivo, exposição, definição de lesão, calibração e validação externa.',
      ),
    ]);
  if (menor)
    alertas.unshift([
      t('Menores', 'Minors', 'Menores'),
      t(
        'Exige supervisión cualificada, revisión ética, autorización del representante y asentimiento. Evita registrar identificadores en el atlas.',
        'Require qualified supervision, ethics approval, guardian authorization and assent. Do not store identifiers in the atlas.',
        'Exija supervisão, aprovação ética, autorização do responsável e assentimento. Não registre identificadores no atlas.',
      ),
    ]);
  if (especial)
    alertas.unshift([
      t('Alcance', 'Scope', 'Escopo'),
      t(
        'Pregunta fuera de los siete casos guiados. Revisa manualmente cada pieza y especifica la variable y la referencia.',
        'Outside the seven guided cases. Manually check each input and specify the outcome and reference.',
        'Fora dos sete casos guiados. Confira cada componente e defina variável e referência.',
      ),
    ]);
  if (adicionales.length)
    alertas.push([
      t('Compatibilidad', 'Compatibility', 'Compatibilidade'),
      t(
        'Justifica la contribución de cada ficha añadida. Verifica que las salidas, las unidades y la sincronización sean compatibles.',
        'Explain added inputs and check outputs, units and synchronization.',
        'Justifique as fichas incluídas e verifique saídas, unidades e sincronização.',
      ),
    ]);
  if (!evidencias.length)
    alertas.push([
      t('Cobertura', 'Coverage', 'Cobertura'),
      t(
        'Sin documento temático vinculado a la guía o a los componentes. Amplía la revisión.',
        'No document is linked to this guide or its inputs. Expand the review.',
        'Nenhum documento vinculado ao guia ou componentes. Amplie a revisão.',
      ),
    ]);
  criticar81(fecha, r, alertas, protocolo, pat, variable);
  const elementos = [
    ...componentes,
    t('Acceso al patrón de referencia', 'Reference access', 'Acesso à referência'),
    t(
      'Personal, soporte y otros gastos',
      'Staff, support and other expenses',
      'Pessoal, suporte e outras despesas',
    ),
  ];
  const costKey = [fecha, r, ...adicionales].join('/');
  const cifras = elementos.map((x, i) => p.costes[costKey + '/' + i] ?? '');
  return {
    titulo,
    metodos,
    variable,
    patron,
    hip,
    hip2,
    principales,
    pistas,
    pat,
    papers,
    evidencias,
    alertas,
    protocolo,
    elementos,
    cifras,
    costKey,
    datos: L(g[5]),
    ruta: receta8(fecha, r),
    cautela: precaucion || fecha === 'nordico' || menor || especial,
  };
}
const numero = (v) =>
  typeof v === 'string' && /^\d{1,8}([.,]\d{1,2})?$/.test(v.trim()) ? Number(v.replace(',', '.')) : null;
function coste(x) {
  const lim = numero(proyecto.tope),
    val = x.cifras.map(numero),
    suma = Math.round(val.reduce((s, k) => s + (k || 0), 0) * 100) / 100;
  const falta = val.filter((v) => v === null).length;
  const estricto = /inferior a|menos de|por debajo|<|under|less than/.test(latin(proyecto.m));
  const texto =
    lim === null
      ? falta
        ? sinCifras() + ' · ' + falta
        : t('Sin límite declarado', 'No spending limit', 'Sem limite declarado')
      : suma > lim || (estricto && suma === lim)
        ? t('Excede el límite', 'Over budget', 'Acima do limite')
        : falta
          ? sinCifras() + ' · ' + falta
          : t('Dentro del límite declarado', 'Within declared limit', 'Dentro do limite declarado');
  return {
    suma,
    falta,
    lim,
    texto,
    resumen: money(suma) + ' / ' + (lim === null ? '—' : (estricto ? '< ' : '') + money(lim)) + ' · ' + texto,
  };
}
function diseno() {
  const p = proyecto;
  return (
    titulo(
      6,
      t('Pulpo de diseño', 'Design octopus', 'Polvo de projeto'),
      t('Del problema al prototipo', 'From problem to prototype', 'Do problema ao protótipo'),
      t(
        'El motor local combina guías y registros del atlas. Evita incluir datos personales.',
        'A local engine combines guides and records. Omit personal data.',
        'O motor local combina guias e registros. Evite dados pessoais.',
      ),
    ) +
    `<div class="lblock"><form id="l-brief">
 <div class="l-grid"><div><label>${t('¿Qué quieres resolver?', 'What problem do you want to solve?', 'Que problema quer resolver?')}<textarea id="l-m" required maxlength="800" rows="3">${esc(p.m)}</textarea></label>
 <div class="l-row">${escenarios.map((s, i) => `<button type="button" class="chip8" data-demo="${i}">${L(Object.values(guias)[i][0])}</button>`).join('')}</div>
 </div><div class="l-col"><div class="l-row"><label class="grow">${t('Método', 'Method', 'Método')}<select id="l-domain">${options([['auto', t('Detectar por palabras', 'Match keywords', 'Detectar por palavras')], ...Object.entries(guias).map(([k, g]) => [k, L(g[0])])], p.campo)}</select></label>
 <label>${t('Tope en USD', 'Limit in USD', 'Limite em USD')}<input class="budget8" id="l-budget" type="text" inputmode="decimal" value="${esc(p.tope)}" maxlength="11" placeholder="—"></label></div>
 <details ${p.var || p.patron ? 'open' : ''}><summary>${t('Personalizar la medición', 'Customize measurement', 'Personalizar medição')}</summary>
 <label>${t('Variable y unidad', 'Outcome and unit', 'Variável e unidade')}<input id="l-var" maxlength="120" value="${esc(p.var)}"></label>
 <label>${t('Referencia', 'Reference', 'Referência')}<input id="l-ref" maxlength="150" value="${esc(p.patron)}"></label></details>
 <button type="submit" class="primary">${t('Generar tres alternativas', 'Generate three alternatives', 'Gerar três alternativas')} →</button></div></div>
 <div id="l-error" role="alert"></div></form>
 ${
   p.ancla
     ? `<div class="l-row"><span class="meta">${esc(
         [p.ancla, p.segunda]
           .filter((v) => index[v])
           .map((v) => index[v].name)
           .join(' + '),
       )}</span><button class="plain8" data-unseed>${t('Desvincular', 'Detach', 'Desvincular')}</button></div>`
     : ''
 }
 ${p.proyecto ? resultados() : `<div class="l-grid equal"><div class="paper8 l-mini">${anim(5)}<div><h4>${roles()[5]}</h4><p>${t('Compara una versión de bajo coste con instrumentación adicional o con dos registros.', 'Compare a low-resource design to instrumented or paired recording.', 'Compare uma versão econômica com instrumentação adicional ou registros duplos.')}</p></div></div><div class="paper8 l-mini">${anim(7)}<div><h4>${roles()[7]}</h4><p>${infoDoc()}</p></div></div></div>`}</div>`
  );
}
function blueprint(x) {
  return `<div class="chain8">${[
    [t('Entrada', 'Input', 'Entrada'), x.datos],
    [t('Método', 'Method', 'Método'), x.principales.map((n) => n.name).join(' + ')],
    [t('Salida', 'Output', 'Saída'), x.variable],
  ]
    .map(([k, s]) => `<div><span class="meta">${k}</span><b>${esc(s)}</b></div>`)
    .join('')}</div>`;
}
function resultados() {
  const x = generar(),
    r = proyecto.ruta;
  return `<section id="l-result" tabindex="-1"><div class="l-row split"><span class="meta">${t('Hipótesis', 'Hypothesis', 'Hipótese')} · ${L(guia()[0])}</span><button data-cheap class="plain8">${anim(5)} ${roles()[5]}</button></div>
 <div class="l-cards options8">${modos()
   .map(
     (s, i) =>
       `<button data-design="${i}" aria-pressed="${r === i}"><b>0${i + 1}</b><strong>${s}</strong><small>${guia()[4]
         [i].map((k) => esc(index[k].name))
         .join(' + ')}</small></button>`,
   )
   .join('')}</div>
 ${ruta81(x)}<div class="l-row split"><h3>${esc(x.titulo)}</h3>${go(4, t('Revisión del tiburón', 'Shark review', 'Revisão do tubarão'), 'primary')}</div><p>${esc(x.hip)} ${esc(x.hip2)}</p>
 ${
   x.cautela
     ? `<p class="warn8">${x.alertas
         .slice(0, 2)
         .map((v) => esc(v[1]))
         .join(' ')}</p>`
     : ''
 }
 ${blueprint(x)}<div class="l-grid"><div><h4>${t('Cómo probar la idea', 'How to test it', 'Como testar')}</h4><p>${esc(x.ruta)}</p><p class="nota8">${infoDoc()}</p>
 <details open><summary>${t('Componentes y antecedentes', 'Inputs and prior work', 'Componentes e antecedentes')}</summary>${lista(x.principales)}</details>
 ${x.metodos.length ? biblio(metodoTit(), x.metodos) : ''}
 <details><summary>${t('Otras coincidencias de texto', 'Other keyword matches', 'Outras correspondências')} · ${x.pistas.length}</summary>${lista(x.pistas)}</details>
 <label>${t('Decisiones de diseño y margen de error admisible', 'Design decisions and error margin', 'Decisões de projeto e margem de erro')}<textarea rows="3" id="l-nota" maxlength="1200">${esc(proyecto.nota)}</textarea></label>
 </div><aside class="paper8"><span class="meta">USD · ${t('Presupuesto editable', 'Editable budget', 'Orçamento editável')}</span>
 <h3 id="l-total" aria-live="polite">${esc(coste(x).resumen)}</h3>
 <p class="nota8">${t('Introduce gastos reales o cotizados. Usa cero solo si dispones del recurso sin coste adicional. Los campos vacíos quedan pendientes.', 'Enter quotes. Use zero only for resources already available at no extra cost. Blank fields stay pending.', 'Insira cotações. Use zero apenas se o recurso não tiver custo adicional. Campos vazios ficam pendentes.')}</p>
 ${x.elementos.map((s, i) => `<label class="costrow">${esc(s)}<input data-cost="${i}" inputmode="decimal" maxlength="11" placeholder="USD" value="${esc(x.cifras[i])}"></label>`).join('')}</aside></div>
 ${barraExport()}</section>`;
}
const barraExport = () =>
  `<div class="l-row exp8"><button class="primary" data-save>${t('Guardar proyecto', 'Save project', 'Salvar projeto')}</button><button class="ghost" data-file="md">${t('Expediente', 'Dossier', 'Dossiê')} ↓</button><button class="ghost" data-file="html">${t('Versión imprimible', 'Print version', 'Versão para imprimir')} ↓</button><button class="ghost" data-file="json">JSON ↓</button>${go(4, names()[4])}</div>`;
const biblio = (tit, ns) =>
  `<details><summary>${tit} · ${ns.length}</summary><ul class="l-ref">${ns.map(ref).join('') || '<li>' + t('No se encontraron coincidencias.', 'No matches found.', 'Nenhuma correspondência.') + '</li>'}</ul></details>`;
function revision() {
  if (!proyecto.proyecto)
    return `<div class="lblock"><h3>${t('Empieza por una pregunta', 'Start with a question', 'Comece por uma pergunta')}</h3>${go(3, names()[3], 'primary')}</div>`;
  const x = generar();
  const term = encodeURIComponent([proyecto.m, x.variable].join(' '));
  return `<div class="lblock" id="l-review"><div class="l-row split"><h3>${esc(x.titulo)}</h3>${go(3, t('Editar', 'Edit', 'Editar'))}</div>
 <p>${esc(proyecto.m)}</p>${blueprint(x)}
 <div class="l-grid"><div><h4>${t('Objeciones del tiburón', 'Shark objections', 'Objeções do tubarão')}</h4>
 <p class="nota8">${t('Escribe una respuesta comprobable para cada objeción. Completar la lista no implica aprobación.', 'Provide a testable answer for each objection. Completion is not approval.', 'Registre uma resposta verificável para cada objeção. A conclusão não equivale à aprovação.')}</p>
 ${x.alertas.map(([a, b], i) => `<article class="l-rev"><b>0${i + 1} &nbsp; ${esc(a)}</b><p>${esc(b)}</p><textarea aria-label="${esc(a)}" placeholder="${t('Tu respuesta y su fuente', 'Your response and source', 'Sua resposta e fonte')}" data-answer="${i}" rows="2" maxlength="600">${esc(proyecto.examen[i] || '')}</textarea></article>`).join('')}
 </div><aside><div class="paper8"><span class="meta">${t('Pendientes', 'Pending', 'Pendentes')}</span><h3 id="l-pend">${pendientesRev(x)}</h3><p>${esc(coste(x).resumen)}</p><p>${infoDoc()}</p></div>
 ${actual() === 'nordico' ? lecturaN81() : ''}<h4>${t('Revisión de antecedentes', 'Prior work', 'Antecedentes')}</h4>
 <p class="nota8">${t('Se priorizan títulos y después descripciones por coincidencias de palabras. Los documentos se filtran por tema. Revisa los textos completos.', 'Keyword matches favor titles. Evidence includes thematic links of the guide and inputs. Read full texts and claims.', 'Palavras no título têm prioridade. A evidência usa vínculos temáticos. Leia textos completos e reivindicações.')}</p>
 ${biblio(metodoTit(), x.metodos)}
 ${biblio(t('Evidencia relacionada', 'Related evidence', 'Evidência relacionada'), x.evidencias)}
 ${biblio(t('Artículos candidatos', 'Candidate papers', 'Artigos candidatos'), x.papers)}
 <p class="nota8">${avisoPat()}</p>${biblio(t('Patentes del atlas', 'Atlas patents', 'Patentes do atlas'), x.pat)}
 <div class="l-row"><a target="_blank" rel="noopener noreferrer" href="https://patents.google.com/?q=${term}">Google Patents →</a><a target="_blank" rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/?term=${term}">PubMed →</a></div>
 <p class="nota8">${t('Al abrir un buscador externo se envían la pregunta y la variable. Evita datos personales.', 'Opening an external search sends the question and variable. Omit personal information.', 'Abrir uma busca externa envia pergunta e variável. Evite dados pessoais.')}</p>
 <h4>${t('Protocolo propuesto', 'Proposed protocol', 'Protocolo proposto')}</h4><ol class="l-steps">${x.protocolo.map((v) => `<li>${esc(v)}</li>`).join('')}</ol>
 </aside></div>${barraExport()}</div>`;
}
function pendientesRev(x) {
  return x.alertas.filter((_, i) => !clean(proyecto.examen[i])).length + ' / ' + x.alertas.length;
}
