// La lámina y sus tres entradas funcionan antes de construir la escena.
const portadilla = (() => {
  const porId = (id) => document.getElementById(id),
    inicio = porId('inicio'),
    visto = 'oceano.inicio.visto';
  const opciones = {
    oceano: ['Océano', 'Sumérgete en el mapa 3D'],
    constelacion: ['Constelación', 'Sigue las conexiones'],
    rio: ['Río del tiempo', 'Compara épocas y áreas'],
    arbol: ['Árbol de linajes', 'Recorre los orígenes'],
    matriz: ['Matriz', 'Observa la presencia de IA'],
  };
  let actual = 'oceano',
    entrar = null,
    accion = null,
    creada = false,
    fig = 0;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ejemplos = NATACION_INTEGRADA;
  function abrir(k) {
    accion = k;
    if (entrar) entrar(k, actual);
  }
  function verEjemplo() {
    abrir('nodo=' + ejemplos[fig].id);
  }
  function destacar(i) {
    fig = (i + ejemplos.length) % ejemplos.length;
    const n = ejemplos[fig];
    porId('numFigura').textContent = '0' + (fig + 1) + '/0' + ejemplos.length;
    porId('detalleFigura').textContent = n.nombre + ' · ' + n.year;
    porId('verFigura').setAttribute('aria-label', 'Abrir ficha de ' + n.ficha);
    porId('anotaciones')
      .querySelectorAll('button')
      .forEach((b, k) => b.setAttribute('aria-current', k === fig ? 'true' : 'false'));
  }
  function figura() {
    ejemplos.forEach((n, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Ver ' + n.ficha + ' (' + n.year + ')');
      b.innerHTML = '<span>' + (i + 1) + '</span>';
      b.onmouseenter = b.onfocus = () => destacar(i);
      b.onclick = () => {
        destacar(i);
        verEjemplo();
      };
      porId('anotaciones').append(b);
    });
    porId('figAnt').onclick = () => destacar(fig - 1);
    porId('figSig').onclick = () => destacar(fig + 1);
    porId('verFigura').onclick = verEjemplo;
    destacar(0);
  }
  function marca(k) {
    actual = k;
    porId('expVista').textContent = opciones[k][1];
    porId('entrar').setAttribute('aria-label', 'Explorar libremente en ' + opciones[k][0]);
    inicio
      .querySelectorAll('[data-elegir]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.elegir === k));
  }
  // Cinco dibujos de un solo color, como signos de una leyenda cartográfica.
  function simbolo(i) {
    let s = '';
    const linea = (d) => (s += `<path d="${d}"/>`);
    const punto = (x, y, r) =>
      (s += `<circle fill="currentColor" stroke="none" cx="${x}" cy="${y}" r="${r}"/>`);
    if (i === 0) {
      linea('M7 25C7 0 53 0 53 25Q31 20 7 25ZM7 25Q30 31 53 25');
      for (let j = -2; j <= 2; j++) {
        linea(`M30 6 Q${30 + j * 9} 10 ${30 + j * 9.8} 23`);
        const x = 30 + j * 8;
        linea(`M${x} 27 c5 7 -6 11 ${j} ${21 - Math.abs(j) * 2}`);
      }
    }
    if (i === 1) {
      linea('M7 30 19 12 40 7 54 28 37 43 7 30 32 25 19 12M40 7 32 25 54 28M37 43 32 25');
      for (const [x, y, r] of [
        [7, 30, 3],
        [19, 12, 3.6],
        [40, 7, 3],
        [54, 28, 3.2],
        [37, 43, 2.8],
        [32, 25, 4.5],
      ])
        punto(x, y, r);
    }
    if (i === 2) {
      for (let j = 0; j < 5; j++)
        linea(`M3 ${12 + j * 7} C19 ${1 + j * 7} 40 ${22 + j * 7} 57 ${10 + j * 7}`);
      punto(14, 9.6, 2.7);
      punto(38, 27, 3);
      punto(25, 39, 2.6);
    }
    if (i === 3) {
      linea('M30 46V34Q30 28 16 25V14M30 34Q30 28 45 25V14M7 7V14H24V7M37 7V14H54V7M30 33V20');
      for (const x of [7, 24, 37, 54]) punto(x, 7, 2.8);
      for (const [x, y] of [
        [16, 23],
        [45, 23],
        [30, 19],
        [30, 33],
        [30, 45],
      ])
        punto(x, y, 2.5);
    }
    if (i === 4)
      for (let j = 0; j < 5; j++)
        for (let k = 0; k < 6; k++)
          punto(7 + k * 9, 8 + j * 9, 0.85 + 3.1 * (1 + Math.sin(k * 0.91 - j * 1.1)) * 0.5);
    return `<svg aria-hidden="true" width="60" height="52" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 60 52">${s}</svg>`;
  }
  function mostrar(k = 'oceano') {
    porId('app').inert = true;
    inicio.hidden = false;
    inicio.scrollTop = 0;
    if (!creada) {
      creada = true;
      figura();
      Object.keys(opciones).forEach((id, i) => {
        const b = document.createElement('button');
        b.dataset.elegir = id;
        b.innerHTML = simbolo(i) + '<span>' + opciones[id][0] + '</span>';
        b.onclick = () => marca(id);
        porId('previas').append(b);
      });
      const nums = CIFRAS_INTEGRADAS;
      const t0 = performance.now();
      const cifras = inicio.querySelectorAll('[data-count]');
      function contar(t) {
        const u = quieto ? 1 : Math.min(1, Math.max(0, t - t0) / 950);
        cifras.forEach(
          (b) =>
            (b.textContent = String(Math.round(nums[b.dataset.count] * (1 - (1 - u) ** 3))).replace(
              /(\d)(?=\d{3}$)/g,
              '$1\u2009',
            )),
        );
        if (u < 1) requestAnimationFrame(contar);
      }
      contar(t0);
    }
    marca(k);
  }
  function ocultar() {
    if (tutorial.open) tutorial.close();
    inicio.hidden = true;
    porId('app').inert = false;
  }
  try {
    porId('omitir').checked = localStorage.getItem(visto) === 'true';
  } catch {}
  porId('omitir').onchange = (e) => {
    try {
      localStorage.setItem(visto, String(e.target.checked));
    } catch {}
  };
  const tutorial = porId('tutorial');
  const video = porId('videoTutorial');
  porId('verTutorial').onclick = () => {
    // YouTube requiere un origen HTTP(S) para identificar el sitio que lo integra.
    const local = location.protocol === 'file:' || !navigator.onLine;
    porId('tutorialLocal').hidden = !local;
    tutorial.querySelector('details').open = local;
    tutorial.showModal();
    tutorial.scrollTop = 0;
    if (local) return;
    const frame = document.createElement('iframe');
    frame.title = 'Océano de tecnologías del deporte · Tutorial de 87 segundos';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/wPsc6LhhKyI?autoplay=1&playsinline=1&rel=0';
    video.replaceChildren(frame);
  };
  tutorial.onclose = () => {
    if (!tutorial.open) video.replaceChildren();
  };
  porId('citar').onclick = () => porId('cita').showModal();
  inicio.querySelectorAll('[data-ir]').forEach((b) => (b.onclick = () => abrir(b.dataset.ir)));
  addEventListener(
    'keydown',
    (e) => {
      if (inicio.hidden || document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === '/') {
        e.preventDefault();
        abrir('buscar');
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        if (e.target.closest('#previas')) {
          const lista = [...porId('previas').children];
          const i = lista.indexOf(e.target);
          const b = lista[(i + lista.length + (e.key === 'ArrowRight' ? 1 : -1)) % lista.length];
          b.click();
          b.focus();
        } else destacar(fig + (e.key === 'ArrowRight' ? 1 : -1));
      }
    },
    true,
  );
  if (!location.hash && !porId('omitir').checked) mostrar();
  return {
    mostrar,
    ocultar,
    preparar(fn) {
      entrar = fn;
      if (accion) fn(accion, actual);
      else if (inicio.hidden) fn('directo', 'oceano');
    },
  };
})();
