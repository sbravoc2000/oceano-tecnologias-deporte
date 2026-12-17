let zonaSeleccionada = -1;
const deportes81 = [
  ['Fútbol', /futbol|soccer/],
  ['Natación', /natacion|swim|nadador/],
  ['Remo', /\bremo\b|rowing/],
  ['Ciclismo', /ciclis|cycling/],
  ['Atletismo', /atletismo|track and field/],
  ['Voleibol', /voleibol|volleyball|voley/],
  ['Baloncesto', /baloncesto|basketball/],
  ['Tenis', /\btenis\b|\btennis\b/],
  ['Rugby', /rugby/],
  ['Esgrima', /esgrima|fencing/],
];
const disciplinas81 = deportes81
  .map(([deporte, re]) => ({ deporte, items: tecnologias.filter((n) => re.test(textos.get(n))) }))
  .sort((a, b) => a.items.length - b.items.length);
const cambios81 = D.edges.filter((e) => e.kind === 'Transferencia');
const menos81 = disciplinas81[0];
const territorial81 = tecnologias.filter((n) => n.pais);
const latinos81 = territorial81.filter(esLat);
const economicas81 = tecnologias.filter((n) => acceso(n) && ['im', 'ci', 'wb'].includes(n.area));
const planta81 = tecnologias.filter((n) => /plantar|insole|palmilha/.test(textos.get(n)));
const control81 = tecnologias.filter((n) => n.type === 'pr');
const sinDoc81 = control81.filter((n) => !docs.get(n.id).length);
const evaluadas81 = planta81.filter((n) =>
  /valid|fiabil|reliab|acuerdo|agreement|precision|compar/.test(textos.get(n)),
);
const zonas81 = [
  {
    nombre: 'Deportes poco representados',
    cifra: menos81.deporte + ' · ' + menos81.items.length + ' menciones',
    preg:
      '¿Qué métodos de vídeo permiten medir el tiempo de reacción en ' + menos81.deporte.toLowerCase() + '?',
    texto:
      'Se buscaron palabras de diez deportes en los nombres, referencias y descripciones de 1 587 registros. Una ficha puede aparecer en varias disciplinas. El orden mide la cobertura de esta colección.',
    filas: menos81.items,
    campo: 'carrera',
  },
  {
    nombre: 'Transferencias entre deportes',
    cifra: cambios81.length + ' conexiones de transferencia',
    preg: '¿Puede el seguimiento óptico empleado en tenis cronometrar cruces de línea en carreras cortas frente a fotocélulas?',
    texto:
      'Las conexiones incluyen pasos entre campos y también entre deportes. Sigue cada flecha para comprobar su origen. Un ejemplo documentado es el seguimiento de trayectorias desde el tenis al arbitraje automatizado en béisbol.',
    filas: [],
    campo: 'carrera',
  },
  {
    nombre: 'Reducir el coste',
    cifra: economicas81.length + ' pistas de acceso',
    preg: '¿Qué concordancia ofrece Kinovea con un teléfono ya disponible frente a una plataforma en el salto vertical?',
    texto:
      'En imagen, fuerza y dispositivos corporales se buscaron expresiones de bajo coste, celular, smartphone, software abierto y componentes accesibles. Como referencia comercial, la placa Vernier FP-BTA figura a 600 USD. Kinovea tiene licencia gratuita. El vídeo permite contrastar tiempos y deja sin medir la fuerza directa.',
    filas: unique([index.kistler, index.kinovea, index.lowcostfp, ...economicas81]),
    campo: 'salto',
  },
  {
    nombre: 'Variables por comprobar',
    cifra: evaluadas81.length + ' / ' + planta81.length + ' con indicios de evaluación',
    preg: '¿Mantiene una plantilla de presión plantar su calibración regional al cambiar de velocidad y calzado?',
    texto:
      'Se localizaron fichas de presión plantar y plantillas con las palabras plantar, insole y palmilha. Solo algunas mencionan validación, fiabilidad, acuerdo, precisión o comparación. Es necesario revisar si estudiaron histéresis, saturación y cambio de calzado.',
    filas: planta81,
    campo: 'plantar',
  },
  {
    nombre: 'Validación independiente',
    cifra: sinDoc81.length + ' / ' + control81.length + ' sin documento vinculado',
    preg: '¿Puede un equipo independiente reproducir la estimación de frecuencia cardiaca de un sensor comercial durante la carrera?',
    texto:
      'Se cuentan productos sin vínculo con los 150 documentos temáticos. El atlas no codifica la independencia financiera de los autores. Revisa financiación, conflicto de interés y réplica externa antes de inferir un vacío.',
    filas: sinDoc81,
    campo: 'carga',
  },
  {
    nombre: 'Latinoamérica',
    cifra: latinos81.length + ' / ' + territorial81.length + ' con país registrado',
    preg: '¿Qué error presenta el salto estimado por teléfono entre centros deportivos latinoamericanos con equipos distintos?',
    texto:
      'Solo ' +
      territorial81.length +
      ' de 1 587 fichas indican un país. Puede ser el del titular de una patente. El filtro usa nombres de países latinoamericanos registrados. El resultado no mide la producción científica regional.',
    filas: latinos81,
    campo: 'salto',
  },
];
function fosa81() {
  const z = zonas81[zonaSeleccionada];
  if (!z) return '';
  return `<section id="detalleZona81" class="lblock"><span class="meta">Fosa abisal · Pista 0${zonaSeleccionada + 1} / 06</span>
 <div class="l-row split"><h3>${esc(z.nombre)}</h3><button class="ghost" data-quitarzona>Volver al mapa de cobertura</button></div>
 <div class="l-grid"><div><h4>${esc(z.preg)}</h4><p>${esc(z.texto)}</p><button data-investigar81 class="primary">Investigar con el pulpo →</button></div>
 <aside class="paper8"><span class="meta">${esc(z.cifra)}</span>
 ${
   zonaSeleccionada === 0
     ? disciplinas81
         .map(
           ({ deporte, items }) =>
             `<div class="barra81"><b>${deporte}</b><meter min="0" max="${disciplinas81.at(-1).items.length}" value="${items.length}"></meter> ${items.length}</div>`,
         )
         .join('')
     : zonaSeleccionada === 1
       ? cambios81
           .slice(0, 6)
           .map(
             (x) =>
               `<button class="lfila" data-pair="${x.src},${x.dst}">${esc(index[x.src].name)} → ${esc(index[x.dst].name)}</button>`,
           )
           .join('')
       : lista(z.filas, 5)
 }
 ${zonaSeleccionada === 2 ? '<p><a href="https://www.vernier.com/product/force-plate/" target="_blank" rel="noopener">Fuente · Vernier FP-BTA</a></p>' : ''}
 </aside></div>
 <div class="l-row">${zonas81.map((v, i) => `<button data-zonaver="${i}" class="chip8">${esc(v.nombre)}</button>`).join('')}</div></section>`;
}
function verZona81(i) {
  zonaSeleccionada = i;
  modo = 4;
  abrir8(0);
  render8('detalleZona81');
}
const reto81 =
  'Necesito desarrollar una tecnología económica para evaluar el riesgo de lesión de isquiotibiales en futbolistas juveniles, utilizando un teléfono móvil y un presupuesto inferior a 100 dólares.';
function encargo81(critica = false) {
  pasoPulpo81 = 0;
  if (!proyecto.proyecto && (!proyecto.m || proyecto.m === L(escenarios[0])))
    proyecto = { ...perfil0(), m: reto81, campo: 'nordico', tope: '100' };
  if (critica) {
    if (proyecto.m.trim() && (!proyecto.tope || numero(proyecto.tope) !== null)) proyecto.proyecto = true;
    else return abrir8(3);
  }
  abrir8(critica ? 4 : 3);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest(
    '[data-zonaver],[data-quitarzona],[data-investigar81],[data-encargo81],[data-atajo81]',
  );
  if (!b) return;
  if ('zonaver' in b.dataset) verZona81(+b.dataset.zonaver);
  if ('quitarzona' in b.dataset) {
    zonaSeleccionada = -1;
    render8('l-zona');
  }
  if ('investigar81' in b.dataset) {
    const z = zonas81[zonaSeleccionada];
    proyecto = { ...perfil0(), m: z.preg, campo: z.campo, tope: '' };
    ir(3);
  }
  if ('encargo81' in b.dataset) encargo81(false);
  if ('atajo81' in b.dataset) abrir8(1, b.dataset.atajo81);
});
