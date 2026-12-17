// Representaciones vectoriales accesibles, con un solo punto de entrada para las fichas.
const mapa = $('#grafica'),
  pie = $('#pieMapa'),
  plano = $('#plano');
const resumen = (x) => x.length + ' tecnologías · ' + x.filter((n) => n.ai).length + ' con IA';
const colorMapa = (a) => (temaActual() === 'claro' ? 'color-mix(in srgb,' + a.color + ' 54%,#000)' : a.color);
const encabezado = (leyenda, ns, op = '') =>
  (pie.innerHTML = `<div><h2>${paleta[mascara]}</h2><p>${leyenda}</p></div>${op}<strong>${resumen(ns)}</strong>`);
function punto(n, x, y, r = 4) {
  const activo = sel === n;
  return `<circle data-n="${n.id}" class="punto${activo ? ' activo' : ''}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${activo ? r + 3 : r}" fill="${colorMapa(A[n.area])}" opacity="${activo ? 1 : iaMode && !n.ai ? 0.17 : 0.88}" tabindex="0" role="button" aria-label="${esc(n.name)}, ${fmt(n.year)}"><title>${esc(n.name)} · ${fmt(n.year)}</title></circle>`;
}
const rotulo = (x, y, t, fill = 'currentColor', anchor = 'start', size = 13) =>
  `<text x="${x}" y="${y}" fill="${fill}" text-anchor="${anchor}" font-size="${size}">${esc(t)}</text>`;
function svg(w, h, body) {
  mapa.innerHTML = `<svg width="${w}" height="${h}" aria-label="${paleta[mascara]}" viewBox="0 0 ${w} ${h}">${body}</svg>`;
}
function red(ns) {
  encabezado('Los puntos se atraen por sus conexiones. Elige uno para resaltar sus vecinos.', ns);
  const w = Math.max(840, mapa.clientWidth),
    h = Math.max(520, mapa.clientHeight),
    m = new Map(),
    centros = [];
  AREAS.forEach((a, i) => {
    const t = (2 * Math.PI * i) / 7 - 0.37,
      x = w * (a.core ? 0.5 + 0.117 * Math.cos((i - 7) * 2.094) : 0.5 + 0.374 * Math.cos(t)),
      y = h * (a.core ? 0.5 + 0.14 * Math.sin((i - 7) * 2.094) : 0.51 + 0.365 * Math.sin(t));
    centros.push({ a, x, y, i });
    const lst = ns.filter((n) => n.area === a.id);
    lst.forEach((n, k) => {
      const r = Math.sqrt(k) * 5,
        t = k * 2.39996;
      m.set(n.id, { n, x: x + Math.cos(t) * r, y: y + Math.sin(t) * r, cx: x, cy: y });
    });
  });
  const arcos = DATA.edges.map((e) => [m.get(e.src), m.get(e.dst)]).filter(([a, b]) => a && b);
  // Muelle por conexión y repulsión de vecinos próximos mediante cuadrícula.
  for (let k = 0; k < 44; k++) {
    const cells = new Map();
    for (const p of m.values()) {
      p.x += (p.cx - p.x) * 0.04;
      p.y += (p.cy - p.y) * 0.04;
      let i = Math.floor(p.x / 14),
        j = Math.floor(p.y / 14);
      for (let u = i - 1; u <= i + 1; u++)
        for (let v = j - 1; v <= j + 1; v++)
          for (const q of cells.get(u + v * 10000) || []) {
            const dx = q.x - p.x,
              dy = q.y - p.y,
              d = Math.hypot(dx, dy) || 0.01;
            if (d < 13) {
              const f = (0.25 * (13 - d)) / d;
              p.x -= dx * f;
              p.y -= dy * f;
              q.x += dx * f;
              q.y += dy * f;
            }
          }
      const llave = i + j * 10000;
      if (!cells.has(llave)) cells.set(llave, []);
      cells.get(llave).push(p);
    }
    for (const [a, b] of arcos) {
      const dx = b.x - a.x,
        dy = b.y - a.y,
        d = Math.hypot(dx, dy) || 1,
        k = (a.cx === b.cx ? 0.05 : 0.002) * (1 - 19 / d);
      a.x += dx * k;
      a.y += dy * k;
      b.x -= dx * k;
      b.y -= dy * k;
    }
  }
  for (const p of m.values()) {
    p.x = cl(p.x, 12, w - 12);
    p.y = cl(p.y, 12, h - 12);
  }
  let s = centros
    .map(
      ({ a, x, y }) =>
        `<circle cx="${x}" cy="${y}" r="${Math.min(w, h) * 0.122}" fill="${a.color}" fill-opacity=".044"/>`,
    )
    .join('');
  for (const [a, b] of arcos) {
    const enc = a.n === sel || b.n === sel;
    s += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${enc ? 'var(--gold)' : colorMapa(A[a.n.area])}" stroke-opacity="${enc ? 1 : sel ? 0.09 : 0.29}" stroke-width="${enc ? 2 : 0.85}"/>`;
  }
  for (const p of m.values()) s += punto(p.n, p.x, p.y, 2.4 + p.n.peso * 0.62);
  for (const { a, x, y, i } of centros)
    if (ns.some((n) => n.area === a.id))
      s +=
        '<g class="haloTexto">' +
        rotulo(x, cl(y - Math.min(54, h * 0.096), 20, h - 8), zonas[i], colorMapa(a), 'middle', 14) +
        '</g>';
  svg(w, h, s);
}
function rio(ns) {
  encabezado('Cada columna representa un periodo. Desde 1850, cada columna abarca una década.', ns);
  const grupos = [-10000, 1, 1500, 1800, ...Array.from({ length: 18 }, (_, i) => 1850 + i * 10)];
  const gruposN = ns.map((n) => grupos.findLastIndex((v) => n.year >= v));
  const w = Math.max(1260, mapa.clientWidth),
    h = Math.max(560, mapa.clientHeight),
    dx = (w - 156) / grupos.length,
    dy = (h - 50) / 10;
  let s = '';
  grupos.forEach((v, i) => {
    const x = 135 + i * dx;
    s += rotulo(x, 25, v === -10000 ? 'a. C.' : v === 1 ? '1' : v, 'var(--mute)', 'middle', 12);
    s += `<path d="M${x - dx * 0.5},34V${h}" stroke="var(--line)" stroke-dasharray="2 6"/>`;
  });
  AREAS.forEach((a, i) => {
    const y = 46 + (i + 0.5) * dy,
      c = colorMapa(a);
    s +=
      rotulo(8, y + 5, zonas[i], c) +
      `<path d="M110,${y}H${w - 8}" stroke="${c}" stroke-width="1.2" opacity=".52"/>`;
    grupos.forEach((_, j) => {
      const lista = ns.filter((n, k) => n.area === a.id && gruposN[k] === j).sort(orden);
      const cols = Math.ceil(Math.sqrt(lista.length)),
        rows = Math.ceil(lista.length / cols),
        paso = Math.min(dx / cols, dy / (rows + 1), 11);
      lista.forEach(
        (n, k) =>
          (s += punto(
            n,
            135 + j * dx + ((k % cols) - (cols - 1) / 2) * paso,
            y + (Math.floor(k / cols) - (rows - 1) / 2) * paso,
            Math.min(4.6, paso * 0.44),
          )),
      );
    });
  });
  svg(w, h, s);
}
const opcionesArea = (act) =>
  AREAS.map((a) => `<option value="${a.id}" ${a.id === act ? 'selected' : ''}>${esc(a.name)}</option>`).join(
    '',
  );
function arbol(ns) {
  const a = A[estadoRama.area] || A[sel?.area] || A[ns[0]?.area] || AREAS[0];
  const ramas = a.strands
    .map((nom, i) => ({ nom, i, n: ns.filter((n) => n.area === a.id && n.strand === i).sort(orden) }))
    .filter((r) => estadoRama.rama === '' || r.i === +estadoRama.rama);
  encabezado(
    'Cada rama está en orden temporal. El recorrido empieza en el registro más antiguo disponible.',
    ns.filter((n) => n.area === a.id),
    `<select id="familia" aria-label="Área del árbol">${opcionesArea(a.id)}</select><select id="rama" aria-label="Linaje"><option value="">Todos los linajes</option>${a.strands.map((s, i) => `<option value="${i}" ${String(i) === estadoRama.rama ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>`,
  );
  $('#familia').onchange = (e) => {
    estadoRama.area = e.target.value;
    estadoRama.rama = '';
    dibujar();
  };
  $('#rama').onchange = (e) => {
    estadoRama.area = a.id;
    estadoRama.rama = e.target.value;
    dibujar();
  };
  const w = Math.max(mapa.clientWidth, ramas.length * 278),
    step = w / ramas.length;
  let s = rotulo(w / 2, 30, a.name, colorMapa(a), 'middle', 16);
  ramas.forEach(({ nom, n }, j) => {
    const x = step * (j + 0.5),
      c = colorMapa(a);
    s += `<path d="M${w / 2},40 C${w / 2},66 ${x},42 ${x},76" fill="none" stroke="${c}"/>`;
    s += rotulo(x, 92, nom.length > 37 ? nom.slice(0, 35) + '…' : nom, c, 'middle', 13);
    if (!n.length) s += rotulo(x, 136, 'Sin coincidencias', 'var(--mute)', 'middle');
    n.forEach((p, k) => {
      const y = 142 + k * 62,
        tx = x - 112;
      s +=
        `<path d="M${k ? tx : x} ${k ? y - 62 : 101} Q${tx} ${y - 42} ${tx} ${y}" stroke="${c}" fill="none" opacity=".7"/>` +
        punto(p, tx, y, 5);
      s += `<g data-n="${p.id}" class="ramaNodo"><title>${esc(p.name)}</title><rect x="${tx + 10}" y="${y - 24}" width="225" height="51" rx="9" fill="var(--panel)" stroke="${p === sel ? c : 'var(--line)'}"/>${rotulo(tx + 20, y - 4, fmt(p.year, p.approx), c)}${rotulo(tx + 20, y + 14, p.name.length > 31 ? p.name.slice(0, 29) + '…' : p.name)}</g>`;
    });
  });
  svg(w, Math.max(mapa.clientHeight, 155 + Math.max(...ramas.map((r) => r.n.length)) * 62), s);
}
function matriz(ns) {
  const ds = [...new Set(ns.map(decada))].sort((a, b) => a - b);
  encabezado(
    'Arriba, tecnologías por década. Abajo, porcentaje con IA. El color se intensifica con el recuento. Abre una celda para ver sus fichas.',
    ns,
  );
  const celdas = AREAS.map((a) => ds.map((d) => ns.filter((n) => n.area === a.id && decada(n) === d)));
  const max = Math.max(1, ...celdas.flat().map((c) => c.length));
  mapa.innerHTML = `<table id="calor"><thead><tr><th scope="col">Área / década</th>${ds.map((d) => '<th scope="col">' + fmt(d) + '</th>').join('')}</tr></thead><tbody>${AREAS.map(
    (a, i) =>
      `<tr><th scope="row" style="color:${colorMapa(a)}">${zonas[i]}</th>${celdas[i]
        .map((c, j) => {
          const pct = c.length ? Math.round((100 * c.filter((n) => n.ai).length) / c.length) : 0;
          return (
            '<td>' +
            (c.length
              ? `<button class="${sel && c.includes(sel) ? 'activo' : ''}" data-celda="${i},${j}" style="--f:${Math.round(Math.sqrt(c.length / max) * 76 + 14)}%" aria-label="${a.name}, década ${ds[j]}, ${c.length} tecnologías, ${pct}% con IA">${c.length}<small>${pct}%</small></button>`
              : '·') +
            '</td>'
          );
        })
        .join('')}</tr>`,
  ).join('')}</tbody></table>`;
  mapa.querySelectorAll('[data-celda]').forEach(
    (b) =>
      (b.onclick = () => {
        const [i, j] = b.dataset.celda.split(',').map(Number);
        listado(AREAS[i].name + ' · ' + fmt(ds[j]), celdas[i][j].sort(orden));
      }),
  );
}
function dibujar() {
  if (mascara === 'oceano') return;
  const ns = N.filter(nodeOn);
  if (!ns.length) {
    encabezado('Prueba a quitar algún filtro o avanzar en el tiempo.', ns);
    mapa.innerHTML = '<p>Sin coincidencias.</p>';
    return;
  }
  const antes = mapa.dataset.ultima !== mascara;
  mapa.dataset.ultima = mascara;
  ({ rio, arbol, matriz, constelacion: red })[mascara](ns);
  const marca = mapa.querySelector('.activo');
  if (marca)
    marca.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'instant' : 'smooth' });
  else if (antes) mapa.scrollLeft = mascara === 'matriz' ? mapa.scrollWidth : 0;
}
let pendiente = 0;
repintar = () => {
  if (pendiente) return;
  pendiente = requestAnimationFrame(() => {
    pendiente = 0;
    ubicacion();
    dibujar();
  });
};
function cambiarVista(k, guardar = true) {
  k = nombres[k] || k;
  if (!Object.hasOwn(paleta, k)) return;
  mascara = k;
  $('#mascara').value = k;
  plano.hidden = k === 'oceano';
  document.body.classList.toggle('dos', !plano.hidden);
  updCount();
  if (guardar) registrar();
  repintar();
}
mapa.onclick = (e) => {
  const n = e.target.closest('[data-n]');
  if (n) focusItem(byId[n.dataset.n]);
};
mapa.addEventListener('keydown', (e) => {
  if (['Enter', ' '].includes(e.key) && e.target.dataset.n) {
    e.preventDefault();
    focusItem(byId[e.target.dataset.n]);
    card.focus({ preventScroll: true });
  }
});
$('#mascara').onchange = (e) => cambiarVista(e.target.value);
addEventListener('resize', repintar);
