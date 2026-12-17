// ---------- pulpo recolector: evaluación de la cartera (TRL, componentes, evidencia, impacto, viabilidad, novedad y riesgo)

function evalInv(inv) {
  const ns = [],
    evs = [];
  let sups = 0;
  for (const x of inv.nodos || []) {
    const id = String(x.id);
    if (byId[id]) ns.push(byId[id]);
    else if (EVBY[id]) evs.push(EVBY[id]);
    else sups++;
  }
  const items = ns.concat(evs),
    k = items.length || 1,
    nn = ns.length || 1,
    tx = (n) => n.name + ' ' + (n.desc || '');
  const trl = cl(
    Math.round(+inv.trl || ((inv.profundizaciones || []).length || inv.origen !== 'autonomo' ? 2 : 1)),
    1,
    9,
  );
  const com = cl(
    (ns.reduce((a, n) => a + (COMPM[n.type] ?? 0.6) + (n.ev === 'A' ? 0.1 : 0), 0) + sups * 0.3) /
      (ns.length + sups || 1),
    0,
    1,
  );
  const evi = cl(
    (items.reduce((a, n) => a + (n.ev === 'A' ? 1 : n.ev === 'B' ? 0.65 : 0.25), 0) / k) * 0.85 +
      (evs.length ? 0.15 : 0),
    0,
    1,
  );
  const areas = new Set(ns.filter((n) => n.kind === 'n' && !A[n.area].core).map((n) => n.area));
  const imp = cl(
    0.5 * Math.min(1, areas.size / 4) +
      0.25 * Math.min(1, (inv.aplicaciones || []).length / 4) +
      (0.25 * ns.reduce((a, n) => a + (n.peso || 2), 0)) / nn / 3,
    0,
    1,
  );
  const acc =
      ns.filter((n) => ACC.test(tx(n)) || n.area === 'wb' || (n.type === 'pr' && n.year >= 2010)).length / nn,
    lab = ns.filter((n) => LABO.test(tx(n))).length / nn;
  const via = cl(0.45 + 0.55 * acc - 0.35 * lab, 0, 1);
  const rie = cl(
    0.35 * Math.min(1, (inv.riesgos || []).length / 4) +
      (0.4 * items.filter((n) => n.ev === 'C').length) / k +
      0.25 *
        (PRIV.test(
          [
            JSON.stringify(inv.arquitectura || ''),
            (inv.riesgos || []).join(' '),
            (inv.variables || []).join(' '),
          ].join(' '),
        )
          ? 1
          : 0),
    0,
    1,
  );
  return { trl, tr: (trl - 1) / 8, com, evi, imp, via, rie };
}
function rankAll() {
  const sets = INV.map((i) => new Set((i.nodos || []).map((x) => String(x.id)))),
    W = RW,
    tot = W.trl + W.com + W.evi + W.imp + W.via + W.nov + W.rie || 1;
  const n = INV.length,
    JM = Array.from({ length: n }, () => new Float32Array(n));
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      let c = 0;
      for (const x of sets[i]) if (sets[j].has(x)) c++;
      JM[i][j] = JM[j][i] = c / (sets[i].size + sets[j].size - c || 1);
    }
  REC = INV.map((inv, i) => {
    const e = evalInv(inv);
    let mx = 0;
    for (let j = 0; j < n; j++) if (j !== i && JM[i][j] > mx) mx = JM[i][j];
    e.nov = 1 - mx;
    e.sim = mx;
    e.ix = i;
    e.inv = inv;
    e.k = inv.codigo || inv.id;
    e.score = Math.round(
      (100 *
        (W.trl * e.tr +
          W.com * e.com +
          W.evi * e.evi +
          W.imp * e.imp +
          W.via * e.via +
          W.nov * e.nov +
          W.rie * (1 - e.rie))) /
        tot,
    );
    return e;
  });
  REC.sort((a, b) => b.score - a.score || String(a.k).localeCompare(String(b.k)));
  const taken = { av: 0, ma: 0 };
  REC.forEach((e, i) => {
    e.rank = i + 1;
    const up = REC.slice(0, i).find((o) => JM[e.ix][o.ix] >= 0.6);
    e.dupOf = up ? up.k : null;
    e.dec =
      e.dupOf || e.score < 40
        ? 'ar'
        : taken.av < CAP.av && e.score >= 60 && e.evi >= 0.55
          ? 'av'
          : taken.ma < CAP.ma && e.score >= 50
            ? 'ma'
            : 'vi';
    if (e.dec in taken) taken[e.dec]++;
  });
  RECBY = new Map(REC.map((e) => [e.k, e]));
  const cnt = { av: 0, ma: 0, vi: 0, ar: 0 },
    c3 = { av: 0, ma: 0, vi: 0, ar: 0 };
  RCL.order = [];
  for (const e of REC) {
    cnt[e.dec]++;
    const p = PMAP.get(e.k);
    if (p) {
      p.e = e;
      p.tier = DECBY[e.dec].i;
      p.si = c3[e.dec]++;
      RCL.order.push(p);
    }
  }
  RCL.cnt = cnt;
  RCL.c3 = c3;
}
const crBars = (e) =>
  `<div class="cr">${RCRIT.map(([k]) => {
    const v = k === 'trl' ? e.tr : e[k];
    return `<i title="${k}"><b style="width:${Math.round(v * 100)}%;background:${k === 'rie' ? '#ff8fa3' : '#ffb38a'}"></b></i>`;
  }).join('')}</div>`;
const crLbl = `<div class="cl">${RCRIT.map((c) => `<span title="${c[1]}">${c[2]}</span>`).join('')}</div>`;
function recFicha(inv) {
  const e = RECBY.get(inv.codigo || inv.id);
  if (!e) return '';
  const d = DECBY[e.dec];
  return `<div class="sec"><h4>Evaluación del pulpo recolector</h4><p>Puesto ${e.rank} de ${REC.length} · puntaje ${e.score} · <span class="dec" style="color:${d.c}">${d.n}</span>${e.dupOf ? ` · muy parecida a <button class="lk" data-inv="${esc(e.dupOf)}">${esc(e.dupOf)}</button>: conviene fusionarlas` : ''}</p>
  <p>TRL ${e.trl}: ${TRLTXT[e.trl]}. Siguiente paso: ${NEXTS[e.trl]}.</p>${crLbl}${crBars(e)}<p class="note2">M madurez · C componentes · E evidencia · I impacto · V viabilidad · N novedad · R riesgo. Es una priorización orientativa, no un juicio de calidad.</p></div>`;
}
function radarRows() {
  const tr = {
      pr: '9 (en el mercado)',
      h: '7 a 9 (en uso)',
      p: 'artículo (valida o revisa)',
      pt: '3 a 5 (patente)',
      n: 'regla o norma',
    },
    TRX = { tdkjavelin: '6 a 7 (prototipo)', takeoffzone: 'prueba suspendida' };
  // Solo tecnologías en uso (productos, hitos y normas): desde 8.1 los artículos recientes llenaban el radar.
  return N.filter(
    (n) =>
      ['pr', 'h', 'n'].includes(n.type) &&
      ((n.year >= 2024 && !A[n.area].core) || (n.area === 'ia' && n.year >= 2025)),
  )
    .sort((a, b) => b.year - a.year || (b.ev < a.ev ? 1 : -1) || b.peso - a.peso)
    .slice(0, 24)
    .map(
      (n) =>
        `<tr><td><button class="lk" data-id="${esc(n.id)}">${esc(n.name)}</button></td><td>${n.year}</td><td>${TRX[n.id] || tr[n.type] || '—'}</td><td>${n.ev}</td></tr>`,
    )
    .join('');
}
function showRec() {
  sel = null;
  ring.visible = false;
  card.className = 'card wide';
  card.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:#ffcfa8">Pulpo recolector · cartera de innovaciones</div><h2>Reúne, evalúa y ordena las invenciones</h2>
  <p>Recoge las perlas del pulpo con consigna (PUL) y los cristales del pulpo autómata (AUT) y los lleva a cuatro repisas: <b style="color:#8dffb1">avanzar a piloto</b>, <b style="color:#ffd166">madurar</b>, <b style="color:#9fd6ff">vigilar</b> y <b style="color:#a4a4b4">archivar o fusionar</b>. Así el océano no se llena de ruido: arriba queda lo que vale la pena probar.</p>
  <div class="stat4" id="recstat"></div>
  <div class="row"><button class="act go" id="rectog"></button><button class="act" id="recnow">Volver a ordenar</button><button class="act" id="reccsv">Exportar evaluación (CSV)</button></div><p class="note2" id="recnote"></p>
  <div class="tabs" id="rectabs"><button data-t="todas">Todas</button>${DECS.map((d) => `<button data-t="${d.k}">${d.n.split(' ')[0]}</button>`).join('')}</div>
  ${crLbl}<ul id="reclist"></ul>
  <details class="sec"><summary><b>Pesos de los criterios</b></summary><div class="wts" id="recw"></div><div class="row"><button class="act" id="recwr">Restablecer pesos</button></div></details>
  <details class="sec"><summary><b>Cómo evalúa</b></summary><ul class="plain">
   <li><b>Madurez (TRL):</b> escala de 1 a 9 de la NASA. Una combinación del autómata empieza en 1 (principios observados); una ficha con consigna o profundizada, en 2 (concepto formulado).</li>
   <li><b>Madurez de los componentes:</b> si los nodos atados ya existen como productos o normas (más maduros) o solo como papers o patentes.</li>
   <li><b>Evidencia:</b> nivel A, B o C de cada nodo, con un extra si está atada a una escama de la serpiente.</li>
   <li><b>Impacto deportivo:</b> cuántas áreas del deporte toca, cuántas aplicaciones propone y el peso de sus nodos.</li>
   <li><b>Viabilidad:</b> sube con componentes accesibles (wearables, software libre, celular, bajo costo) y baja con equipos que solo existen en el laboratorio.</li>
   <li><b>Novedad:</b> cuánto se diferencia de las demás invenciones. Si se parece en un 60 % o más a otra mejor ubicada, se propone fusionarlas.</li>
   <li><b>Riesgo:</b> riesgos declarados, nodos de evidencia C y uso de datos personales o de salud; resta puntos.</li>
   <li><b>Decisión:</b> como en una cartera con recursos limitados, pasan a piloto solo las 3 mejores con 60 puntos o más y evidencia de 0,55 o más; las 6 siguientes con 50 o más se maduran; el resto se vigila; se archivan las de menos de 40 y se proponen fusionar las duplicadas. Sigue la idea de etapas y compuertas de Cooper.</li></ul>
   <p class="note2">Mankins JC. Technology readiness levels: a white paper. NASA; 1995. · Cooper RG. Stage-gate systems: a new tool for managing new products. Bus Horiz. 1990;33(3):44-54. <a href="https://doi.org/10.1016/0007-6813(90)90040-I" target="_blank" rel="noopener">https://doi.org/10.1016/0007-6813(90)90040-I</a></p></details>
  <details class="sec"><summary><b>Radar: tecnologías reales recientes</b></summary><p class="note2">Productos, hitos y normas que ya existen, del más nuevo al más antiguo, incluido lo nuevo de atletismo, video y drones, y los modelos de IA de 2025 y 2026. Los artículos y patentes quedan fuera: validan o proponen, no están en uso. TRL estimado según el tipo de nodo (orientativo).</p><table class="rad"><tr><th>Tecnología</th><th>Año</th><th>TRL</th><th>Ev.</th></tr>${radarRows()}</table></details>`;
  $('#rectog').onclick = () => setRec(!RCL.on);
  $('#recnow').onclick = () => {
    for (const p of PEARLS) p.col = false;
    RCL.carry = null;
    rankAll();
    refreshRec();
    $('#recnote').textContent = 'El recolector vuelve a recoger y ordenar.';
  };
  $('#reccsv').onclick = () =>
    exportRec((t) => {
      $('#recnote').textContent = t;
    });
  $('#rectabs').onclick = (e) => {
    const b = e.target.closest('[data-t]');
    if (b) {
      recTab = b.dataset.t;
      refreshRec();
    }
  };
  $('#recw').innerHTML = RCRIT.map(
    ([k, n]) =>
      `<label>${n}<input type="range" min="0" max="30" step="1" data-w="${k}" value="${RW[k]}" aria-label="Peso de ${n}"><span>${RW[k]}</span></label>`,
  ).join('');
  $('#recw').oninput = (e) => {
    const k = e.target.dataset.w;
    if (!k) return;
    RW[k] = +e.target.value;
    e.target.nextElementSibling.textContent = RW[k];
    lsSet('oceano.recolector.pesos', RW);
    rankAll();
    refreshRec();
  };
  $('#recwr').onclick = () => {
    RW = Object.assign({}, RW_DEF);
    lsSet('oceano.recolector.pesos', RW);
    rankAll();
    showRec();
  };
  accesoFauna('recolector');
  card.hidden = false;
  card.scrollTop = 0;
  refreshRec();
}
function refreshRec() {
  const l = $('#reclist');
  updRecBtn();
  if (!l) return;
  $('#rectog').textContent = RCL.on ? 'Dejarlas en órbita' : 'Ordenar en la cartera';
  $('#recstat').innerHTML = DECS.map(
    (d) => `<div style="border-color:${d.c}55"><b style="color:${d.c}">${RCL.cnt[d.k] || 0}</b>${d.n}</div>`,
  ).join('');
  $('#rectabs')
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', b.dataset.t === recTab));
  const L = REC.filter((e) => recTab === 'todas' || e.dec === recTab).slice(0, 80);
  l.innerHTML =
    L.map((e) => {
      const d = DECBY[e.dec];
      return `<li><button data-inv="${esc(e.k)}"><span>#${e.rank} · ${esc(e.k)} · puntaje ${e.score} · TRL ${e.trl} <span class="dec" style="color:${d.c}">${d.n}</span>${e.dupOf ? ' · ≈ ' + esc(e.dupOf) : ''}</span>${esc(e.inv.titulo || '')}</button>${crBars(e)}</li>`;
    }).join('') ||
    '<li class="note2">Aún no hay invenciones para evaluar. Enciende el autómata o dale una consigna al pulpo turquesa.</li>';
}
function updRecBtn() {
  const b = $('#recbtn');
  if (b) b.setAttribute('aria-pressed', RCL.on);
}
function setRec(on) {
  RCL.on = on;
  lsSet('oceano.recolector', on);
  if (!on) {
    for (const p of PEARLS) p.col = false;
    RCL.carry = null;
  }
  refreshRec();
}
async function exportRec(note) {
  const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"',
    f = (x) => x.toFixed(2);
  const rows = [
    [
      'puesto',
      'codigo',
      'titulo',
      'origen',
      'trl',
      'madurez_componentes',
      'evidencia',
      'impacto',
      'viabilidad',
      'novedad',
      'riesgo',
      'puntaje',
      'decision',
      'fusionar_con',
      'siguiente_paso',
    ],
  ].concat(
    REC.map((e) => [
      e.rank,
      e.k,
      e.inv.titulo,
      e.inv.origen === 'autonomo' ? 'autómata' : 'consigna',
      e.trl,
      f(e.com),
      f(e.evi),
      f(e.imp),
      f(e.via),
      f(e.nov),
      f(e.rie),
      e.score,
      DECBY[e.dec].n,
      e.dupOf || '',
      NEXTS[e.trl],
    ]),
  );
  const data = '\ufeff' + rows.map((r) => r.map(q).join(',')).join('\n'),
    name = 'oceano-cartera-' + new Date().toISOString().slice(0, 10) + '.csv';
  const dl = await cu('downloads');
  if (dl) {
    try {
      await dl.save({ filename: name, data });
      note('Evaluación descargada: ' + name);
      return;
    } catch (e) {}
  }
  try {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    note('Evaluación descargada: ' + name);
  } catch (e) {
    note('No se pudo descargar la evaluación.');
  }
}
$('#recbtn').addEventListener('click', () => ensureLevel(4));
$('#recbtn').addEventListener('click', showRec);
$('#autobtn').addEventListener('click', () => ensureLevel(4));
$('#autobtn').addEventListener('click', () => {
  setAuto(!AUTO.on);
  if (!card.hidden && $('#autotog')) refreshAuto();
});
$('#regbtn').addEventListener('click', () => ensureLevel(4));
$('#regbtn').addEventListener('click', showRegistro);
updAutoBtn();
autoLoop();
$('#agentbtn').addEventListener('click', () => ensureLevel(4));
$('#agentbtn').addEventListener('click', showAgent);
card.addEventListener('click', (e) => {
  if (e.target.closest('.x')) {
    select(null);
    selEv = null;
    return;
  }
  if (e.target.closest('[data-calc]')) {
    CALC.open();
    return;
  }
  const ve = e.target.closest('[data-ev]');
  if (ve) {
    const x = EVBY[ve.dataset.ev];
    if (x) HOOK.ev(x.id);
    return;
  }
  const iv = e.target.closest('[data-inv]');
  if (iv) {
    const inv = INV.find((i) => (i.codigo || i.id) === iv.dataset.inv);
    if (inv) showFicha(inv);
    return;
  }
  const b = e.target.closest('[data-id]');
  if (b) {
    const it = byId[b.dataset.id];
    if (it) focusItem(it);
  }
});
HOOK = {
  node: (id) => {
    const it = byId[id];
    if (it) focusItem(it);
  },
  ev: (id) => {
    const x = EVBY[id];
    if (x) {
      ensureLevel(3);
      if (x.year > curYear) setTime(1);
      showEvid(x);
      G.tgt.copy(SER.P(x.by, T, 2.2));
      G.dist = Math.min(G.dist, 110);
      lastI = performance.now();
    }
  },
};
$('#iabtn').addEventListener('click', showIA);
