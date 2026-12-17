const dialogoLabel = () => t('Conversar', 'Chat', 'Conversar');
function proyectosLabel() {
  $('#l-projects').textContent = t('Proyectos', 'Projects', 'Projetos') + ' · ' + archivo.length;
}
function render8(scroll) {
  descartarMedio81();
  descartarMedio81 = () => {};
  root.lang = idiomas[lang];
  $('#l-language').value = idiomas[lang];
  proyectosLabel();
  $('#l-back').title = t('Volver', 'Return', 'Voltar');
  barra.innerHTML = botones([...names(), dialogoLabel()], paso, 'step');
  const last = root.scrollTop;
  panel.innerHTML =
    [explora, ficha8, conectar, diseno, validar, sala, archivos][paso]() +
    `<footer><span>OCÉANO &nbsp; / &nbsp; 8.1.2 &nbsp; · &nbsp; Sergio David Bravo Cucci</span><span>${traducir()}</span></footer>`;
  for (const img of panel.querySelectorAll('.lheroimg')) img.append($('#l-photo').content.cloneNode(true));
  activarMedicion81();
  const docBox = panel.querySelector('.l-turns');
  if (docBox) docBox.scrollTop = Math.max(0, docBox.querySelector('.l-ask:last-of-type')?.offsetTop - 6 || 0);
  if (scroll === 'keep') root.scrollTop = last;
  else if (scroll && document.getElementById(scroll))
    document.getElementById(scroll).scrollIntoView({ block: 'start' });
  else root.scrollTop = 0;
  if (!scroll && paso !== 5) panel.focus({ preventScroll: true });
}
function url8() {
  try {
    history.replaceState(
      null,
      '',
      location.pathname +
        location.search +
        '#lab=' +
        (routes[paso] || ['conversar', 'proyectos'][paso - 5]) +
        (paso === 1 ? '&id=' + encodeURIComponent(ficha) : ''),
    );
  } catch {}
}
function ir(k, scroll) {
  paso = Number(k);
  if (!Number.isInteger(paso) || paso < 0 || paso > 6) paso = 0;
  if (paso === 4 && typeof modoVal !== 'number') modoVal = 0;
  render8(scroll);
  url8();
}
function abrir8(k = 0, id) {
  if (!root.open) {
    origen = location.hash.startsWith('#lab=') ? '' : location.hash;
    root.showModal();
  }
  if (id && Object.hasOwn(index, id)) ficha = id;
  if (k === 4) modoVal = 0;
  ir(k);
}
function cerrar8(reponer = true) {
  if (!root.open) return;
  descartarMedio81();
  descartarMedio81 = () => {};
  root.close();
  if (reponer)
    try {
      history.replaceState(null, '', location.pathname + location.search + origen);
    } catch {}
}
function abrirHash() {
  const pars = new URLSearchParams(location.hash.slice(1));
  if (!pars.has('lab')) return false;
  const k = [...routes, 'conversar', 'proyectos'].indexOf(pars.get('lab'));
  abrir8(k, pars.get('id'));
  return true;
}
function visita(id, ev = false) {
  cerrar8(false);
  const hash = (ev ? 'ev=' : 'nodo=') + id;
  if (!GLOK) {
    CAT.open(false);
    if (ev) CAT.showEv(id);
    else CAT.showNode(id);
    return;
  }
  if (HOOK && $('#inicio').hidden) {
    CAT.close(true);
    if (ev) HOOK.ev(id);
    else HOOK.node(id);
    return;
  }
  location.hash = hash;
}
function accionAnimal(k) {
  if (k <= 4) {
    zonaSeleccionada = -1;
    modo = k;
    paso = 0;
    ir(0, 'l-zona');
    return;
  }
  if (k === 6) return encargo81(false);
  if (k === 7) {
    encargo81(true);
    return;
  }
  if (k === 8) {
    ir(6);
    return;
  }
  if (k === 5) {
    if (proyecto.ruta !== 0) proyecto.examen = {};
    proyecto.ruta = 0;
    proyecto.proyecto = !!proyecto.m.trim();
  }
  ir(3);
}
function preparar8(n, segundo = '') {
  const p = perfil0();
  p.ancla = n.id;
  p.segunda = segundo;
  const dom = Object.keys(guias).find((k) => guias[k][7] === n.id || guias[k][4].flat().includes(n.id));
  const q = nombre(n) + (segundo ? ' + ' + nombre(index[segundo]) : '');
  p.m = t('Evaluar una adaptación de ', 'Evaluate an adaptation of ', 'Avaliar uma adaptação de ') + q + '.';
  p.campo = dom || findDomain(q);
  p.tope = '';
  proyecto = p;
  ir(3);
}
function leerForm() {
  const m = clean($('#l-m').value, 800),
    v = clean($('#l-budget').value, 11);
  if (!m || (v && numero(v) === null)) {
    $('#l-error').textContent = t(
      'Indica una pregunta y un límite en dólares válido.',
      'Provide a question and valid dollar limit.',
      'Informe uma pergunta e limite válido em dólares.',
    );
    return false;
  }
  const p = proyecto,
    nuevos = {
      m,
      tope: v,
      campo: $('#l-domain').value,
      var: clean($('#l-var').value, 120),
      patron: clean($('#l-ref').value, 150),
    };
  if (Object.keys(nuevos).some((k) => p[k] !== nuevos[k])) {
    p.examen = {};
    p.costes = {};
    p.nota = '';
    p.ruta = 0;
  }
  Object.assign(p, nuevos, { proyecto: true });
  return true;
}
root.addEventListener('cancel', (e) => {
  e.preventDefault();
  cerrar8();
});
$('#l-back').onclick = () => cerrar8();
$('#l-projects').onclick = () => ir(6);
root.addEventListener('submit', (e) => {
  e.preventDefault();
  if (e.target.id === 'l-brief' && leerForm()) {
    pasoPulpo81 = 0;
    render8('l-result');
    $('#l-result').focus({ preventScroll: true });
  }
  if (e.target.id === 'l-send') enviar8($('#l-chattext').value);
});
root.addEventListener('input', (e) => {
  const b = e.target,
    d = b.dataset;
  if (d.find) {
    const term = latin(b.value.trim()),
      list = b.parentElement.nextElementSibling;
    const hits = todo
      .filter((n) => textos.get(n).includes(term))
      .sort((a, b) => Number(latin(b.name).includes(term)) - Number(latin(a.name).includes(term)))
      .slice(0, 16);
    list.hidden = !term;
    list.innerHTML =
      hits
        .map((n) => `<button data-select="${n.id}" data-dest="${d.find}">${esc(n.name)} · ${n.year}</button>`)
        .join('') || t('Sin resultados', 'No matches', 'Sem resultados');
  }
  if (d.cost != null) {
    const x = generar();
    proyecto.costes[x.costKey + '/' + d.cost] = b.value.trim();
    b.setAttribute('aria-invalid', !!b.value && numero(b.value) === null);
    $('#l-total').textContent = coste(generar()).resumen;
    if ($('#resumen81')) $('#resumen81').textContent = $('#l-total').textContent;
  }
  if (b.id === 'l-nota') proyecto.nota = b.value;
  if (d.answer != null) {
    proyecto.examen[d.answer] = b.value;
    $('#l-pend').textContent = pendientesRev(generar());
  }
  if (b.id === 'l-raw') {
    valores = b.value;
    $('#l-ba').textContent = '';
  }
  if (b.closest('#l-brief')) {
    const p = proyecto;
    if (b.id === 'l-m') {
      const v = limiteEn(b.value);
      if (v && numero(v) !== null) $('#l-budget').value = v;
      if (p.campo !== 'auto' && findDomain(b.value) !== 'abierta' && findDomain(b.value) !== p.campo)
        $('#l-domain').value = 'auto';
    }
    if (b.id !== 'l-budget') {
      p.examen = {};
      p.ruta = 0;
      if (b.id === 'l-m' || b.id === 'l-domain') p.costes = {};
    }
    Object.assign(p, {
      m: $('#l-m').value,
      tope: $('#l-budget').value,
      campo: $('#l-domain').value,
      var: $('#l-var').value,
      patron: $('#l-ref').value,
      proyecto: false,
    });
  }
  if (b.closest('#l-brief') && $('#l-result')) {
    $('#l-result').hidden = true;
    $('#l-error').textContent = t(
      'Genera de nuevo para aplicar los cambios.',
      'Regenerate to apply changes.',
      'Gere outra vez para aplicar as mudanças.',
    );
  }
});
root.addEventListener('change', async (e) => {
  const b = e.target;
  if (b.id === 'l-language') {
    lang = idiomas.indexOf(b.value);
    guardar('idioma', b.value);
    render8();
  }
  if (b.hasAttribute('data-scope')) {
    sector = b.value;
    render8('keep');
  }
  if (b.id === 'l-upload') {
    try {
      const file = b.files[0];
      if (!file) return;
      if (file.size > 3000000) throw Error();
      const obj = JSON.parse(await file.text());
      if (!['8.0', '8.1'].includes(obj.version)) throw Error();
      proyecto = sanear(obj.proyecto);
      ir(3, 'l-result');
    } catch {
      avisar(t('Proyecto JSON inválido', 'Invalid JSON project', 'Projeto JSON inválido'));
    }
  }
});
root.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.step != null) {
    if (d.step === '4') modoVal = 0;
    ir(+d.step);
  }
  if (d.animal != null) accionAnimal(+d.animal);
  if (d.cell) {
    const [r, c] = d.cell.split(',').map(Number);
    sector = D.areas[r].id;
    j = c;
    render8('keep');
    root.querySelector('[data-cell="' + d.cell + '"]').focus({ preventScroll: true });
  }
  if (d.metric != null) {
    etapa = +d.metric;
    render8('keep');
  }
  if (d.trend) {
    sector = d.trend;
    render8('keep');
  }
  if (d.vida) {
    cerrar8(false);
    location.hash = 'fauna=' + d.vida;
  }
  if (d.node) {
    ficha = d.node;
    ir(1);
  }
  if (d.doc) visita(d.doc, true);
  if (d.map) visita(d.map);
  if (d.select) {
    if (d.dest === 'par') par = d.select;
    else ficha = d.select;
    ir(paso);
  }
  if (d.pair) {
    [ficha, par] = d.pair.split(',');
    ir(2);
  }
  if (d.question) {
    proyecto = { ...perfil0(), m: d.question, campo: 'abierta', tope: '' };
    ir(3);
  }
  if (d.seed) preparar8(index[d.seed]);
  if ('combine' in d) preparar8(index[ficha], par);
  if ('unseed' in d) {
    proyecto.ancla = '';
    proyecto.segunda = '';
    proyecto.proyecto = false;
    proyecto.examen = {};
    render8();
  }
  if (d.demo != null) {
    proyecto = { ...perfil0(), m: L(escenarios[+d.demo]), campo: Object.keys(guias)[+d.demo] };
    render8('keep');
  }
  if (d.design != null || 'cheap' in d) {
    const r = +(d.design || 0);
    if (proyecto.ruta !== r) {
      proyecto.examen = {};
      proyecto.ruta = r;
    }
    render8('l-result');
  }
  if (d.validation != null) {
    modoVal = +d.validation;
    render8();
  }
  if ('study' in d) {
    modoVal = 2;
    ir(4);
  }
  if ('save' in d) guardar8();
  if (d.file) dossier(d.file);
  if (d.recover != null) {
    try {
      proyecto = sanear(archivo[+d.recover].proyecto);
      ir(3, 'l-result');
    } catch {
      avisar('JSON inválido');
    }
  }
  if (d.forget != null) {
    b.textContent = t('Confirmar eliminación', 'Confirm removal', 'Confirmar exclusão');
    b.dataset.confirm = d.forget;
    delete b.dataset.forget;
    return;
  }
  if (d.confirm != null) {
    const next = archivo.filter((v, i) => i !== +d.confirm);
    if (guardar('proyectos', next)) {
      archivo = next;
      render8('keep');
    } else avisar('Storage unavailable');
  }
  if ('calc8' in d) $('#l-ba').innerHTML = analisis();
  if ('clear8' in d || 'sample' in d) {
    valores = 'sample' in d ? '10 11\n14 14\n16 15\n19 20\n21 21\n25 24' : '';
    render8('keep');
  }
  if ('ba' in d)
    descarga(
      'Oceano8-Bland-Altman.csv',
      'media,diferencia_B_A\n' +
        calcularPares(valores)
          .pares.map((a) => a.join(','))
          .join('\n'),
      'text/csv',
    );
  if ('protocol' in d)
    descarga(
      'Oceano8-protocolo.md',
      '# Océano 8.1\n\n' +
        estudioLineas().join('\n\n') +
        '\n\n' +
        rubrica()
          .map(([a, c, f, g]) => a + '\n- 1 · ' + c + '\n- 3 · ' + f + '\n- 5 · ' + g)
          .join('\n\n'),
      'text/markdown',
    );
  if ('random' in d) planificar(Number($('#l-n').value));
  if (d.csv) descargarEstudio(d.csv);
  if (d.prompt != null) enviar8(ejemplosChat()[+d.prompt]);
  if (d.sug != null) enviar8(sugerencias()[+d.sug]);
  if ('newchat' in d) {
    tema = pregunta = maximo = consulta = '';
    hilo = [];
    foco = [];
    ultimas = [];
    render8();
  }
  if (d.follow != null) {
    const a = hilo[+d.follow];
    if (a.plan) {
      proyecto = sanear(a.plan);
      modoVal = 0;
      ir(a.siguiente === 'idea' ? 3 : 4, a.siguiente === 'idea' ? 'l-result' : '');
    } else {
      ficha = a.fuentes[0].id;
      if (a.siguiente === 'pair') par = a.fuentes[1].id;
      ir(a.siguiente === 'pair' ? 2 : 1);
    }
  }
  if ('chatfile' in d)
    descarga(
      'Oceano8-conversacion.txt',
      hilo
        .map(
          (a) =>
            '> ' +
            a.q +
            '\n' +
            a.body.join('\n') +
            '\n' +
            a.fuentes.map((n) => n.name + ' · ' + (n.link || n.ref || n.id)).join('\n'),
        )
        .join('\n\n'),
    );
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-lab]');
  if (!b) return;
  abrir8(Number(b.dataset.lab), b.dataset.focus8);
});
if (new URLSearchParams(location.search).has('debug'))
  window.__labChecks = () => {
    const anterior = ficha;
    const fallos = [];
    for (const n of todo) {
      ficha = n.id;
      try {
        const html = ficha8();
        if (/undefined|>NaN<|>null</.test(html) || !html.includes('blueprint')) fallos.push(ficha);
      } catch (e) {
        fallos.push([ficha, e.message]);
      }
    }
    ficha = anterior;
    return { total: todo.length, fallos };
  };
return {
  zonas: () => zonas81,
  verZona: verZona81,
  tiburon: () => encargo81(true),
  abrir: abrir8,
  hash: abrirHash,
  cerrar: cerrar8,
  activo: () => root.open,
  animal: (k) => {
    abrir8(0);
    accionAnimal(k);
  },
  iniciar: (k, m, ids = []) => {
    const [ancla = '', segunda = ''] = ids.filter((s) => Object.hasOwn(index, s));
    proyecto = { ...perfil0(), m, ancla, segunda, tope: '', proyecto: true };
    abrir8(k);
  },
  anim,
  roles,
  animalNames,
};
