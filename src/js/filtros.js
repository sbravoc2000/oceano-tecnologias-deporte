// filtros
const legA = $('#legA'),
  legB = $('#legB');
legA.innerHTML = AREAS.map(
  (a) =>
    `<button class="chip" data-a="${a.id}" aria-pressed="true"><span class="dot" style="background:${a.color};box-shadow:0 0 8px ${a.color}"></span>${esc(a.name)}</button>`,
).join('');
legB.innerHTML =
  Object.entries(TYPES)
    .map(
      ([k, t]) =>
        `<button class="chip" data-t="${k}" aria-pressed="true"><span class="shape">${t.s}</span>${t.n}</button>`,
    )
    .join('') +
  `<button class="chip" data-t="cv" aria-pressed="true"><span class="dot" style="background:#ffe1a0;box-shadow:0 0 8px #ffe1a0"></span>Pulpos</button><span class="sep"></span>` +
  ['A', 'B', 'C']
    .map(
      (k) =>
        `<button class="chip" data-e="${k}" aria-pressed="true" title="${VERIF_NOTE}">${EVS[k]}</button>`,
    )
    .join('') +
  `<span class="sep"></span><button class="chip mode" id="iamode" aria-pressed="false"><span class="dot" style="background:var(--ia);box-shadow:0 0 8px var(--ia)"></span>Modo IA</button>`;
function toggleArea(id, on) {
  A[id].on = on;
  legA.querySelector(`[data-a="${id}"]`).setAttribute('aria-pressed', on);
  updCount();
}
legA.addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (b) toggleArea(b.dataset.a, b.getAttribute('aria-pressed') !== 'true');
});
legB.addEventListener('click', (e) => {
  const b = e.target.closest('.chip');
  if (!b) return;
  const on = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', on);
  if (b.id === 'iamode') iaMode = on;
  else if (b.dataset.e) evOn[b.dataset.e] = on;
  else typeOn[b.dataset.t] = on;
  updCount();
});

// búsqueda y botones
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function focusItem(it) {
  // Seguir un enlace explícito a una ficha fuera de la búsqueda vuelve a mostrarla.
  if (it.kind === 'n' && !extra(it)) {
    if (!it.busqueda.includes(filtro.texto)) qAtlas.value = '';
    if (it.pais !== filtro.pais) filtro.pais = $('#fpais').value = '';
    if (decada(it) !== +filtro.decada) filtro.decada = $('#fdecada').value = '';
    if (it.ai !== +filtro.ia) filtro.ia = $('#fia').value = '';
    actualizarBusqueda();
  }
  ensureLevel(it.kind === 'p' ? 3 : it.peso >= 3 ? 1 : 2);
  if (it.kind === 'n') {
    if (!A[it.area].on) toggleArea(it.area, true);
    if (!typeOn[it.type]) {
      typeOn[it.type] = true;
      legB.querySelector(`[data-t="${it.type}"]`).setAttribute('aria-pressed', true);
    }
  }
  if (!evOn[it.ev]) {
    evOn[it.ev] = true;
    legB.querySelector(`[data-e="${it.ev}"]`).setAttribute('aria-pressed', true);
  }
  setPlay(false);
  select(it, true);
}
function resetFilters() {
  AREAS.forEach((a) => toggleArea(a.id, true));
  Object.keys(typeOn).forEach((k) => (typeOn[k] = true));
  ['A', 'B', 'C'].forEach((k) => (evOn[k] = true));
  iaMode = false;
  legB
    .querySelectorAll('.chip')
    .forEach((b) => b.setAttribute('aria-pressed', b.id === 'iamode' ? 'false' : 'true'));
  updCount();
}
$('#reset').addEventListener('click', () => {
  setPlay(false);
  resetFilters();
  setTime(1);
  select(null);
  selEv = null;
  if (TOUR.on) tourEnd();
  G.az = 0.052;
  G.pol = 0.958;
  G.dist = base();
  G.tgt.set(0, cl(surfY - 30, -185, -24), 0);
  lastI = 0;
});
playBtn.addEventListener('click', () => {
  if (playing) {
    setPlay(false);
    return;
  }
  if (curS >= 0.999) setTime(0);
  select(null);
  setPlay(true);
});
slider.addEventListener('input', () => {
  setPlay(false);
  setTime(slider.value / 1000);
});
