let valores = '',
  asignacion = [],
  numGrupos = 18;
const estudioLineas = () => [
  t(
    'Pregunta. ¿Con qué método se obtienen propuestas más factibles y mejor justificadas en el mismo tiempo?',
    'Which method produces better justified, feasible proposals in equal time?',
    'Qual método produz propostas mais viáveis e bem justificadas no mesmo tempo?',
  ),
  t(
    'Diseño paralelo con tres grupos. Misma consigna y 30 minutos por persona. A usa buscadores tradicionales, B usa un asistente conversacional y C usa Océano 8 sin ayuda externa. Registra versiones y recursos permitidos.',
    'Parallel design. Same brief and 30 minutes per person. A uses traditional search, B a conversational assistant and C offline Ocean 8. Record versions and allowed resources.',
    'Desenho paralelo. Mesma tarefa e 30 minutos por pessoa. A usa busca tradicional, B usa assistente e C usa Oceano 8 offline. Registre versões e recursos permitidos.',
  ),
  t(
    'Antes de reclutar, aprueba el protocolo, estima por potencia el tamaño de muestra, fija criterios, registra la hipótesis y solicita consentimiento. Los tamaños del generador son ejemplos de planificación.',
    'Before recruitment obtain approval and consent, run a power analysis and preregister criteria and hypotheses. Sample sizes below are planning examples.',
    'Antes do recrutamento obtenha aprovação e consentimento. Calcule a amostra por poder e pré-registre critérios e hipóteses. Os tamanhos abaixo são ilustrativos.',
  ),
  t(
    'Reserva la asignación al coordinador y ocúltala al evaluador. Elimina marcas de cada herramienta y mezcla las entregas. Dos jueces independientes puntúan originalidad, factibilidad y respaldo.',
    'Only coordinators see allocation. Strip tool identifiers and shuffle submissions. Two independent judges rate originality, feasibility and evidence.',
    'Apenas a coordenação vê a alocação. Remova identificadores e misture as entregas. Dois juízes independentes avaliam originalidade, viabilidade e evidência.',
  ),
  t(
    'Resultado principal propuesto. Media por persona de las tres dimensiones y ambos jueces. Informa el acuerdo entre jueces y las diferencias entre grupos con intervalos de confianza y ajuste por comparaciones múltiples.',
    'Suggested primary outcome. Per-person mean across three dimensions and both judges. Report inter-rater agreement and group differences with confidence intervals and multiplicity adjustment.',
    'Desfecho principal sugerido. Média por pessoa nas três dimensões e entre os dois avaliadores. Relate concordância e diferenças entre grupos com intervalos e ajuste de multiplicidade.',
  ),
  t(
    'Medidas secundarias. Tiempo de entrega, proporción de fuentes comprobables y cambio en una prueba de aprendizaje. Registra abandonos y analiza sensibilidad al nivel previo.',
    'Secondary outcomes include time, verifiable source proportion and learning gains. Record attrition and examine sensitivity to prior knowledge.',
    'Desfechos secundários incluem tempo, proporção de fontes verificáveis e aprendizagem. Registre perdas e sensibilidade ao conhecimento prévio.',
  ),
];
const rubrica = () => [
  [
    t('Originalidad', 'Originality', 'Originalidade'),
    t('Repite un antecedente', 'Copies a prior approach', 'Repete um antecedente'),
    t('Adapta un método', 'Adapts a method', 'Adapta um método'),
    t(
      'Diferencia explícita contrastada con antecedentes',
      'Explicit difference checked against prior work',
      'Diferença explícita confrontada com antecedentes',
    ),
  ],
  [
    t('Factibilidad', 'Feasibility', 'Viabilidade'),
    t('Sin recursos definidos', 'No resources defined', 'Sem recursos definidos'),
    t('Lista parcial', 'Partial list', 'Lista parcial'),
    t(
      'Recursos y costes documentados, pasos reproducibles',
      'Documented resources, costs and reproducible steps',
      'Recursos e custos documentados, passos reproduzíveis',
    ),
  ],
  [
    t('Respaldo', 'Support', 'Evidência'),
    t('Sin fuentes verificables', 'No traceable sources', 'Sem fontes verificáveis'),
    t('Fuentes indirectas', 'Indirect sources', 'Fontes indiretas'),
    t(
      'Fuentes pertinentes y límites explícitos',
      'Relevant sources and explicit limitations',
      'Fontes pertinentes e limites explícitos',
    ),
  ],
];
function aleatoria(a) {
  const random = new Uint32Array(1);
  for (let i = a.length - 1; i > 0; i--) {
    crypto.getRandomValues(random);
    const j = Math.floor((random[0] / 4294967296) * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function planificar(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad < 3 || cantidad > 600 || cantidad % 3) {
    avisar(
      t(
        'Usa un múltiplo de 3 entre 3 y 600.',
        'Use a multiple of 3 between 3 and 600.',
        'Use um múltiplo de 3 entre 3 e 600.',
      ),
    );
    return;
  }
  numGrupos = cantidad;
  const ids = aleatoria(Array.from({ length: cantidad }, (_, k) => 'R' + String(k + 1).padStart(3, '0')));
  const grupos = aleatoria(ids.map((_, i) => 'ABC'[i % 3]));
  asignacion = ids.map((id, i) => ['S' + String(i + 1).padStart(3, '0'), id, grupos[i]]);
  render8('l-plan');
}
function descargarEstudio(k) {
  const filas =
    k === 'juez'
      ? [
          ['id_ciego', 'juez', 'originalidad_1_5', 'factibilidad_1_5', 'respaldo_1_5', 'comentario'],
          ...asignacion
            .map((a) => a[1])
            .sort()
            .flatMap((id) => ['J1', 'J2'].map((j) => [id, j, '', '', '', ''])),
        ]
      : [
          [
            'id_secuencia',
            'id_ciego',
            'grupo',
            'tiempo_seg',
            'fuentes_totales',
            'fuentes_comprobadas',
            'pre',
            'post',
            'abandono',
          ],
          ...asignacion.map((a) => [...a, '', '', '', '', '', '']),
        ];
  descarga('Oceano8-' + k + '.csv', '\uFEFF' + filas.map((a) => a.join(',')).join('\r\n'), 'text/csv');
}
function estudio() {
  return `<div class="lblock"><span class="meta">A / B / C</span><h3>${t('Evaluar la utilidad del atlas', 'Evaluate the atlas', 'Avaliar a utilidade do atlas')}</h3>
 <div class="l-grid equal"><div><ol class="l-steps">${estudioLineas()
   .map((s) => `<li>${s}</li>`)
   .join('')}</ol>
 <button class="ghost" data-protocol>${t('Descargar protocolo y rúbrica', 'Download protocol and rubric', 'Baixar protocolo e rubrica')} ↓</button></div>
 <div><div class="paper8" id="l-plan" tabindex="-1"><h4>${t('Asignación aleatoria equilibrada', 'Balanced random allocation', 'Alocação aleatória equilibrada')}</h4><label>${t('Total de participantes', 'Participants', 'Participantes')}<input id="l-n" min="3" max="600" step="3" type="number" value="${numGrupos}"></label><button class="primary" data-random>${t('Crear asignación', 'Generate allocation', 'Criar alocação')}</button>
 <p class="nota8">${t('Cada generación reemplaza la asignación en memoria. Guarda ambos archivos juntos antes de generar otra. Entrega a los jueces solo el archivo ciego.', 'Each run replaces the allocation in memory. Save both files before generating another. Give judges the blinded file only.', 'Cada geração substitui a anterior. Salve ambos os arquivos antes de gerar outra. Entregue aos juízes apenas o arquivo cego.')}</p>
 ${asignacion.length ? `<p>A · ${asignacion.length / 3} &nbsp; B · ${asignacion.length / 3} &nbsp; C · ${asignacion.length / 3}</p><div class="l-row"><button class="ghost" data-csv="coord">${t('Coordinación', 'Coordinator', 'Coordenação')} ↓</button><button class="ghost" data-csv="juez">${t('Evaluación ciega', 'Blinded scores', 'Avaliação cega')} ↓</button></div>` : ''}</div>
 <h4>${t('Rúbrica propuesta · 1 a 5', 'Proposed rubric · 1 to 5', 'Rubrica proposta · 1 a 5')}</h4>${rubrica()
   .map(([a, b, c, d]) => `<p><b>${a}</b><br>1 · ${b}<br>3 · ${c}<br>5 · ${d}</p>`)
   .join('')}</div></div></div>`;
}
function calcularPares(valores) {
  const filas = valores.trim().split(/\n/);
  if (filas.length < 3 || filas.length > 5000)
    throw Error(
      t('Se requieren de 3 a 5 000 pares.', 'Provide 3 to 5,000 pairs.', 'Use de 3 a 5.000 pares.'),
    );
  const pares = filas.map((a, i) => {
    const cols = a.trim().split(/[;\t ]+/);
    if (cols.length !== 2 || cols.some((x) => !/^[-+]?\d{1,10}([.,]\d{1,10})?$/.test(x)))
      throw Error(t('Revisa la fila', 'Check row', 'Revise a linha') + ' ' + (i + 1));
    const [r, z] = cols.map((x) => Number(x.replace(',', '.')));
    return [(r + z) / 2, z - r];
  });
  const n = pares.length,
    mean = pares.reduce((s, p) => s + p[1], 0) / n,
    mae = pares.reduce((s, p) => s + Math.abs(p[1]), 0) / n;
  const sd = Math.sqrt(pares.reduce((s, p) => s + (p[1] - mean) ** 2, 0) / (n - 1));
  return { pares, n, mean, mae, lo: mean - 1.96 * sd, hi: mean + 1.96 * sd };
}
function analisis() {
  try {
    const d = calcularPares(valores),
      f = (x) => Number(x.toFixed(4)).toLocaleString(idiomas[lang], { maximumFractionDigits: 4 });
    const xs = d.pares.map((p) => p[0]),
      ys = [...d.pares.map((p) => p[1]), d.hi, d.lo, 0],
      mx = Math.max(...xs),
      mn = Math.min(...xs),
      lo = Math.min(...ys),
      hi = Math.max(...ys);
    const X = (x) => (mx === mn ? 294 : 46 + (482 * (x - mn)) / (mx - mn)),
      Y = (y) => (hi === lo ? 119 : 212 - (186 * (y - lo)) / (hi - lo));
    return `<div class="l-row split"><span class="meta">n = ${d.n}</span><button class="ghost" data-ba>CSV ↓</button></div><h4>${t('Sesgo', 'Bias', 'Viés')} &nbsp; ${f(d.mean)} &nbsp; / &nbsp; MAE &nbsp; ${f(d.mae)}</h4>
  <p>${t('Límites de concordancia', 'Limits of agreement', 'Limites de concordância')} &nbsp; [${f(d.lo)}, ${f(d.hi)}]</p>
  <svg viewBox="0 0 580 255" class="l-ba" role="img" aria-label="Bland–Altman"><path d="M38 12V226H542" fill="none" stroke="currentColor"/>
  ${[d.lo, d.hi, d.mean, 0].map((y, i) => `<line x1="38" x2="540" y1="${Y(y)}" y2="${Y(y)}" stroke="${['#bd4128', '#bd4128', '#052cb0', '#67969a'][i]}" stroke-width="${i === 2 ? 2 : 1}" stroke-dasharray="${i === 2 ? '0' : '6,4'}"/>`).join('')}
  ${d.pares.map(([x, y]) => `<circle fill="#113344" cx="${X(x)}" cy="${Y(y)}" r="4" opacity=".75"><title>${f(x)} / ${f(y)}</title></circle>`).join('')}
  <text x="42" y="245">${f(mn)}</text><text x="538" y="245" text-anchor="end">${f(mx)}</text><text x="275" y="245" text-anchor="middle">(A + B) / 2</text><text transform="translate(19 125) rotate(-90)" text-anchor="middle">B − A</text></svg>
  <p class="nota8">${t('Azul = sesgo. Rojo = sesgo ± 1,96 desviaciones estándar muestrales. MAE = error absoluto medio.', 'Blue = bias. Red = bias ± 1.96 sample standard deviations. MAE = mean absolute error.', 'Azul = viés. Vermelho = viés ± 1,96 desvios padrão amostrais. MAE = erro absoluto médio.')}</p>`;
  } catch (e) {
    return `<p role="alert">${esc(e.message)}</p>`;
  }
}
function pares() {
  return `<div class="lblock"><h3>Bland–Altman</h3><div class="l-grid equal"><div><p>${t('Pega dos mediciones por fila, en las mismas unidades. A es tu referencia y B el prototipo. Sepáralas con espacio, tabulación o punto y coma. Admite coma decimal.', 'Paste paired measurements in equal units, one pair per row. A is the reference, B the prototype. Separate using spaces, tabs or semicolons.', 'Cole um par por linha, nas mesmas unidades. A é a referência e B o protótipo. Separe por espaços, tabulação ou ponto e vírgula.')}</p><label>A &nbsp; B<textarea rows="7" maxlength="150000" id="l-raw" placeholder="10 11&#10;12 12&#10;15 14">${esc(valores)}</textarea></label><div class="l-row"><button class="primary" data-calc8>${t('Calcular', 'Calculate', 'Calcular')}</button><button class="ghost" data-sample>${t('Ejemplo simulado', 'Simulated example', 'Exemplo simulado')}</button><button class="plain8" data-clear8>${t('Vaciar', 'Clear', 'Limpar')}</button></div></div><div id="l-ba" class="paper8" aria-live="polite">${valores ? analisis() : t('Los resultados aparecerán aquí.', 'Results will appear here.', 'Os resultados aparecerão aqui.')}</div></div>
 <p class="warn8">${t('Análisis descriptivo para pares independientes y diferencias aproximadamente normales con varianza estable. Sin intervalos de confianza ni ajuste por medidas repetidas. Tres pares permiten ilustrar la fórmula, no demostrar validez. Los datos se mantienen en memoria.', 'Descriptive analysis assumes independent pairs and roughly normal differences with stable variance. No confidence intervals or adjustment for repeats. Three pairs illustrate the formula only. Data remain in memory.', 'Análise descritiva para pares independentes e diferenças aproximadamente normais com variância estável. Sem intervalos de confiança ou ajuste para repetições. Três pares apenas ilustram a fórmula. Dados em memória.')}</p></div>`;
}
function validar() {
  const op = [
    t('Revisión del tiburón', 'Shark review', 'Revisão do tubarão'),
    t('Comparar mediciones', 'Compare measurements', 'Comparar medidas'),
    t('Estudio con tres grupos', 'Three-group study', 'Estudo de três grupos'),
  ];
  return (
    titulo(
      7,
      animalNames()[7],
      names()[4],
      t(
        'Busca objeciones, analiza datos pareados o prepara una evaluación independiente del atlas.',
        'Find objections, analyze paired data or plan an independent atlas evaluation.',
        'Investigue objeções, analise dados pareados ou prepare uma avaliação independente.',
      ),
    ) +
    `<div class="l-seg l-val">${botones(op, modoVal, 'validation')}</div>` +
    [revision, pares, estudio][modoVal]()
  );
}
