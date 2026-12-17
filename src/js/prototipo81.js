// El pulpo explica cómo se formó la propuesta, sin simular búsquedas externas.
const pasos81 = [
  'Exploración',
  'Combinación',
  'Fundamentación',
  'Originalidad',
  'Factibilidad',
  'Diseño',
  'Validación',
  'Desarrollo',
];
let pasoPulpo81 = 0;
const evidenciaN81 = [
  [
    'Nordic Angle frente a análisis 2D. Diferencia media de 0,4 ± 2,1° y límites de acuerdo de −3,9 a 4,6°. La correlación de rangos fue 0,75 con p = 0,052. El estudio evaluó el ángulo en su propio protocolo.',
    37547835,
  ],
  [
    'DrGoniometer en 50 grabaciones evaluadas por cuatro personas. ICC entre evaluadores de 0,82 (IC 95 % de 0,74 a 0,89), error estándar de 2° y cambio mínimo detectable de 5,5°. Hay que estimar esos parámetros de nuevo con jóvenes y con el software elegido.',
    32371847,
  ],
  [
    'Opar y colaboradores midieron fuerza excéntrica con celdas de carga. Su error típico, de 21,7 a 27,5 N, se refiere a la fuerza.',
    23886674,
  ],
  [
    'Bahr examina los límites de usar una prueba de cribado para anticipar lesiones individuales. Estudiar el acuerdo de una medida angular es una pregunta distinta.',
    27095747,
  ],
];
const presupuestoN81 = [
  'Escenario condicional de banco, sin incluir todavía participantes. Si se dispone de móvil y ordenador, su coste incremental puede ser 0 USD. La licencia de Kinovea es gratuita. https://www.kinovea.org/',
  'Una posible asignación de topes, pendiente de cotizaciones, reserva 20 USD al soporte de cámara, 5 a la referencia vertical y 10 a materiales de calibración. Son 35 USD de planificación. Con un límite estricto de 100 USD quedan menos de 65 USD para otros gastos.',
  'Verifica aparte la disponibilidad de captura 3D, personal, instalación segura y revisión ética. Si no se pueden cubrir, limita el alcance a un banco angular o a grabaciones autorizadas. El coste del estudio completo está sin confirmar.',
];
const avance81 = (x) => [
  'TRL 2 de 9 propuesto · Concepto formulado. La combinación de ' +
    x.principales.map((n) => n.name).join(' y ') +
    ' sigue siendo una hipótesis de diseño.',
  'Hacia TRL 3 · Demuestra en banco la cadena de medición de ' +
    x.variable +
    '. Publica las pruebas fallidas y conserva un juego de señales de control con valor conocido.',
  'Hacia TRL 4 · Integra componentes y versiones, repite el ensayo en laboratorio contra ' +
    x.patron +
    ' y comprueba el margen preespecificado. Si se rebasa, vuelve a calibrar y repite con datos nuevos.',
  'Hacia TRL 5 · Evalúa con equipos y personal independientes en el entorno previsto tras las aprobaciones pertinentes. Documenta repetibilidad, pérdidas, coste por medida y tiempo de montaje. Esta hoja de ruta no certifica madurez tecnológica.',
];
function criticar81(fecha, r, alertas, protocolo, pat, variable) {
  if (fecha === 'nordico') {
    alertas.push(
      [
        'Antecedentes directos',
        'Nordic Angle (PMID 37547835) y DrGoniometer (PMID 32371847) ya estimaron ángulos con teléfono. ¿Qué aporta tu método a la definición del evento, el cegamiento o la medición de error en juveniles?',
      ],
      [
        'Punto de fallo',
        [
          'Dos evaluadores pueden marcar fotogramas diferentes. Conserva sus lecturas independientes y recalcula el resultado desplazando un fotograma el evento.',
          'El algoritmo puede perder cadera y hombro durante la caída. Define el umbral de visibilidad y cuenta los intentos no medibles por jugador y cámara.',
          'La deriva del sensor y la desincronización pueden ocultar diferencias. Registra el desfase antes y después de cada serie y repite la postura de referencia.',
        ][r],
      ],
      [
        'Alcance del presupuesto',
        r === 0
          ? '¿Existe un convenio de préstamo para la captura óptica y el tiempo de laboratorio? Sin él, separa la prueba de banco de la validación.'
          : 'Cotiza el equipo adicional y documenta su disponibilidad. Explica qué parte de esta vía se puede hacer solo con un teléfono.',
      ],
    );
    protocolo.push(
      'Antes de incluir deportistas, usa grabaciones autorizadas o una plantilla angular de referencia. Registra grados, orientación frontal del plano, vertical de calibración y tasa de cuadros efectiva. Comprueba ángulos conocidos en todo el rango.',
      'Predefine qué cambio observable marca la pérdida de control. Dos jueces cegados a la referencia elegirán de forma independiente el fotograma. Cuantifica discrepancias de tiempo y el efecto de inclinar la cadera. Identifica cada ensayo mediante un código.',
      'Para un estudio autorizado con menores se requieren consentimiento del representante, asentimiento, supervisión profesional y criterios de interrupción. Minimiza el vídeo identificable y fija su eliminación. No selecciones ni excluyas jugadores a partir del ángulo.',
      'Para investigar riesgo de lesión se necesitaría otra fase prospectiva, con horas de exposición, definición de lesión confirmada, seguimiento de pérdidas, suficientes eventos, calibración y validación externa.',
    );
  }
  if (pat.length)
    alertas.push([
      'Antecedente técnico candidato',
      'Examina las reivindicaciones de ' +
        pat[0].name +
        ' y compara sus elementos con la propuesta. Distingue coincidencia de componente, finalidad y método. Registra también las diferencias.',
    ]);
  alertas.push([
    'Criterio de abandono',
    'Fija el error máximo aceptable para ' +
      variable +
      ' antes de recoger datos. ¿Qué decisión tomarás si los límites de concordancia superan ese margen?',
  ]);
}
function esquema81(x) {
  const dom = actual(),
    r = proyecto.ruta;
  const fam = { salto: 'vuelo', carga: 'pulso', plantar: 'plantar', tecnica: 'video' }[dom];
  const id = dom === 'nordico';
  const cab = id
    ? ['Marcado manual / 2D', 'Puntos automáticos / 2D', 'Sensor inercial / 3D'][r]
    : 'Esquema de la señal';
  const dibujo = id
    ? gesto81(37) +
      `<path d="M51 124h67v35H51z" fill="#71ccc7" stroke="#b6ffef"/><rect x="60" y="129" width="48" height="25" rx="2" fill="#0c4058"/><circle cx="112" cy="142" r="2" fill="white"/><path d="M80 160l-18 41m18-41 21 41m-21-41v41" stroke="#51a9a6" fill="none" stroke-width="4"/><path d="M119 142L273 103M119 142L225 255" stroke="#94e6db" stroke-dasharray="3 5"/>` +
      rot81(21, 114, r === 2 ? 'Óptica' : 'Móvil') +
      rot81(282, 39, cab, '#ffdf90', 16) +
      rot81(286, 64, 'Hombro · cadera · rodilla', '#acede9', 15) +
      (r === 1
        ? `<path d="M227 258L279 190 317 139" fill="none" stroke="#01ff9c" stroke-width="4"/>`
        : r === 2
          ? `<rect x="284" y="159" width="28" height="16" rx="3" fill="#d76a43" stroke="white" transform="rotate(37 298 167)"/>`
          : '')
    : fam
      ? traza81(fam, { vuelo: 495, pulso: 95, plantar: 68, video: 27 }[fam])
      : `<path d="M75 237C122 198 160 212 200 136S314 125 350 159S430 164 482 88" fill="none" stroke="#8dfbe2" stroke-width="3" stroke-dasharray="8 5"/>${[
          [75, 237],
          [200, 136],
          [350, 159],
          [482, 88],
        ]
          .map(
            ([a, b], i) =>
              `<circle cx="${a}" cy="${b}" r="13" fill="#ffc361"/>` +
              rot81(a - 35, b + 39, ['Registro', 'Control', 'Análisis', 'Contraste'][i]),
          )
          .join('')}`;
  return `<figure class="dibujo81" style="margin:0;break-inside:avoid"><svg viewBox="0 0 560 342" role="img" aria-label="Diseño conceptual del registro" style="display:block;width:100%;max-width:560px;height:auto">${ejes81}${dibujo}</svg><figcaption>Esquema conceptual · Datos simulados · ${esc(modos()[r])}</figcaption></figure>`;
}
function lecturaN81() {
  return `<ol class="lectN81">${evidenciaN81.map(([s, p]) => `<li>${s} ${pub81(p)}</li>`).join('')}</ol>`;
}
function trl81(x) {
  const n = actual() === 'nordico';
  return [
    ...(n
      ? [
          [
            'Medición angular y riesgo · Lecturas seleccionadas',
            evidenciaN81.map(([s, p]) => s + ' https://pubmed.ncbi.nlm.nih.gov/' + p + '/'),
          ],
        ]
      : []),
    ...(n && proyecto.ruta === 0 && numero(proyecto.tope) === 100
      ? [['Plan de gastos para el banco · Supuestos', presupuestoN81]]
      : []),
    ['Madurez y pruebas de avance', avance81(x)],
  ];
}
function etapaContenido81(x, i) {
  const n = actual() === 'nordico',
    datos = x.principales;
  const pista = `<div class="graf81"><div class="lheroimg"></div><div class="red81"><span class="meta">Pulpo de diseño &nbsp; / &nbsp; Atlas local</span><h3>${esc(x.titulo)}</h3>${datos.map((v, j) => `<button style="--j:${j}" data-node="${v.id}">${esc(v.name)} →</button>`).join('')}<p>${x.metodos.length} lecturas del método · ${x.evidencias.length} documentos temáticos · ${x.pat.length} patentes candidatas</p></div></div>`;
  switch (i) {
    case 0:
      return (
        pista +
        `<p>El pulpo asocia la pregunta con una guía y busca en el atlas por palabras clave. Pulsa una tecnología para estudiarla o recorre las ocho etapas. Las lecturas se consultan localmente.</p>`
      );
    case 1:
      return `<h3>${esc(x.variable)}</h3>${blueprint(x)}<p>${esc(x.ruta)}</p><small>Elige otra de las tres alternativas de arriba para cambiar los componentes, el protocolo y el presupuesto.</small>`;
    case 2:
      return (
        (n ? lecturaN81() : '') +
        `<h4>Referencias del atlas</h4>${x.metodos.length ? lista(x.metodos) : 'Sin lecturas preseleccionadas. Revisa las coincidencias por tema.'}${x.evidencias.length ? biblio('Documentos temáticos', x.evidencias) : ''}`
      );
    case 3:
      return `<h4>Antecedentes que podrían limitar la novedad</h4>${n ? `<p>Nordic Angle y DrGoniometer ya estudiaron mediciones angulares por teléfono. Una contribución comprobable sería medir cómo influye el desacuerdo sobre el fotograma entre evaluadores de distintas sedes. ${pub81(37547835)} · ${pub81(32371847)}</p>` : ''}<p>${avisoPat()}</p>${x.pat.length ? lista(x.pat) : 'Sin coincidencias locales. Amplía la búsqueda por familias y reivindicaciones.'}<button class="ghost" data-step="4">Pedir la crítica del tiburón →</button>`;
    case 4:
      return `<h3 id="resumen81">${esc(coste(x).resumen)}</h3>${n && proyecto.ruta === 0 && numero(proyecto.tope) === 100 ? presupuestoN81.map((v) => `<p>${v}</p>`).join('') : `<p>${esc(x.elementos.join(' · '))}</p>`}<button class="primary" data-cotizar81>Completar presupuesto ↓</button>`;
    case 5:
      return `<div class="l-grid">${esquema81(x)}<div><h4>Montaje de la propuesta</h4><p>${esc(x.ruta)}</p><p>Contrastar con ${esc(x.patron)}.</p>${n ? '<p>Verifica la vertical y las marcas anatómicas en el plano lateral. Los 37° del dibujo son ilustrativos.</p>' : ''}</div></div>`;
    case 6:
      return `<ol>${x.protocolo.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><button class="ghost" data-step="4">Revisión y análisis de concordancia →</button>`;
    case 7:
      return `<ol>${avance81(x)
        .map((s) => `<li>${esc(s)}</li>`)
        .join('')}</ol><button class="primary" data-descargar81>Descargar expediente imprimible ↓</button>`;
  }
}
function ruta81(x) {
  return `<div class="ruta81"><div class="pasos81">${pasos81.map((s, i) => `<button data-etapa81="${i}" aria-pressed="${i === pasoPulpo81}"><i>0${i + 1}</i> ${s}</button>`).join('')}</div><div id="contenido81" aria-live="polite">${etapaContenido81(x, pasoPulpo81)}</div><div class="l-row split"><button class="ghost" data-descargar81>Expediente imprimible ↓</button><button class="primary" data-pasar81>${pasoPulpo81 === 7 ? 'Volver a explorar' : pasos81[pasoPulpo81 + 1]} →</button></div></div>`;
}
root.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.hasAttribute('data-cotizar81')) {
    $('[data-cost]').focus({ preventScroll: true });
    $('#l-total').parentElement.scrollIntoView({ block: 'start' });
  }
  if (b.hasAttribute('data-descargar81')) dossier('html');
  if (b.dataset.etapa81 != null || b.hasAttribute('data-pasar81')) {
    pasoPulpo81 = b.dataset.etapa81 != null ? +b.dataset.etapa81 : (pasoPulpo81 + 1) % 8;
    for (const v of panel.querySelectorAll('[data-etapa81]'))
      v.setAttribute('aria-pressed', +v.dataset.etapa81 === pasoPulpo81);
    $('#contenido81').innerHTML = etapaContenido81(generar(), pasoPulpo81);
    const img = $('#contenido81 .lheroimg');
    if (img) img.append($('#l-photo').content.cloneNode(true));
    $('[data-pasar81]').textContent =
      (pasoPulpo81 === 7 ? 'Volver a explorar' : pasos81[pasoPulpo81 + 1]) + ' →';
    $('.ruta81').scrollIntoView({ block: 'start' });
  }
});
