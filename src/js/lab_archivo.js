let archivo = leer('proyectos', []);
if (!Array.isArray(archivo)) archivo = [];
function sanear(v) {
  if (
    !v ||
    !clean(v.m, 800) ||
    (v.tope !== '' && numero(v.tope) === null) ||
    !['auto', ...Object.keys(guias)].includes(v.campo) ||
    ![0, 1, 2].includes(v.ruta)
  )
    throw Error('Formato');
  const a = perfil0();
  a.m = clean(v.m, 800);
  a.tope = clean(v.tope, 11);
  a.campo = v.campo;
  a.ruta = v.ruta;
  for (const k of ['ancla', 'segunda'])
    if (typeof v[k] === 'string' && Object.hasOwn(index, v[k])) a[k] = v[k];
  for (const k of ['var', 'patron', 'nota']) a[k] = clean(v[k], k === 'nota' ? 1200 : 150);
  for (const [k, c] of Object.entries(v.costes || {}).slice(0, 90))
    if (/^[A-Za-z0-9_/.-]+\/\d+$/.test(k) && numero(c) !== null) a.costes[k] = c;
  for (const [k, c] of Object.entries(v.examen || {}).slice(0, 15))
    if (/^\d+$/.test(k)) a.examen[k] = clean(c, 600);
  a.proyecto = true;
  return a;
}
function guardar8() {
  const x = generar();
  const id = Date.now().toString(36);
  const v = { id, fecha: new Date().toISOString(), titulo: x.titulo, proyecto: sanear(proyecto) };
  const lista = [v, ...archivo];
  if (!guardar('proyectos', lista)) {
    avisar(
      t(
        'No hay espacio. Descarga el JSON.',
        'Storage unavailable. Download JSON.',
        'Sem espaço. Baixe o JSON.',
      ),
    );
    return;
  }
  archivo = lista;
  proyectosLabel();
  avisar(t('Guardado en este navegador.', 'Saved in this browser.', 'Salvo neste navegador.'));
}
function archivos() {
  return (
    titulo(
      8,
      animalNames()[8],
      t('Mis proyectos', 'My projects', 'Meus projetos'),
      t(
        'Las copias se guardan en este navegador. Descarga el JSON para trasladarlas a otro equipo.',
        'Copies are saved locally. Export JSON to move projects to another device.',
        'Cópias salvas no navegador. Baixe o JSON para levar a outro dispositivo.',
      ),
    ) +
    `<div class="lblock"><div class="l-row"><label class="ghost" id="l-load">${t('Importar proyecto JSON', 'Import JSON project', 'Importar projeto JSON')}<input id="l-upload" type="file" accept="application/json,.json"></label>${go(3, names()[3], 'primary')}</div>
 ${archivo.map((v, i) => `<article class="l-archivo"><span class="meta">${esc(v.fecha?.slice(0, 10))} · ${esc(v.titulo)}</span><p>${esc(v.proyecto?.m)}</p><button class="plain8" data-recover="${i}">${t('Recuperar', 'Open', 'Abrir')} →</button><button class="plain8 del" data-forget="${i}">${t('Eliminar', 'Remove', 'Excluir')}</button></article>`).join('') || `<p>${t('Todavía no hay proyectos guardados.', 'No saved projects yet.', 'Ainda não há projetos salvos.')}</p>`}</div>`
  );
}
function dossier(formato) {
  const x = generar(),
    c = coste(x),
    p = sanear(proyecto);
  const fuentes = (ns) =>
    ns.length
      ? ns.map((n) => [n.id, n.name, n.year, n.ev, n.ref || n.desc, n.link].filter(Boolean).join(' · '))
      : [t('Sin coincidencias', 'No matches', 'Sem resultados')];
  const secciones = [
    [t('Problema', 'Problem', 'Problema'), [p.m, infoDoc()]],
    [t('Hipótesis', 'Hypothesis', 'Hipótese'), [x.hip, x.hip2]],
    [
      t('Arquitectura', 'Architecture', 'Arquitetura'),
      [
        x.datos + ' → ' + x.principales.map((n) => n.name).join(' + ') + ' → ' + x.variable,
        x.ruta,
        p.nota || pendientes(),
      ],
    ],
    [
      t('Tres alternativas', 'Three designs', 'Três alternativas'),
      modos().map(
        (s, i) =>
          (i === p.ruta ? '✓ ' : '') +
          s +
          ' · ' +
          guia()[4]
            [i].map((k) => index[k].name)
            .join(' + ') +
          '. ' +
          receta8(actual(), i),
      ),
    ],
    [
      t('Presupuesto declarado', 'Declared budget', 'Orçamento declarado'),
      [
        ...x.elementos.map(
          (s, i) => s + ' · ' + (numero(x.cifras[i]) === null ? pendientes() : money(numero(x.cifras[i]))),
        ),
        c.resumen,
      ],
    ],
    [
      t('Objeciones y respuestas', 'Objections and responses', 'Objeções e respostas'),
      x.alertas.map(([a, b], i) => a + ' · ' + b + ' / ' + (p.examen[i] || pendientes())),
    ],
    [t('Protocolo propuesto', 'Proposed protocol', 'Protocolo proposto'), x.protocolo],
    [
      t('Hoja de ruta', 'Roadmap', 'Roteiro'),
      [
        t(
          'Concepto → prueba de banco → piloto aprobado → validación externa. Avanzar solo si se cumple el margen predefinido y se documentan riesgos y costes.',
          'Concept → bench test → approved pilot → external validation. Advance only within preset limits with risks and costs documented.',
          'Conceito → bancada → piloto aprovado → validação externa. Avance apenas dentro da margem definida e documente riscos e custos.',
        ),
      ],
    ],
    ...trl81(x),
    [t('Componentes', 'Inputs', 'Componentes'), fuentes(x.principales)],
    [metodoTit(), fuentes(x.metodos)],
    [t('Evidencia temática', 'Thematic evidence', 'Evidência temática'), fuentes(x.evidencias)],
    [t('Artículos por coincidencia de texto', 'Papers by keyword', 'Artigos por texto'), fuentes(x.papers)],
    [t('Patentes relacionadas', 'Related patents', 'Patentes relacionadas'), [avisoPat(), ...fuentes(x.pat)]],
  ];
  const sello = 'OCÉANO 8.1 · LCM / UPC · ' + new Date().toISOString().slice(0, 10);
  const nom = 'Oceano8-' + actual() + '-' + (proyecto.ruta + 1) + '.' + formato;
  if (formato === 'json')
    return descarga(
      nom,
      JSON.stringify({ version: '8.1', proyecto: p, sello, titulo: x.titulo, secciones }, null, 2),
      'application/json',
    );
  if (formato === 'html')
    return descarga(
      nom,
      `<!doctype html><html lang="${idiomas[lang]}"><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><title>${esc(x.titulo)}</title><style>body{max-width:52rem;margin:4vw auto;font:16px/1.45 system-ui;color:#112c42;padding:1.6rem;overflow-wrap:anywhere}header,h2{color:#0937a1;border-bottom:1px solid;padding-bottom:.55rem}h2{font-size:1.15rem;break-after:avoid}li{margin:.5rem 0;break-inside:avoid}.chain8{display:flex;gap:1rem;flex-wrap:wrap}.chain8 div{flex:1 1 10rem;padding:.8rem;border:1px solid}.chain8 span{display:block;color:#004f74;font-size:.84rem}small{display:block;margin:2rem 0} @media print{body{font-size:10pt;padding:0;margin:0}}</style><header>${sello}</header><h1>${esc(x.titulo)}</h1>${blueprint(x)}${esquema81(x)}${secciones.map(([head, items]) => `<h2>${esc(head)}</h2><ul>${items.map((s) => `<li>${esc(s).replace(/https:\/\/(?:pubmed\.ncbi\.nlm\.nih\.gov\/\d+|www\.kinovea\.org)\//g, (u) => '<a href="' + u + '">' + u + '</a>')}</li>`).join('')}</ul>`).join('')}<small>Sergio David Bravo Cucci · Laboratorio de Ciencias del Movimiento · UPC · Lima</small></html>`,
      'text/html',
    );
  const safe = (s) =>
    String(s)
      .replace(/[\\<>\[\]\x60*_]/g, '\\$&')
      .replace(/\n/g, ' ');
  descarga(
    nom,
    '# ' +
      safe(x.titulo) +
      '\n\n' +
      sello +
      '\n\n' +
      secciones
        .map(([title, items]) => '## ' + title + '\n\n' + items.map((s) => '- ' + safe(s)).join('\n'))
        .join('\n\n'),
    'text/markdown',
  );
}
