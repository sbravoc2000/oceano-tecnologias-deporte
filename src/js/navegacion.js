// Los mismos controles y escuchadores originales se distribuyen por tarea.
const panel = $('#panel'),
  qAtlas = $('#q'),
  menu = $('#menubtn'),
  dialogo = $('#utilidad');
const mover = (dest, ...ids) => ids.forEach((id) => $(dest).append($(id)));
const boton = (dest, id, txt, fn) => {
  const b = document.createElement('button');
  b.id = id;
  b.textContent = txt;
  b.className = 'sb';
  b.onclick = fn;
  $(dest).append(b);
  return b;
};
$('#movil').innerHTML = $('#tareas').innerHTML;
menu.setAttribute('aria-controls', 'panel');
$('#cabecera').insertBefore(menu, $('#buscar'));
mover('#consulta', '#q', '#techs');
qAtlas.placeholder = 'Nombre, descripción, autor o DOI';
qAtlas.removeAttribute('list');
qAtlas.setAttribute('aria-controls', 'sugerencias');
qAtlas.setAttribute('aria-autocomplete', 'list');
$('#consulta').insertAdjacentHTML('beforeend', '<div id="sugerencias" aria-live="polite"></div>');
mover('#areas', '#legA');
mover('#tipos', '#legB');
mover('#opciones', '.vsel', '#catbtn', '#reset', '#motion');
mover('#aprender', '#tourbtn', '#newbtn', '#iabtn');
mover('#presentar', '#presbtn');
mover('#inventar', '#agentbtn', '#autobtn', '#recbtn', '#regbtn');
mover('#lente', '#zin', '#zout', '#up', '#dn', '#cima');
mover('#extras', '#cnt');
function cerrar() {
  panel.hidden = true;
  menu.setAttribute('aria-expanded', 'false');
  document.querySelectorAll('[data-abrir]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
}
function abrirTarea(nombre, forzar = false) {
  if (!forzar && !panel.hidden && !$('#' + nombre).hidden) {
    cerrar();
    return;
  }
  if (CAT.isOpen()) CAT.close(true);
  panel.hidden = false;
  menu.setAttribute('aria-expanded', 'true');
  panel.querySelectorAll('section').forEach((s) => (s.hidden = s.id !== nombre));
  document
    .querySelectorAll('[data-abrir]')
    .forEach((b) => b.setAttribute('aria-expanded', b.dataset.abrir === nombre));
  panel.scrollTop = 0;
  if (nombre === 'explorar') qAtlas.focus();
}
cerrar();
menu.onclick = () => (panel.hidden ? abrirTarea('explorar') : cerrar());
$('#plegar').onclick = cerrar;
document
  .querySelectorAll('[data-abrir]')
  .forEach(
    (b) =>
      (b.onclick = () => abrirTarea(b.dataset.abrir, b.id === 'buscar' || b.parentElement.id === 'movil')),
  );
panel.addEventListener('click', (e) => {
  if (e.target.closest('.sb') && e.target.id !== 'motion') cerrar();
});
document.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('#panel,#cabecera,dialog')) cerrar();
});
function enOceano(fn) {
  cambiarVista('oceano');
  fn();
}
boton('#aprender', 'evLista', 'Serpiente de la evidencia', () => enOceano(showSerpent));
boton('#aprender', 'rutaM', 'Calamar · captura de movimiento', () => enOceano(showMocap));
boton('#aprender', 'rutaA', 'Lobo marino · ruta andina', () => enOceano(showAndes));
boton('#aprender', 'calcular', 'Calculadora de Villarreal', () => CALC.open());
boton('#aprender', 'ramas', 'Recorrer un linaje', () => cambiarVista('arbol'));
boton('#aprender', 'comparar', 'Comparar dos tecnologías', () => comparar(sel));
boton('#aprender', 'guia', 'Controles y atajos', () => ayuda());
boton('#aprender', 'citarAtlas', 'Cómo citar', () => $('#cita').showModal());
boton('#inventar', 'irCima', 'Ver la cima', () => enOceano(goCima));
$('#volver').onclick = () => {
  cerrar();
  CAT.close(true);
  select(null);
  setPlay(false);
  if (presOn) $('#presbtn').click();
  if (TOUR.on) tourEnd();
  portadilla.mostrar(mascara);
  $('#entrar').focus();
};
$('#viewsel').addEventListener('change', () => {
  cerrar();
  cambiarVista('oceano');
});
for (const b of ['tourbtn', 'newbtn', 'agentbtn', 'autobtn', 'recbtn', 'presbtn'])
  $('#' + b).addEventListener(
    'click',
    () => {
      if (mascara !== 'oceano') cambiarVista('oceano');
    },
    true,
  );
let reloj = null;
function detener() {
  clearInterval(reloj);
  reloj = null;
}
boton('#presentar', 'tresMin', 'Iniciar recorrido de 3 min', () => {
  if (!presOn) $('#presbtn').click();
  else tourStart('esc', 0);
  detener();
  reloj = setInterval(() => {
    if (!presOn || !TOUR.on) {
      detener();
      return;
    }
    if (TOUR.i + 1 < SCENES.length) tourGo(TOUR.i + 1);
    else $('#presbtn').click();
  }, 30000);
});
$('#salirP').onclick = () => $('#presbtn').click();
addEventListener('oc-pres', (e) => {
  $('#salirP').hidden = !e.detail;
  if (!e.detail) detener();
});
function tema(k) {
  document.body.dataset.tema = k;
  $('#tema').value = k;
  lsSet('oceano.tema', k);
  repintar();
}
$('#tema').onchange = (e) => tema(e.target.value);
tema(lsGet('oceano.tema', 'oscuro'));
const naciones = [...new Set(N.map((n) => n.pais).filter(Boolean))].sort();
const decs = [...new Set(N.map(decada))].sort((a, b) => b - a);
const selectFiltro = (id, label, lst) =>
  `<label>${label}<select id="f${id}"><option value="">Todos</option>${lst.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></label>`;
$('#extras').insertAdjacentHTML(
  'afterbegin',
  selectFiltro(
    'decada',
    'Década',
    decs.map((d) => [d, fmt(d)]),
  ) +
    selectFiltro('ia', 'Uso de IA', [
      [1, 'Con IA'],
      [0, 'Sin IA'],
    ]) +
    selectFiltro(
      'pais',
      'País registrado',
      naciones.map((p) => [p, p]),
    ),
);
$('#extras').insertAdjacentHTML(
  'beforeend',
  '<small>País del primer titular en las patentes o población mencionada en el estudio, cuando figura.</small>',
);
for (const k of ['decada', 'ia', 'pais'])
  $('#f' + k).onchange = (e) => {
    filtro[k] = e.target.value;
    actualizarBusqueda();
  };
ALL.forEach((n) => (n.busqueda = norm([n.name, n.desc, n.ref, n.link, n.id].join(' '))));
function candidatos() {
  return ALL.filter((n) => (n.kind === 'p' ? pulpoOn(n) && extra(n) : nodeOn(n))).sort(
    (a, b) => Number(norm(b.name).includes(filtro.texto)) - Number(norm(a.name).includes(filtro.texto)),
  );
}
function actualizarBusqueda() {
  filtro.texto = norm(qAtlas.value.trim());
  if (filtro.texto || filtro.decada || filtro.ia || filtro.pais) setLevel(Math.max(2, LEVEL), true);
  const hit = candidatos();
  $('#sugerencias').innerHTML = filtro.texto
    ? hit.length
      ? hit
          .slice(0, 7)
          .map((n) => `<button data-irn="${n.id}">${esc(n.name)} <small>${fmt(n.year)}</small></button>`)
          .join('')
      : 'Sin resultados con estos filtros.'
    : '';
  updCount();
}
qAtlas.oninput = actualizarBusqueda;
qAtlas.onkeydown = (e) => {
  if (e.key === 'Enter') {
    const hits = candidatos();
    if (hits.length === 1) {
      cerrar();
      focusItem(hits[0]);
    } else if (hits.length) {
      cerrar();
      listado('Resultados', hits);
    }
  }
};
$('#sugerencias').onclick = (e) => {
  const b = e.target.closest('button');
  if (b) {
    cerrar();
    focusItem(byId[b.dataset.irn]);
  }
};
[legA, legB].forEach((el) => el.addEventListener('click', actualizarBusqueda));
$('#reset').addEventListener('click', () => {
  qAtlas.value = '';
  for (const k of ['decada', 'ia', 'pais']) filtro[k] = $('#f' + k).value = '';
  actualizarBusqueda();
  setView('tipo', true);
  estadoRama.area = '';
  estadoRama.rama = '';
  registrar();
});
function ventana(t, html) {
  $('#contenido').innerHTML = '<h2>' + esc(t) + '</h2>' + html;
  if (!dialogo.open) dialogo.showModal();
}
function listado(t, ns) {
  ventana(
    t,
    `<p>${resumen(ns)}</p><div id="lista">${ns.map((n) => `<button data-id="${n.id}"><b>${fmt(n.year)}</b> ${esc(n.name)}</button>`).join('')}</div>`,
  );
}
dialogo.onclick = (e) => {
  const b = e.target.closest('[data-id]');
  if (b) {
    dialogo.close();
    focusItem(byId[b.dataset.id]);
  }
};
function comparar(it) {
  const opciones = (ns) =>
    ns.map((n) => `<option value="${n.id}">${esc(n.name)} · ${fmt(n.year)}</option>`).join('');
  const ns = N.slice().sort((a, b) => a.name.localeCompare(b.name, 'es'));
  ventana(
    'Comparar tecnologías',
    `<div class="par">${[0, 1].map((i) => `<div><select id="par${i}" aria-label="Tecnología ${i + 1}">${opciones(ns)}</select><article></article></div>`).join('')}</div><p>${VERIF_NOTE}</p>`,
  );
  [0, 1].forEach((i) => {
    const e = $('#par' + i);
    e.value = (
      i
        ? N.find((n) => n.id !== it?.id && n.area === (it?.area || 'ci'))
        : it?.kind === 'n'
          ? it
          : byId.villarreal
    ).id;
    e.onchange = () => {
      const n = byId[e.value];
      e.nextElementSibling.innerHTML = `<h3>${esc(n.name)}</h3><p>${fmt(n.year, n.approx)} · ${TYPES[n.type].n}</p><b>${A[n.area].name}</b><p>${esc(n.desc)}</p><p>${EVS[n.ev]} · ${n.ai ? 'Con IA' : 'Sin IA registrada'}</p><small>${esc(n.ref)}</small><button data-id="${n.id}">Abrir ficha</button>`;
    };
    e.onchange();
  });
}
function ayuda() {
  ventana(
    'Controles y atajos',
    '<p><b>C</b> Catálogo &nbsp; · &nbsp; <b>/</b> Buscar &nbsp; · &nbsp; <b>?</b> Ayuda &nbsp; · &nbsp; <b>Esc</b> Cerrar</p><p><b>W y S · + y −</b> Acercar o alejar la cámara. Arrastra para girar y usa Mayús al arrastrar para desplazar la vista.</p><p><b>↑ y ↓</b> Cambiar la profundidad. Mayús y rueda recorren el eje temporal.</p><p><b>A y D · ← y →</b> Girar o cambiar de escena en una ponencia. También puedes usar Av Pág y Re Pág.</p><p>En las vistas 2D usa Tab y Entrar para abrir fichas. En el catálogo puedes buscar con el teclado.</p>',
  );
}
$('#atajos').onclick = ayuda;
addEventListener(
  'keydown',
  (e) => {
    if (galeria.activa()||taller.activo()) return;
    if (!$('#inicio').hidden || document.querySelector('dialog[open]')) {
      e.stopImmediatePropagation();
      return;
    }
    if (e.key === 'Escape' && !panel.hidden) {
      cerrar();
      e.stopImmediatePropagation();
      return;
    }
    if (e.key === 'Escape' && presOn) {
      $('#presbtn').click();
      e.stopImmediatePropagation();
      return;
    }
    if (e.target.matches('input,textarea')) return;
    if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.metaKey && !e.altKey && !presOn) {
      e.preventDefault();
      cerrar();
      CAT.open();
      return;
    }
    if (e.key === '/') {
      e.preventDefault();
      abrirTarea('explorar', true);
    }
    if (e.key === '?') ayuda();
  },
  true,
);
let ultimaCota = Infinity;
function ubicacion() {
  const a = sel?.area ? A[sel.area] : null;
  $('#migas').textContent = [a?.name, sel?.name || selEv?.name || ''].filter(Boolean).join('  /  ');
  const activo = AREAS.filter((a) => a.on),
    anio = sel?.year ?? selEv?.year ?? curYear;
  const centro = cl(Math.round(2027 - 10 ** (-tgt.y / K)), -10000, 2026);
  const prof =
    !sel && !selEv && centro < anio - 5 && mascara === 'oceano' ? '<br>Centro ≈ ' + fmt(centro) : '';
  $('#brujula').innerHTML =
    `<div>${AREAS.map((t) => `<i title="${esc(t.name)}" style="background:${colorMapa(t)};opacity:${t.on && (!a || a === t) ? 1 : 0.18}"></i>`).join('')}</div>${a ? esc(a.name) : activo.length + ' áreas'} · ${fmt(anio)}${prof}`;
}
const pasos = [];
let indice = -1,
  restaurando = false;
function registrar() {
  if (restaurando) return;
  const dato = { mascara, nodo: sel?.id, ev: selEv?.id };
  if (JSON.stringify(pasos[indice]) !== JSON.stringify(dato)) {
    pasos.splice(++indice);
    pasos.push(dato);
  }
  $('#atras').disabled = indice < 1;
  $('#adelante').disabled = indice >= pasos.length - 1;
  const suf = dato.nodo ? 'nodo=' + dato.nodo : dato.ev ? 'ev=' + dato.ev : '';
  try {
    history.replaceState(
      null,
      '',
      '#' + (mascara === 'oceano' && suf ? suf : 'mascara=' + mascara + (suf ? '&' + suf : '')),
    );
  } catch {}
}
function moverHistorial(d) {
  const nuevo = pasos[indice + d];
  if (!nuevo) return;
  indice += d;
  restaurando = true;
  selEv = null;
  select(null);
  cambiarVista(nuevo.mascara, false);
  if (nuevo.nodo) HOOK.node(nuevo.nodo);
  if (nuevo.ev) HOOK.ev(nuevo.ev);
  restaurando = false;
  registrar();
}
$('#atras').onclick = () => moverHistorial(-1);
$('#adelante').onclick = () => moverHistorial(1);
alSeleccionar = (n) => {
  if (n?.kind === 'n') {
    estadoRama.area = n.area;
    if (estadoRama.rama !== '') estadoRama.rama = String(n.strand);
    const rama = N.filter((p) => p.area === n.area && p.strand === n.strand).sort(orden),
      idx = rama.indexOf(n);
    const ir = (n, l) => `<button class="act" ${n ? 'data-id="' + n.id + '"' : 'disabled'}>${l}</button>`;
    card
      .querySelector('.badges')
      .insertAdjacentHTML(
        'afterend',
        `<div class="row"><button class="act" id="compararFicha">Comparar</button><button class="act" id="verRama">Ver linaje</button></div><div class="row">${ir(rama[0], 'Origen')}${ir(rama[idx - 1], '←')}<small>${idx + 1} / ${rama.length}</small>${ir(rama[idx + 1], '→')}</div>`,
      );
    $('#compararFicha').onclick = () => comparar(n);
    $('#verRama').onclick = () => {
      estadoRama.rama = String(n.strand);
      cambiarVista('arbol');
    };
  }
  if (n) registrar();
  repintar();
};
if (window.__OC)
  Object.assign(window.__OC, {
    N,
    P,
    AO,
    FO,
    CO,
    RC,
    TOUR,
    rankAll,
    focusItem,
    goCima,
    getCam: () => G,
    renderer,
    byId,
    mostrar: () => mascara,
  });
