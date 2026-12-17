// ---------- calculadora de Villarreal (1919): altura del salto, impulso y potencia con su modelo de fuerza constante
const CALC = {
  open() {
    const c = $('#card'),
      g = 9.81;
    c.className = 'card wide';
    c.innerHTML = `<button class="x" aria-label="Cerrar">×</button><div class="k" style="color:var(--gold)">Federico Villarreal · Lima, 1919 · § 6, pp. 26-28</div><h2>Calculadora de Villarreal: la altura del salto</h2>
  <p>En «Movimiento al alzar un fardo» Villarreal calcula el salto vertical. Si el esfuerzo muscular K (constante o su término medio) empuja el centro de gravedad a lo largo de la altura A, la velocidad al dejar el suelo cumple V² = 2g·A·(K − Q)/(P + Q), con P el peso del hombre y Q el del fardo. En el aire el cuerpo es un proyectil: h = V²/2g; sin fardo, <b>h = A·K/P</b>. De ahí concluye que salta más quien pesa poco, se encoge mucho (A grande) y desarrolla un gran esfuerzo K.</p>
  <div class="row"><button class="act go" id="cex">Ejemplo de Villarreal: P = 65 kg, h = 0,65 m</button><button class="act" id="cnow">Un salto de hoy: 70 kg, 30 cm</button></div>
  <form class="calc" onsubmit="return false"><label for="cm">Masa corporal P (kg)</label><input id="cm" type="number" min="20" max="200" step="0.1" value="70">
  <fieldset><legend class="sr">Dato del salto</legend><label><input type="radio" name="cmo" value="h" checked> Altura (cm)</label><label><input type="radio" name="cmo" value="t"> Tiempo de vuelo (ms)</label></fieldset>
  <input id="cv" type="number" min="1" max="1200" step="0.1" value="30" aria-label="Altura del salto en cm o tiempo de vuelo en ms">
  <label for="cq">Carga Q, el «fardo» (kg; 0 si salta sin carga)</label><input id="cq" type="number" min="0" max="200" step="0.5" value="0">
  <label for="ca">Altura que sube el centro de gravedad durante el impulso, A (m)</label><input id="ca" type="number" min="0.05" max="1" step="0.001" value="0.343">
  <p class="note2">Villarreal estimó A = 0,343 m como término medio de siete experiencias. En un salto con contramovimiento equivale a la profundidad del descenso, que una plataforma de fuerza o un encoder pueden medir.</p>
  <div class="res" id="cres" role="status" aria-live="polite"></div></form>
  <p class="note2" id="cnote"></p>
  <p class="warn">Modelo de fuerza constante: la plataforma de fuerza mide la curva real fuerza-tiempo, con picos mayores que esta media.</p>
  <p class="src">Fuente: Villarreal F. Trabajo mecánico del hombre. Lima: Imprenta de la Escuela de Ingenieros; 1919, § 6 «Movimiento al alzar un fardo», pp. 26-28. Tiempo de vuelo a altura: h = g·t²/8.</p>
  <div class="row">${shareBtn('calc')}</div>`;
    const f = () => {
      const m = +$('#cm').value,
        mo = c.querySelector('[name=cmo]:checked').value,
        v = +$('#cv').value,
        Q = Math.max(0, +$('#cq').value || 0),
        A = +$('#ca').value;
      if (!(m > 0 && v > 0 && A > 0)) {
        $('#cres').textContent = 'Revisa los datos.';
        return;
      }
      const h = mo === 'h' ? v / 100 : (g * Math.pow(v / 1000, 2)) / 8,
        V = Math.sqrt(2 * g * h),
        K = Q + ((m + Q) * h) / A,
        F = (m + K) * g,
        Pm = (F * V) / 2,
        tp = (2 * A) / V,
        Wk = (m + Q) * h,
        n = (x, d) => x.toLocaleString('es', { maximumFractionDigits: d, minimumFractionDigits: d });
      $('#cres').innerHTML =
        `<span>Altura del salto h</span><b>${n(h * 100, 1)} cm</b><span>Velocidad al dejar el suelo V = √(2gh)</span><b>${n(V, 2)} m/s</b><span>Esfuerzo muscular K = Q + (P + Q)·h/A</span><b>${n(K, 1)} kgf · ${n(K * g, 0)} N</b><span>Trabajo del impulso (P + Q)·h</span><b>${n(Wk, 1)} kgm · ${n(Wk * g, 0)} J</b><span>Fuerza media contra el suelo (P + K)</span><b>${n(F, 0)} N · ${n(F / (m * g), 2)} veces el peso</b><span>Duración del impulso 2A/V</span><b>${n(tp, 2)} s</b><span>Potencia media del impulso</span><b>${n(Pm, 0)} W · ${n(Pm / m, 1)} W/kg</b>`;
      $('#cnote').textContent =
        Math.abs(m - 65) < 0.01 && Math.abs(h - 0.65) < 0.001 && Q === 0
          ? 'Así lo calcula Villarreal: Lambert suponía un salto medio de 0,65 m y el peso medio del hombre es 65 kg, de modo que P·h = 42 kilográmetros, el trabajo del esfuerzo K a lo largo de A.'
          : '';
    };
    const setv = (m, h, q, a) => {
      $('#cm').value = m;
      c.querySelector('[name=cmo][value=h]').checked = true;
      $('#cv').value = h;
      $('#cq').value = q;
      $('#ca').value = a;
      f();
    };
    $('#cex').onclick = () => setv(65, 65, 0, 0.343);
    $('#cnow').onclick = () => setv(70, 30, 0, 0.343);
    c.querySelectorAll('input').forEach((i) => i.addEventListener('input', f));
    f();
    c.hidden = false;
    c.scrollTop = 0;
    c.querySelector('.x').addEventListener('click', () => {
      c.hidden = true;
    });
  },
};
