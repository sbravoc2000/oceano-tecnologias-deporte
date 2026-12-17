// ---------- catálogo textual: todo el contenido sin depender del 3D
let HOOK = null;
const CAT = (() => {
  const el = $('#cat'),
    AR = {},
    BY = {},
    ADJ = {};
  DATA.areas.forEach((a) => (AR[a.id] = a));
  const NO = DATA.nodes.map((n) => Object.assign({ k: 'n' }, n)),
    PU = DATA.pulpos.map((p) => Object.assign({ k: 'p' }, p)),
    EV = DATA.evid || [],
    EVB = {};
  EV.forEach((e) => (EVB[e.id] = e));
  NO.concat(PU).forEach((x) => (BY[x.id] = x));
  DATA.edges.forEach((e) => {
    (ADJ[e.src] = ADJ[e.src] || []).push([e.dst, e.kind, 1, e.note]);
    (ADJ[e.dst] = ADJ[e.dst] || []).push([e.src, e.kind, 0, e.note]);
  });
  const nrm = (t) =>
    String(t || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  const an = (x) =>
    x.k === 'p' ? 'Convergencia entre áreas (pulpo)' : AR[x.area].name + ' · ' + AR[x.area].strands[x.strand];
  const item = (x) =>
    `<li><button data-cid="${esc(x.id)}"><span>${esc(fmt(x.year, x.approx))} · ${esc(x.k === 'p' ? 'Pulpo' : TYPES[x.type].n)} · ${x.ev}${x.ai ? ' · IA' : ''}</span>${esc(x.name)}</button></li>`;
  const evItem = (e) =>
    `<li><button data-cev="${esc(e.id)}"><span>${e.year} · ${esc(e.tema)} · ${esc(e.tipo)} · ${e.ev}</span>${esc(e.name)}</button></li>`;
  let tab = 't',
    q = '',
    open = false,
    back = null;
  const head =
    () => `<button class="x" aria-label="Cerrar catálogo">×</button><button class="act" data-lab="0">Laboratorio</button> <button class="act" data-lab="5">Conversar</button> <button class="act" data-encargo81>Inventar con el pulpo</button> <button class="act" data-atajo81="kinovea">Kinovea</button><div class="k">Catálogo textual · todo el océano sin 3D</div><h2>Catálogo</h2>
   <div class="tabs" role="group" aria-label="Secciones">${[
     ['t', 'Tecnologías'],
     ['p', 'Pulpos'],
     ['e', 'Evidencia'],
     ['m', 'Ruta mocap'],
     ['a', 'Ruta andina'],
   ]
     .map(([k, t]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${t}</button>`)
     .join('')}</div>
   <label class="sr" for="filtroCat">Filtrar</label><input class="cq" id="filtroCat" type="search" placeholder="Filtrar por nombre, descripción o fuente" value="${esc(q)}" autocomplete="off">`;
  function list() {
    const Q = nrm(q.trim()),
      hit = (x) =>
        !Q || nrm(x.name + ' ' + (x.desc || '') + ' ' + (x.ref || '') + ' ' + (x.short || '')).includes(Q);
    let h = '';
    if (tab === 't') {
      const L = NO.filter(hit);
      h = `<p class="note2" role="status">${L.length} tecnologías${Q ? ' coinciden' : ''} · ${VERIF_NOTE}</p>`;
      if (Q)
        h += `<ul>${L.sort((a, b) => a.year - b.year)
          .map(item)
          .join('')}</ul>`;
      else
        h += DATA.areas
          .map((a) => {
            const M = L.filter((n) => n.area === a.id).sort((x, y) => x.year - y.year);
            return `<details><summary>${ANUM[a.id] ? ANUM[a.id] + ' · ' : ''}${esc(a.name)} (${M.length})${AQ[a.id] ? ' — ' + AQ[a.id] : ''}</summary><ul>${M.map(item).join('')}</ul></details>`;
          })
          .join('');
    } else if (tab === 'p') {
      const L = PU.filter(hit).sort((a, b) => a.year - b.year);
      h = `<p class="note2" role="status">${L.length} pulpos de innovación: tecnologías que integran varias áreas.</p><ul>${L.map(item).join('')}</ul>`;
    } else if (tab === 'e') {
      const L = EV.filter(
        (e) => !Q || nrm(e.name + ' ' + e.short + ' ' + e.ref + ' ' + e.tema + ' ' + e.avance).includes(Q),
      );
      h =
        `<p class="note2" role="status">${L.length} documentos de evidencia aplicada (serpiente). ${REL_NOTE}</p>` +
        [...new Set(L.map((e) => e.tema))]
          .map(
            (t) =>
              `<h3>${esc(t)}</h3><ul>${L.filter((e) => e.tema === t)
                .sort((a, b) => a.year - b.year)
                .map(evItem)
                .join('')}</ul>`,
          )
          .join('');
    } else if (tab === 'm') {
      const L = (DATA.mocap || [])
        .map((id) => BY[id])
        .filter(Boolean)
        .filter(hit);
      h = `<p class="note2" role="status">Ruta histórica de la captura de movimiento (calamar), ${L.length} paradas.</p><ul>${L.map(item).join('')}</ul>`;
    } else {
      const L = (DATA.andes || [])
        .map((id) => BY[id])
        .filter(Boolean)
        .filter(hit);
      h = `<p class="note2" role="status">Ruta andina y peruana (lobo marino), ${L.length} paradas: de Villarreal y la fisiología de la altura al LCM.</p><ul>${L.map(item).join('')}</ul>`;
    }
    return h;
  }
  function render(focusQ) {
    el.innerHTML = head() + `<div id="clist">${list()}</div>`;
    el.hidden = false;
    const i = $('#filtroCat');
    i.oninput = () => {
      q = i.value;
      $('#clist').innerHTML = list();
    };
    if (focusQ) i.focus();
  }
  function showNode(id) {
    const x = BY[id];
    if (!x) return;
    const con = (ADJ[id] || [])
        .map(([o, k, d, note]) => [klab(k, d, x, BY[o]), BY[o], note])
        .filter((c) => c[1])
        .sort((a, b) => a[1].year - b[1].year),
      evs = EV.filter((e) => e.techs.includes(id));
    el.innerHTML = `<button class="x" aria-label="Cerrar catálogo">×</button><div class="row"><button class="act" data-cback>← Volver a la lista</button>${HOOK ? `<button class="act go" data-cgo="${esc(id)}">Ver en el océano</button>` : ''}${id === 'villarreal' ? '<button class="act go" data-calc>Calculadora de Villarreal</button>' : ''}${shareBtn('nodo=' + id)}</div>
    <button class="act" data-lab="1" data-focus8="${esc(id)}">Comprender el método</button><div class="k">${esc(an(x))}</div><h2>${esc(x.name)}</h2><div class="when">${esc(fmt(x.year, x.approx))}</div>
    <div class="badges"><span class="badge">${esc(x.k === 'p' ? 'Pulpo' : TYPES[x.type].n)}</span><span class="badge ${x.ev}">${EVL[x.ev]}</span>${x.ai ? '<span class="badge ia">Usa IA</span>' : ''}</div>
    <p>${esc(x.desc || '')}</p>${clsHtml(x)}${x.ref ? `<p class="src">Referencia: ${esc(x.ref)}${x.link ? ` · <a href="${esc(x.link)}" target="_blank" rel="noopener">ver fuente</a>` : ''}</p>` : ''}
    ${evs.length ? `<h3>Evidencia relacionada en el deporte (${evs.length})</h3><ul>${evs.map((e) => `<li><button data-cev="${esc(e.id)}"><span>${esc(e.tema)} · ${e.year} <i class="tag">${relTag(e, x)}</i></span>${esc(e.name)}</button></li>`).join('')}</ul>` : ''}
    ${con.length ? `<h3>Conexiones (${con.length})</h3><ul>${con.map(([l, n, note]) => `<li><button data-cid="${esc(n.id)}"><span>${esc(l)}${note ? ' · ' + esc(note) : ''}</span>${esc(n.name)} <em>${esc(fmt(n.year, n.approx))}</em></button></li>`).join('')}</ul>` : ''}`;
    el.scrollTop = 0;
    el.querySelector('h2').setAttribute('tabindex', '-1');
    el.querySelector('h2').focus();
  }
  function showEv(id) {
    const e = EVB[id];
    if (!e) return;
    const ts = e.techs.map((t) => BY[t]).filter(Boolean);
    el.innerHTML = `<button class="x" aria-label="Cerrar catálogo">×</button><div class="row"><button class="act" data-cback>← Volver a la lista</button>${HOOK ? `<button class="act go" data-cgoev="${esc(id)}">Ver en la serpiente</button>` : ''}${shareBtn('ev=' + id)}</div>
    <div class="k">Serpiente de la evidencia · ${esc(e.tema)}</div><h2>${esc(e.name)}</h2><div class="when">${e.year}</div>
    <div class="badges"><span class="badge">${esc(e.tipo)}</span><span class="badge ${e.ev}">${EVL[e.ev]}</span></div>
    <h3>Avance para el deporte</h3><p>${esc(e.avance)}</p><h3>Tecnologías relacionadas (${ts.length})</h3><p class="warn">${REL_NOTE}</p>
    <ul>${ts.map((n) => `<li><button data-cid="${esc(n.id)}"><span>${esc(an(n))} <i class="tag">${relTag(e, n)}</i></span>${esc(n.name)} <em>${esc(fmt(n.year, n.approx))}</em></button></li>`).join('')}</ul>
    <p class="src">Referencia: ${esc(e.ref)}${e.link ? ` · <a href="${esc(e.link)}" target="_blank" rel="noopener">ver fuente</a>` : ''}</p>`;
    el.scrollTop = 0;
    el.querySelector('h2').setAttribute('tabindex', '-1');
    el.querySelector('h2').focus();
  }
  el.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest('.x')) {
      close();
      return;
    }
    const tb = t.closest('[data-tab]');
    if (tb) {
      tab = tb.dataset.tab;
      render();
      return;
    }
    if (t.closest('[data-cback]')) {
      render();
      return;
    }
    if (t.closest('[data-calc]')) {
      close(true);
      CALC.open();
      $('#card .x').addEventListener('click', () => openC());
      return;
    }
    const g = t.closest('[data-cgo]');
    if (g && HOOK) {
      HOOK.node(g.dataset.cgo);
      close(true);
      return;
    }
    const ge = t.closest('[data-cgoev]');
    if (ge && HOOK) {
      HOOK.ev(ge.dataset.cgoev);
      close(true);
      return;
    }
    const c = t.closest('[data-cid]');
    if (c) {
      showNode(c.dataset.cid);
      return;
    }
    const v = t.closest('[data-cev]');
    if (v) showEv(v.dataset.cev);
  });
  function setBtn() {
    const b = $('#catbtn');
    if (b) b.setAttribute('aria-pressed', open);
  }
  function openC(focusQ) {
    back = document.activeElement;
    open = true;
    render(focusQ !== false);
    setBtn();
  }
  function close(keepFocus) {
    open = false;
    el.hidden = true;
    setBtn();
    if (!keepFocus && back && back.focus) back.focus();
  }
  $('#catbtn').addEventListener('click', () => (open ? close() : openC()));
  return { open: openC, close, isOpen: () => open, showNode, showEv };
})();
function hashNoGL() {
  const query = new URLSearchParams(location.hash.slice(1));
  query.delete('mascara');
  const [k, v] = query.entries().next().value || [];
  if (k === 'nodo') CAT.showNode(v);
  else if (k === 'ev') CAT.showEv(v);
  else if (k === 'calc') {
    CAT.close(true);
    CALC.open();
    $('#card .x').addEventListener('click', () => CAT.open());
  }
}
function noGL(msg) {
  document.body.classList.add('nogl');
  $('#tank').innerHTML =
    `<p class="err">${esc(msg)} Todo el contenido está disponible en el catálogo textual.</p>`;
  $('#cnt').textContent =
    `${DATA.nodes.length} tecnologías · ${DATA.pulpos.length} pulpos · ${(DATA.evid || []).length} documentos`;
  CAT.open(false);
  if (location.hash) hashNoGL();
  addEventListener('hashchange', hashNoGL);
}
let presOn = false;
$('#presbtn').addEventListener('click', () => {
  presOn = !presOn;
  document.body.classList.toggle('pres', presOn);
  $('#presbtn').setAttribute('aria-pressed', presOn);
  $('#presbtn').textContent = presOn ? 'Salir del modo ponencia' : 'Modo ponencia';
  dispatchEvent(new Event('resize'));
  dispatchEvent(new CustomEvent('oc-pres', { detail: presOn }));
});
{
  const card = $('#card'),
    live = $('#live');
  let back = null;
  new MutationObserver(() => {
    if (!card.hidden) {
      if (!card.contains(document.activeElement) && document.activeElement !== document.body)
        back = document.activeElement;
      const h = card.querySelector('h2');
      live.textContent = h ? h.textContent : '';
    } else if (back && (card.contains(document.activeElement) || document.activeElement === document.body)) {
      back.focus && back.focus();
      back = null;
    }
  }).observe(card, { attributes: true, attributeFilter: ['hidden'], childList: true });
}
