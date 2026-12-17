// Galería técnica. Simula señales para explicar geometría y transducción.
const familias81 = {
  fuerza: 'kistler amti bertec forcedecks hawkin lowcostfp',
  video: 'kinovea slowmophone vicon opencap blazepose',
  vuelo: 'myjump optojump harrismat',
  plantar: 'fscan velostat emed',
  traccion: 'nordbord',
  pulso: 'polarh10',
};
const familia81 = Object.fromEntries(
  Object.entries(familias81).flatMap(([f, s]) => s.split(' ').map((id) => [id, f])),
);
const link81 = (url, txt) =>
  `<a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(txt)} →</a>`;
const pub81 = (id) => link81('https://pubmed.ncbi.nlm.nih.gov/' + id + '/', 'PMID ' + id);
const fichas81 = {
  fuerza: [
    'Las cargas se transmiten por la cubierta hasta los sensores. La suma de las cuatro reacciones verticales da Fz y su distribución permite situar el centro de presión (CoP).',
    'En deporte, impulso y fases del salto. En clínica, reparto de carga y oscilación postural con equipos aptos para fuerzas estáticas.',
    'Comprueba el cero, la deriva, la frecuencia de muestreo y el error con masas conocidas en distintos puntos. El ICC depende de la tarea y del procesamiento. No se dispone aquí de una precisión transferible a todos los modelos.',
    'El fabricante de la plataforma histórica no aporta en esta ficha una tarifa actual. Para comparar, Vernier FP-BTA cuesta 600 USD y especifica resolución típica de 1 N o 0,3 N según rango. Son datos de otro instrumento y la resolución no garantiza exactitud. ' +
      link81('https://www.vernier.com/product/force-plate/', 'Vernier'),
    'Vídeo o barreras ópticas para estimar tiempo de vuelo. Para conservar la variable fuerza, compara una placa de carga calibrada. Los ensayos con personas requieren un diseño mecánico certificado.',
    ['lowcostfp', 'kistler', 'amti', 'optojump', 'kinovea'],
  ],
  video: [
    'A partir de fotogramas con tiempo conocido se marcan puntos anatómicos. El ángulo entre segmentos se obtiene de sus coordenadas. Para distancias se necesita además una escala en el mismo plano.',
    'En deporte, cinemática de salto o carrera. En clínica, seguimiento de la amplitud articular en tareas estandarizadas.',
    'El encuadre oblicuo, las oclusiones y la selección de fotograma introducen error. La proyección lateral pierde el movimiento fuera de plano.',
    'Kinovea tiene licencia gratuita (0 USD). Presupuesta cámara, soporte, ordenador y tiempo del evaluador por separado. ' +
      link81('https://www.kinovea.org/', 'Kinovea'),
    'Una cámara perpendicular y marcado manual permiten estudiar un plano. Para reconstruir 3D hacen falta vistas sincronizadas y calibradas.',
    ['kinovea', 'slowmophone', 'opencap', 'vicon', 'blazepose'],
  ],
  vuelo: [
    'El vídeo o la interrupción de haces delimitan el intervalo entre despegue y aterrizaje. La altura de vuelo estimada es g·t²/8 si el centro de masa está a igual altura en ambos instantes.',
    'En deporte, seguimiento de saltos repetidos. En rehabilitación, evaluación funcional de salto con autorización profesional.',
    'En la evaluación de OptoJump frente a plataforma el sesgo de altura fue −1,06 cm y la fiabilidad test-retest dio ICC de 0,982 a 0,989. ' +
      pub81(20647944) +
      ' Para My Jump 2, otro estudio obtuvo ICC > 0,89. ' +
      pub81(32466091) +
      ' Versiones y protocolos importan.',
    'Solicita precios por versión y país. Para análisis manual se puede usar la licencia gratuita de ' +
      link81('https://www.kinovea.org/', 'Kinovea') +
      '.',
    'Elige vídeo a alta frecuencia para revisar fotogramas. Si interesa el impulso, conserva una plataforma de fuerzas.',
    ['myjump', 'optojump', 'kinovea', 'kistler'],
  ],
  plantar: [
    'Una matriz de celdas convierte compresión en señal eléctrica. Cada celda se calibra para obtener presión por región y su evolución temporal.',
    'En deporte, distribución de apoyos al correr. En clínica, seguimiento de zonas de sobrecarga por personal capacitado.',
    'La histéresis, la curvatura y el calzado cambian la lectura. La repetibilidad de emed y MatScan en plataforma no se puede extrapolar a una plantilla. ' +
      pub81(23454044),
    'El equipo completo requiere cotización. Como componentes, una lámina de Velostat figura a 4,95 USD (sin existencias al consultar) y un FSR de 0,5 pulgadas a 10,95 USD. ' +
      link81('https://www.adafruit.com/product/1361', 'Adafruit') +
      ' · ' +
      link81('https://www.sparkfun.com/force-sensitive-resistor-0-5.html', 'SparkFun'),
    'Prototipa zonas de contacto sobre banco con Velostat. Para intercambiar plantillas evalúa error regional frente a presiones conocidas y deriva con carga sostenida.',
    ['velostat', 'fscan', 'emed', 'lowcostfp'],
  ],
  traccion: [
    'Celdas de carga en los apoyos del tobillo detectan fuerza de tracción durante el ejercicio nórdico. Para un momento de fuerza hace falta el brazo de palanca perpendicular.',
    'En deporte, evolución de la fuerza excéntrica. En clínica, seguimiento supervisado de la recuperación de fuerza.',
    'El dispositivo estudiado por Opar y colaboradores obtuvo ICC de 0,83 a 0,90 y error típico de 21,7 a 27,5 N. ' +
      pub81(23886674) +
      ' Distingue la fuerza medida de una predicción de lesión.',
    'El dispositivo comercial requiere cotización. Una celda TAS606 de 50 kg figura a 99,95 USD, sin estructura ni adquisición. Referencia de componente para banco. ' +
      link81('https://www.sparkfun.com/load-cell-50kg-disc-tas606.html', 'SparkFun'),
    'El vídeo lateral permite estudiar el ángulo de pérdida de control. Para medir newtons se necesita un transductor calibrado.',
    ['kinovea', 'slowmophone', 'bahr2016'],
  ],
  pulso: [
    'Electrodos torácicos registran actividad eléctrica. A partir del tiempo entre latidos se calcula la frecuencia cardiaca y, con control de artefactos, la variabilidad.',
    'En deporte, respuesta al esfuerzo. En clínica, seguimiento en ejercicio bajo supervisión profesional. El diagnóstico requiere instrumentación clínica.',
    'El contacto, el sudor y la detección errónea de latidos afectan los intervalos. Evalúa los latidos frente a ECG sincronizado en la población y las intensidades de interés.',
    'El sensor H10 figura a 104,95 USD en la tienda estadounidense. ' +
      link81('https://www.polar.com/us-en/sensors/h10-heart-rate-sensor', 'Polar'),
    'El pulso manual sirve para una media en reposo. El sensor óptico requiere comprobar el error durante movimiento antes de sustituir la banda.',
    ['polarppg', 'holter', 'ecgwatch'],
  ],
};
const ejes81 = `<defs><pattern id="ret81" width="21" height="21" patternUnits="userSpaceOnUse"><path d="M21 0H0V21" fill="none" stroke="#529496" stroke-opacity=".24"/></pattern></defs><rect width="560" height="342" fill="#06253a"/><rect width="560" height="342" fill="url(#ret81)"/>`;
const rot81 = (x, y, s, c = '#acede9', size = 15) =>
  `<text x="${x}" y="${y}" fill="${c}" font-family="system-ui,sans-serif" font-size="${size}">${esc(String(s))}</text>`;
function fuerza81(ang, altura, pos) {
  const r = (ang * Math.PI) / 180,
    c = Math.cos(r),
    s = Math.sin(r),
    h = altura * 0.74;
  const p = (x, y, z) => [250 + x * c - y * s, 230 + (x * s + y * c) * 0.408 - z];
  const pol = (arr, col, borde = '#90dbdc') =>
    `<polygon points="${arr.map((v) => p(...v).join(',')).join(' ')}" fill="${col}" stroke="${borde}" stroke-width="1.1" stroke-linejoin="round"/>`;
  function caja(x, y, z, l, w, d, colors) {
    const a = [
      [x - l, y - w],
      [x + l, y - w],
      [x + l, y + w],
      [x - l, y + w],
    ];
    const nivel = (z0) => a.map((pt) => [...pt, z0]);
    const b = nivel(z),
      t = nivel(z + d);
    return (
      [0, 1, 2, 3]
        .sort((i, j) => {
          const py = (k) => p(...a[k], 0)[1] + p(...a[(k + 1) % 4], 0)[1];
          return py(i) - py(j);
        })
        .map((i) => {
          const j = (i + 1) % 4;
          return pol([b[i], b[j], t[j], t[i]], colors[i % 2]);
        })
        .join('') + pol(t, colors[2])
    );
  }
  const posX = pos * 1.12,
    F = 700;
  let img = caja(0, 0, 0, 145, 96, 13, ['#33546b', '#142e48', '#407389']);
  const top = 47 + h;
  const apoyos = [
    [-112, -65],
    [112, -65],
    [-112, 65],
    [112, 65],
  ].sort((a, b) => p(...a, 0)[1] - p(...b, 0)[1]);
  for (const [x, y] of apoyos) {
    const rep = (x > 0 ? 100 + pos : 100 - pos) / 200;
    const [xx, yy] = p(x, y, 20 + h / 2);
    img +=
      caja(x, y, 13, 22, 20, 6, ['#123d56', '#2c6379', '#6ba9ad']) +
      caja(x, y, 19 + h * 0.5, 15, 14, 19, ['#b46025', '#da852a', '#ffe388']) +
      rot81(xx - 24, yy + 15, Number(((rep * F) / 2).toFixed(2)) + ' N', '#fff1be', 13);
  }
  img += caja(0, 0, top, 146, 97, 11, ['#418f93', '#49aca9', '#87dfd9']);
  const [x, y] = p(posX, 0, top + 11);
  img += `<path d="M${p(-115, 0, top + 11)} L${p(115, 0, top + 11)} M${p(0, -80, top + 11)} L${p(0, 80, top + 11)}" stroke="#154757" fill="none" stroke-dasharray="5 4"/><ellipse cx="${x}" cy="${y}" rx="12" ry="5" fill="#ff9a20" stroke="#522a10"/><path d="M${x} ${y - 60}v46" stroke="#ffe397" stroke-width="5"/><path d="M${x - 9} ${y - 19}h18l-9 16Z" fill="#ffe397"/>`;
  return (
    img +
    rot81(18, 30, 'Fz   700 N', '#fff0ab', 20) +
    rot81(18, 52, 'CoP   ' + (pos > 0 ? '+' : '') + pos + ' %') +
    rot81(416, 90, '01   Cubierta') +
    rot81(416, 183, '02   Sensores', '#ffcf79') +
    rot81(416, 256, '03   Base') +
    rot81(18, 326, 'Carga estática · Eje mediolateral', '#e1ffff', 14)
  );
}
function gesto81(ang = 42) {
  return (
    `<path d="M60 278H495M230 55V255" stroke="#78bbc1" stroke-dasharray="6 4"/><path d="M113 223L105 258H230" stroke="#51aeae" stroke-linecap="round" stroke-linejoin="round" stroke-width="29" fill="none"/><path d="M102 276H248" stroke="#f9ca74" stroke-width="6"/><g transform="rotate(${ang} 230 255)"><path d="M230 254L230 176" stroke="#78c8c1" stroke-width="34" stroke-linecap="round"/><path d="M209 182Q207 134 202 100Q230 87 254 99L249 183Z" fill="#158d92"/><path d="M230 107L255 151L266 115" stroke="#9addd6" stroke-width="16" stroke-linejoin="round" stroke-linecap="round" fill="none"/><path d="M230 98V85" stroke="#98d4d6" stroke-width="18"/><circle cx="230" cy="68" r="22" fill="#b4e3d9"/><path d="M248 62l10 10h-11" fill="#b4e3d9"/><path d="M230 254V86" stroke="#fff4c9" stroke-width="2"/>${[254, 173, 106].map((y) => `<circle cx="230" cy="${y}" r="5.4" fill="#ffc061" stroke="#253f4b" stroke-width="2"/>`).join('')}</g><path d="M230 194A61 61 0 0 1 ${230 + 61 * Math.sin((ang * Math.PI) / 180)} ${255 - 61 * Math.cos((ang * Math.PI) / 180)}" stroke="#ffbd62" fill="none" stroke-width="3"/>` +
    rot81(21, 36, 'θ   ' + ang + '°', '#ffe08b', 25) +
    rot81(21, 59, 'Desde la vertical') +
    rot81(45, 306, 'Tobillo') +
    rot81(195, 306, 'Rodilla') +
    rot81(369, 306, 'Vista lateral')
  );
}
function traza81(f, a) {
  if (f === 'video') return gesto81(a);
  if (f === 'pulso') {
    const sep = (125 * 80) / a;
    return (
      `<path d="M30 175${Array.from({ length: Math.floor(490 / sep) }, (_, j) => `l${sep * 0.2} 0q${sep * 0.08} -20 ${sep * 0.14} 0l${sep * 0.04} 9 ${sep * 0.06} -94 ${sep * 0.05} 110 ${sep * 0.04} -25q${sep * 0.16} -48 ${sep * 0.29} 0h${sep * 0.18}`).join('')}" stroke="#8ef5ce" stroke-width="3" fill="none"/>` +
      rot81(24, 42, a + ' lpm', '#ffc779', 22) +
      rot81(24, 306, 'Intervalo R–R    ' + Math.round(60000 / a) + ' ms')
    );
  }
  if (f === 'vuelo') {
    const h = (9.81 * (a / 1000) ** 2) / 8;
    return (
      `<rect x="60" y="269" width="450" height="16" fill="#88d3db"/><path d="M80 257Q280 ${257 - h * 650} 480 257" stroke="#ffc96a" stroke-width="3" stroke-dasharray="6 4" fill="none"/><circle cx="280" cy="${257 - h * 325}" r="12" fill="#90f5da"/>` +
      rot81(24, 40, 'Tiempo de vuelo   ' + a + ' ms') +
      rot81(24, 68, 'Altura   ' + (h * 100).toFixed(1) + ' cm', '#ffe6a2', 22) +
      rot81(64, 310, 'Despegue') +
      rot81(402, 310, 'Aterrizaje')
    );
  }
  if (f === 'plantar') {
    return (
      `<path d="M196 296C120 214 199 190 161 136C94 37 287 -20 290 109C286 175 277 154 267 230Q258 322 196 296Z" fill="#12405b" stroke="#9defe5" stroke-width="2"/>${[
        [197, 64],
        [250, 61],
        [225, 111],
        [181, 103],
        [259, 107],
        [247, 161],
        [217, 203],
        [211, 245],
        [236, 256],
      ]
        .map(([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="${i === 5 ? 13 : 21}" fill="#{c}" stroke="#78d4cd" fill-opacity="${(i < 5 ? a : 100 - a) / 105 + 0.04}"/>`.replace(
            '#{c}',
            i < 5 ? '#ffbc65' : '#89fae4',
          ),
        )
        .join('')}` +
      rot81(331, 99, 'Antepié   ' + a + ' %', '#ffcb89', 18) +
      rot81(331, 249, 'Resto   ' + (100 - a) + ' %', '#97fbdf', 18)
    );
  }
  return (
    gesto81(39) +
    rot81(21, 110, a + ' N', '#f8c368', 19) +
    `<path d="M101 212V138m-8 12 8-14 8 14" stroke="#ffd37e" fill="none" stroke-width="4"/>` +
    rot81(346, 52, 'Brazo de 0,35 m') +
    rot81(346, 79, (a * 0.35).toFixed(1) + ' N·m', '#ffdf9b', 24)
  );
}
function simulador81(f) {
  const variables = {
    fuerza: [
      ['Girar', -65, 65, 27, '°'],
      ['Desmontar', 0, 100, 88, '%'],
      ['Mover la carga', -90, 90, 15, '%'],
    ],
    video: [['Inclinación del cuerpo', 0, 83, 38, '°']],
    traccion: [['Tracción perpendicular', 50, 400, 210, ' N']],
    vuelo: [['Duración del vuelo', 200, 750, 490, ' ms']],
    plantar: [['Carga en antepié', 5, 95, 65, '%']],
    pulso: [['Frecuencia cardiaca', 40, 190, 84, ' lpm']],
  }[f];
  return `<figure class="sim81" data-sim81="${f}"><svg viewBox="0 0 560 342" role="img" aria-label="Simulación didáctica de ${f}">${ejes81}${f === 'fuerza' ? fuerza81(27, 88, 15) : traza81(f, variables[0][3])}</svg>${f === 'fuerza' ? '<div id="reparto81" aria-live="polite">Izquierda 297,5 N · Derecha 402,5 N</div>' : ''}<figcaption>Modelo didáctico · Valores simulados${f === 'fuerza' ? ' · Geometría orientativa de cuatro apoyos' : f === 'video' ? ' · Ejemplo del ejercicio nórdico en 2D' : ''}</figcaption>${variables.map(([nom, min, max, v, u]) => `<label>${nom}<input data-unidad="${u}" type="range" min="${min}" max="${max}" value="${v}"><output>${v}${u}</output></label>`).join('')}</figure>`;
}
root.addEventListener('input', (e) => {
  const zona = e.target.closest('[data-sim81]');
  if (!zona) return;
  const f = zona.dataset.sim81,
    v = [...zona.querySelectorAll('input')].map((r) => +r.value);
  e.target.nextElementSibling.textContent = e.target.value + e.target.dataset.unidad;
  if (f === 'fuerza')
    $('#reparto81').textContent =
      'Izquierda ' +
      (350 - v[2] * 3.5).toLocaleString('es-ES') +
      ' N · Derecha ' +
      (350 + v[2] * 3.5).toLocaleString('es-ES') +
      ' N';
  zona.querySelector('svg').innerHTML = ejes81 + (f === 'fuerza' ? fuerza81(...v) : traza81(f, v[0]));
});
function perfil81(n) {
  const f = familia81[n.id];
  if (!f) return '';
  let [pr, uso, err, cost, alt, ids] = fichas81[f];
  if (n.id === 'amti') pr = 'Una galga cambia su resistencia al deformarse. ' + pr;
  if (n.id === 'kistler')
    pr =
      'El cristal piezoeléctrico produce carga eléctrica al recibir fuerza. ' +
      pr +
      ' Comprueba la deriva del amplificador para medidas prolongadas.';
  if (n.id === 'kinovea')
    err +=
      ' En 336 saltos de 112 adultos sanos, un protocolo con móvil y Kinovea obtuvo una diferencia de −0,22 ± 1,15 cm, ICC de 0,985 y error estándar de 0,81 cm frente a captura de movimiento. ' +
      pub81(32822710) +
      ' Esos resultados corresponden a la altura de salto.';
  if (n.id === 'opencap')
    pr =
      'OpenCap combina dos o más vistas de teléfonos con estimación de pose y modelado musculoesquelético. ' +
      pub81(37856442) +
      ' El ejemplo interactivo aísla una sola vista.';
  if (n.id === 'vicon')
    pr =
      'El sistema óptico reconstruye puntos por triangulación entre cámaras. El ejemplo muestra la proyección de una vista.';
  return `<div class="lectura81"><span class="meta">Instrumentación · Guía del método</span>${[
    ['Principio físico y variables', pr],
    ['Deporte y clínica', uso],
    ['Precisión, validez y límites', err],
    ['Coste de referencia', cost],
    ['Alternativas y sustitución', alt],
  ]
    .map(([tit, txt]) => `<h4>${tit}</h4><p>${txt}</p>`)
    .join('')}<div class="l-row">${ids
    .filter((id) => id !== n.id && index[id])
    .map(
      (id) => `<button class="chip8" data-pair="${n.id},${id}">Comparar con ${esc(index[id].name)}</button>`,
    )
    .join(
      '',
    )}</div><small>Precios web en USD consultados en diciembre de 2026. Comprueba la cotización local, impuestos, accesorios y envío.</small></div>`;
}
function historia81(n, otros) {
  const nodos = ordenada(otros.filter((x) => x.year < n.year))
    .slice(0, 2)
    .reverse()
    .concat(
      n,
      ordenada(otros.filter((x) => x.year >= n.year))
        .reverse()
        .slice(0, 3),
    );
  return `<h4>Evolución · Registros conectados</h4><div class="hist81">${nodos.map((x) => `<button data-node="${x.id}" ${x === n ? 'disabled' : ''}><b>${fmt(x.year, x.approx)}</b> ${esc(x.name)}</button>`).join('')}</div>${otros.length ? '' : '<small>Sin otros registros conectados directamente.</small>'}`;
}
function atajos81() {
  return `<div class="l-row accesos81"><button data-atajo81="kistler">Desmontar la plataforma de fuerzas →</button><button data-atajo81="kinovea">Medir un ángulo con Kinovea →</button><button data-atajo81="nordbord">Explorar la fuerza excéntrica →</button><button data-zonaver="0">Seis oportunidades →</button></div>`;
}
