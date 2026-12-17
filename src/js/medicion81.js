// La imagen original permanece en el navegador. Solo se exportan coordenadas.
let descartarMedio81 = () => {};
function medicion81() {
  return `<details class="medir81" id="medir81"><summary>Medir en mi imagen o vídeo</summary>
 <p>Herramienta experimental de Océano para practicar el marcado manual. Usa únicamente material autorizado y sin identificadores. El archivo se procesa en esta pestaña y se descarta al cambiar de ficha o salir.</p>
 <label>Abrir archivo local<input id="medio81" type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm,video/quicktime"></label>
 <button id="muestra81" class="ghost" type="button">Practicar con una figura</button>
 <div id="vmedio81" hidden><div id="vclip81" hidden><video muted playsinline controls preload="auto"></video><button type="button" class="ghost" id="foto81">Fijar este instante</button></div>
 <div id="toma81" hidden>
 <p>Marca un punto inferior y uno superior de una referencia vertical, después la cadera y el hombro. Usa una vista perpendicular al plano del movimiento.</p>
 <div id="lienzo81"><canvas id="luz81" tabindex="0" aria-label="Marcar en imagen. Usa flechas para moverte, Mayús para pasos grandes y la tecla Intro para fijar cada punto."></canvas></div>
 <p id="aviso81" role="status"></p>
 <div class="l-row"><button id="deshacer81" class="ghost" type="button">Deshacer</button><button id="borrar81" class="ghost" type="button">Repetir</button><button id="csv81" class="primary" type="button" disabled>Descargar CSV ↓</button></div>
 <small>Ángulo entre la vertical marcada y el segmento cadera–hombro, de 0 a 180°. Las coordenadas en píxeles se miden desde la esquina superior izquierda. Revisar perspectiva y precisión antes de interpretar.</small></div>
 <button id="soltar81" class="plain8" type="button">Quitar archivo y marcas</button></div><p id="fallo81" role="alert"></p></details>`;
}
function activarMedicion81() {
  if (!$('#medio81')) return;
  const zona = $('#medir81'),
    seleccion = $('#medio81'),
    video = $('#vclip81 video'),
    canvas = $('#luz81'),
    ctx = canvas.getContext('2d');
  const fondo = document.createElement('canvas'),
    guia = ['Base de la vertical', 'Extremo superior de la vertical', 'Cadera', 'Hombro'];
  let puntos = [],
    url = '',
    t = '',
    val = null,
    muestra = false,
    cursor = null;
  const error = (msg) => {
    $('#fallo81').textContent = msg;
  };
  function limpia() {
    video.pause();
    video.onerror = null;
    video.removeAttribute('src');
    video.load();
    if (url) URL.revokeObjectURL(url);
    url = '';
    fondo.width = canvas.width = 1;
    fondo.height = canvas.height = 1;
    puntos = [];
    val = null;
    cursor = null;
    seleccion.value = '';
    for (const el of zona.querySelectorAll('#vmedio81,#vclip81,#toma81')) el.hidden = true;
    zona.querySelector('#fallo81').textContent = '';
  }
  descartarMedio81 = limpia;
  function pintar() {
    const w = canvas.width,
      h = canvas.height,
      unidad = w / Math.max(210, canvas.clientWidth);
    ctx.drawImage(fondo, 0, 0);
    val = null;
    if (puntos.length === 4) {
      const [a, b, c, d] = puntos,
        A = b[0] - a[0],
        B = b[1] - a[1],
        C = d[0] - c[0],
        D = d[1] - c[1];
      val = (Math.atan2(Math.abs(A * D - B * C), A * C + B * D) * 180) / Math.PI;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(...c);
      ctx.lineTo(c[0] + A, c[1] + B);
      ctx.setLineDash([7 * unidad, 4 * unidad]);
      ctx.strokeStyle = '#53ffe4';
      ctx.lineWidth = 2 * unidad;
      ctx.stroke();
      ctx.restore();
    }
    for (const [i, [x, y]] of puntos.entries()) {
      const color = i < 2 ? '#65fce3' : '#ffbe5f';
      if (i % 2) {
        ctx.beginPath();
        ctx.moveTo(...puntos[i - 1]);
        ctx.lineTo(x, y);
        ctx.strokeStyle = '#04223c';
        ctx.lineWidth = 4 * unidad;
        ctx.stroke();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2 * unidad;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(x, y, 5 * unidad, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = '#052338';
      ctx.lineWidth = 1.3 * unidad;
      ctx.stroke();
    }
    if (cursor) {
      ctx.strokeStyle = '#ff2454';
      ctx.lineWidth = 2 * unidad;
      ctx.strokeRect(cursor[0] - unidad * 7, cursor[1] - unidad * 7, unidad * 14, unidad * 14);
    }
    $('#aviso81').textContent =
      (muestra ? 'Ejemplo · ' : t !== '' ? 'Tiempo solicitado ' + t + ' s · ' : '') +
      (val == null
        ? 'Marca ' + (puntos.length + 1) + ' de 4 · ' + guia[puntos.length]
        : 'Inclinación del tronco · ' + val.toFixed(1) + '°');
    $('#csv81').disabled = val === null;
    $('#deshacer81').disabled = !puntos.length;
  }
  function usar(im, w, h) {
    if (!w || !h || w * h > 24000000 || Math.max(w, h) > 8192) {
      error('Resolución no compatible. Prueba con una copia más pequeña.');
      return;
    }
    canvas.width = fondo.width = w;
    canvas.height = fondo.height = h;
    fondo.getContext('2d').drawImage(im, 0, 0, w, h);
    puntos = [];
    cursor = null;
    $('#vmedio81').hidden = $('#toma81').hidden = false;
    pintar();
    $('#toma81').scrollIntoView({ block: 'start' });
  }
  $('#foto81').onclick = () => {
    if (video.readyState < 2 || video.seeking) {
      error('Espera a que cargue el fotograma.');
      return;
    }
    error('');
    video.pause();
    t = video.currentTime.toFixed(4);
    usar(video, video.videoWidth, video.videoHeight);
  };
  $('#muestra81').onclick = () => {
    limpia();
    muestra = true;
    t = '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="684" viewBox="0 0 560 342"><rect width="560" height="342" fill="#08263c"/>${gesto81(37)}<path d="M135 80V216" stroke="#fefff9" stroke-width="4"/><circle cx="135" cy="80" r="6" fill="#70f0d0"/><circle cx="135" cy="216" r="6" fill="#70f0d0" /></svg>`;
    imagen(new Blob([svg], { type: 'image/svg+xml' }));
  };
  function imagen(f) {
    const im = new Image(),
      src = (url = URL.createObjectURL(f));
    im.onload = () => {
      if (url === src) usar(im, im.naturalWidth, im.naturalHeight);
    };
    im.onerror = () => {
      if (url === src) error('No se pudo abrir la imagen.');
    };
    im.src = src;
  }
  seleccion.onchange = () => {
    const f = seleccion.files[0];
    if (!f) return;
    limpia();
    muestra = false;
    t = '';
    if (/^image\/(png|jpeg|webp)$/.test(f.type)) imagen(f);
    else if (/^video\/(mp4|webm|quicktime)$/.test(f.type)) {
      $('#vmedio81').hidden = $('#vclip81').hidden = false;
      video.onerror = () =>
        error('Formato de vídeo no compatible en este navegador. Prueba con una captura PNG.');
      video.src = url = URL.createObjectURL(f);
    } else error('Usa una imagen PNG, JPEG o WebP, o un vídeo MP4, WebM o MOV compatible.');
  };
  function marca(x, y) {
    if (puntos.length === 4) return;
    const anterior = puntos.at(-1);
    if (puntos.length % 2 && Math.hypot(x - anterior[0], y - anterior[1]) < 2) {
      error('Los dos extremos deben estar separados al menos dos píxeles.');
      return;
    }
    error('');
    puntos.push([x, y]);
    cursor = null;
    pintar();
  }
  canvas.onclick = (e) => {
    const r = canvas.getBoundingClientRect();
    marca(((e.clientX - r.left) * canvas.width) / r.width, ((e.clientY - r.top) * canvas.height) / r.height);
  };
  canvas.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    cursor ||= [canvas.width / 2, canvas.height / 2];
    if (['Enter', ' '].includes(e.key)) return marca(...cursor);
    const paso = e.shiftKey ? 20 : 1,
      xy = e.key === 'ArrowLeft' || e.key === 'ArrowRight' ? 0 : 1;
    cursor[xy] = Math.max(
      0,
      Math.min(
        (xy ? canvas.height : canvas.width) - 1,
        cursor[xy] + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -paso : paso),
      ),
    );
    pintar();
  };
  $('#soltar81').onclick = limpia;
  $('#borrar81').onclick = () => {
    puntos = [];
    cursor = null;
    error('');
    pintar();
  };
  $('#deshacer81').onclick = () => {
    puntos.pop();
    cursor = null;
    error('');
    pintar();
  };
  $('#csv81').onclick = () => {
    if (val == null) return;
    const fila = [
      muestra ? 'ejemplo' : t ? 'video' : 'imagen',
      t,
      canvas.width,
      canvas.height,
      ...puntos.flat().map((v) => v.toFixed(3)),
      val.toFixed(3),
    ];
    descarga(
      'Oceano-angulo.csv',
      'origen,tiempo_s,ancho_px,alto_px,vertical_inferior_x,vertical_inferior_y,vertical_superior_x,vertical_superior_y,cadera_x,cadera_y,hombro_x,hombro_y,angulo_grados\n' +
        fila.join(',') +
        '\n',
      'text/csv',
    );
  };
}
