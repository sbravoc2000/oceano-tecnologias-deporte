// Diagramas vectoriales originales. Son esquemas conceptuales sin escala.
function plano(n) {
  const k = n.area || 'da',
    w = 600,
    h = 230;
  let lineas = '';
  const linea = (d, cl = '') => (lineas += `<path d="${d}" class="${cl}"/>`);
  const punto = (x, y, r = 5) => (lineas += `<circle cx="${x}" cy="${y}" r="${r}" class="lpunto"/>`);
  const caja = (x, y, a, b, r = 3) =>
    (lineas += `<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${r}" />`);
  const label = (x, y, s) => (lineas += `<text x="${x}" y="${y}">${esc(s)}</text>`);
  const onda = (x, y, a, b, f) =>
    linea(
      Array.from(
        { length: 110 },
        (_, i) => (i ? 'L' : 'M') + (x + (i * a) / 109) + ' ' + (y - b * f(i / 109)).toString(),
      ).join(''),
      'acento',
    );
  linea('M25 44V24H45 M555 24H575V44 M25 186V206H45 M555 206H575V186', 'fino');
  if ((k === 'ci' && n.strand === 3) || ['smartinsole', 'velostat'].includes(n.id)) {
    for (let j = 0; j < 2; j++) {
      const a = 184 + 205 * j;
      linea(`M${a} 23c-53 0-70 35-42 85s-5 83 37 98 48-27 37-79 47-104-32-104Z`);
      for (let i = 0; i < 29; i++) {
        const y = 49 + Math.floor(i / 5) * 25;
        const x = a + ((i % 5) - 2) * (y < 99 ? 16 : 9);
        punto(x, y, 2.2 + (1 + Math.sin(i + 1.6 * j)) * 2.2);
      }
    }
    label(450, 118, 'P = F / A');
  } else if (k === 'ci') {
    for (let i = 0; i < 2; i++) {
      const y = 79 + 77 * i;
      linea(`M48 ${y}l146 -37 111 27 -146 39z m0 0v10l111 29 146-38v-11 M159 ${y + 29}v10`);
    }
    for (let [x, y] of [
      [86, 91],
      [179, 110],
      [267, 85],
      [193, 64],
    ]) {
      linea(`M${x} ${y + 11}v58`, 'fino');
      caja(x - 8, y + 28, 16, 21);
      punto(x, y + 38, 4);
    }
    linea('M175 16V61 M165 50L175 61L185 50 M330 49V178H554');
    label(185, 27, 'Fz');
    label(341, 48, 'N');
    label(544, 198, 't');
    onda(
      332,
      172,
      215,
      110,
      (x) => 0.06 + Math.exp(-((x - 0.28) ** 2) / 0.008) + 0.68 * Math.exp(-((x - 0.73) ** 2) / 0.023),
    );
  } else if (k === 'im') {
    caja(54, 54, 62, 113, 9);
    caja(59, 63, 52, 92);
    punto(85, 161, 2);
    linea('M116 106L444 33M116 106L428 197', 'fino');
    for (let i = 0; i < 3; i++) {
      const x = i * 114 + 193;
      const nodos = [
        [x + 11, 61],
        [x + 25, 102],
        [x, 137],
        [x - 25 - i * 4, 177],
        [x + 52, 133],
        [x + 49 + i * 11, 177],
        [x + 41, 76],
        [x + 61, 94],
      ];
      linea(
        `M${nodos.slice(0, 4).join(' L')} M${nodos[1]}L${nodos.slice(4, 6).join(' L')}M${nodos[0]}L${nodos.slice(6).join(' L')}`,
      );
      punto(x + 6, 45, 10);
      nodos.forEach((p) => punto(...p, 4));
    }
    label(494, 107, 'θ');
    linea('M469 108A35 35 0 0 1 496 132', 'acento');
  } else if (k === 'wb' || k === 'el') {
    for (let z = 0; z < 3; z++) {
      const a = 64 + z * 63,
        b = 48 + z * 24;
      caja(a, b, 130, 87, 6);
      caja(a + 37, b + 22, 56, 44);
      for (let j = 0; j < 8; j++) linea(`M${a + 6 + j * 16} ${b}v-10`);
    }
    for (let i = 0; i < 3; i++)
      onda(355, 68 + 50 * i, 180, 17, (x) => Math.sin((i + 1) * x * 10) * (1 - 0.7 * x));
    label(550, 68, 'x');
    label(550, 118, 'y');
    label(550, 168, 'z');
    punto(258, 143);
  } else if (k === 'eq') {
    for (let i = 0; i < 3; i++) {
      const y = 81 + i * 46;
      linea(
        `M74 ${y}q36 -32 72 -6t124 -18l62 9q29 13 77 6t96 17q6 23-63 25L101 ${y + 23}Q64 ${y + 18}74 ${y}Z`,
      );
      for (let j = 0; j < 23; j++) linea(`M${116 + j * 15} ${y + 8}l-8 11`, 'fino');
    }
    linea('M166 115V100 M316 132V87 M439 102V121', 'acento');
  } else if (k === 'fi' || k === 'se') {
    for (let i = 0; i < 2; i++) {
      onda(56, 80 + i * 85, 491, 46, (x) => {
        const y = (x * 4) % 1;
        return (
          (k === 'fi'
            ? Math.exp(-((y - 0.4) ** 2) / 0.001) -
              0.52 * Math.exp(-((y - 0.45) ** 2) / 0.003) +
              0.35 * Math.exp(-((y - 0.72) ** 2) / 0.012)
            : 0.51 * Math.sin(x * 21)) + (i === 0 ? 0.14 * Math.sin(x * 195) : 0)
        );
      });
    }
    label(43, 40, 'x(t)');
    label(43, 126, 'y(t)');
    linea('M53 80H550 M53 165H550', 'fino');
  } else if (k === 'tr' || n.id === 'tacticai') {
    caja(92, 23, 416, 182);
    caja(92, 68, 74, 92);
    caja(434, 68, 74, 92);
    linea('M300 23V205 M300 85a30 30 0 1 1 0 60a30 30 0 1 1 0 -60');
    const tray = [
      [111, 124],
      [184, 93],
      [221, 127],
      [290, 68],
      [361, 55],
      [403, 153],
      [476, 124],
    ];
    linea('M' + tray.join('L'), 'acento');
    tray.forEach((x) => punto(...x, 5));
  } else {
    const pos = (i, j) => [92 + i * 139, 116 + (j - (4 - i) / 2) * 38];
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 5 - i; j++) {
        if (i < 3) for (let a = 0; a < 4 - i; a++) linea(`M${pos(i, j)}L${pos(i + 1, a)}`, 'fino');
        punto(...pos(i, j), 7);
      }
  }
  return `<svg class="diagrama8" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(L(areasGuia[k]))}">${lineas}</svg>`;
}
