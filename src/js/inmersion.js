// Guías del océano. Todas las transferencias comparten un solo lote de puntos.
const inmersion = (() => {
  const boton = $('#guiaMar'),
    ventana = $('#mar8'),
    audioBtn = $('#sonar8');
  let audio,
    vol,
    filtro,
    quiere = false,
    suspendido = false;
  function menu() {
    $('#roles8').innerHTML = taller
      .animalNames()
      .map(
        (s, k) =>
          `<button data-mar="${k}">${taller.anim(k)}<span><strong>${esc(s)}</strong><small>${esc(taller.roles()[k])}</small></span></button>`,
      )
      .join('');
    ventana.showModal();
  }
  boton.onclick = menu;
  $('#salirMar').onclick = () => ventana.close();
  ventana.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mar]');
    if (b) {
      ventana.close();
      taller.animal(+b.dataset.mar);
    }
  });
  function entorno() {
    if (!audio) return;
    const paro =
      document.hidden ||
      !$('#inicio').hidden ||
      taller.activo() ||
      mascara !== 'oceano' ||
      CAT.isOpen() ||
      !quiere;
    if (paro !== suspendido) {
      suspendido = paro;
      vol.gain.setTargetAtTime(paro ? 0 : 0.113, audio.currentTime, 0.16);
      if (!paro) audio.resume().catch(() => {});
      else
        setTimeout(() => {
          if (suspendido) audio.suspend().catch(() => {});
        }, 850);
    }
  }
  audioBtn.onclick = async () => {
    try {
      if (!audio) {
        const A8 = window.AudioContext || window.webkitAudioContext;
        audio = new A8();
        vol = audio.createGain();
        vol.gain.value = 0;
        vol.connect(audio.destination);
        suspendido = true;
        const buf = audio.createBuffer(1, 4 * audio.sampleRate, audio.sampleRate);
        const d = buf.getChannelData(0);
        for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
        const oleaje = audio.createBufferSource();
        oleaje.buffer = buf;
        oleaje.loop = true;
        filtro = audio.createBiquadFilter();
        filtro.type = 'lowpass';
        filtro.frequency.value = 610;
        filtro.Q.value = 0.2;
        oleaje.connect(filtro);
        filtro.connect(vol);
        oleaje.start();
        const onda = audio.createOscillator(),
          nivel = audio.createGain();
        nivel.gain.value = 68;
        onda.frequency.value = 0.16;
        onda.connect(nivel);
        nivel.connect(filtro.frequency);
        onda.start();
        for (const hz of [99, 99.13, 148.5]) {
          const seno = audio.createOscillator(),
            v = audio.createGain();
          seno.frequency.value = hz;
          v.gain.value = 0.064;
          seno.connect(v);
          v.connect(vol);
          seno.start();
        }
      }
      quiere = !quiere;
      if (quiere) await audio.resume();
      entorno();
      audioBtn.setAttribute('aria-pressed', quiere);
      audioBtn.textContent = quiere ? 'Silenciar océano' : 'Activar sonido';
      $('#silenciar8').hidden = !quiere;
    } catch {
      audioBtn.textContent = 'Audio no disponible';
      audioBtn.disabled = true;
    }
  };
  $('#silenciar8').onclick = () => audioBtn.click();
  document.addEventListener('visibilitychange', entorno);
  addEventListener('keydown', (e) => {
    if (
      e.key.length !== 1 ||
      !$('#inicio').hidden ||
      taller.activo() ||
      document.querySelector('dialog[open]') ||
      mascara !== 'oceano' ||
      presOn ||
      CAT.isOpen() ||
      galeria.activa() ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey ||
      e.target.closest('textarea,input,select,[contenteditable]')
    )
      return;
    const k = e.key.toLowerCase();
    if (!'wasd'.includes(k)) return;
    if (k === 'w' || k === 's') G.dist = cl(G.dist * (k === 'w' ? 0.91 : 1.1), MIND, 440);
    if (k === 'a' || k === 'd') G.az += k === 'a' ? 0.095 : -0.095;
    lastI = performance.now();
    e.preventDefault();
  });
  const pos = new THREE.BufferAttribute(new Float32Array(XE.length * 3), 3);
  pos.setUsage(THREE.DynamicDrawUsage);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', pos);
  const estrellas = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      color: 0x89ffef,
      map: glowT,
      transparent: true,
      depthWrite: false,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      size: 3.6,
    }),
  );
  estrellas.frustumCulled = false;
  scene.add(estrellas);
  const u = V(0, 0, 0);
  let total = 0,
    prof = -1;
  function corriente(x, c, t) {
    if (x.e.kind !== 'Transferencia') return;
    c.getPoint((t * 0.116 + x.i * 0.379) % 1, u);
    pos.setXYZ(total++, u.x, u.y, u.z);
  }
  function paso(y) {
    estrellas.visible = total > 0;
    geo.setDrawRange(0, total);
    if (total) pos.needsUpdate = true;
    total = 0;
    const nivel = cl(Math.round((40 - y) / 2.4), 0, 100);
    if (prof !== nivel) {
      prof = nivel;
      $('#tank').style.setProperty('--profundidad', prof / 100);
      if (filtro) filtro.frequency.setTargetAtTime(850 - 6 * prof, audio.currentTime, 0.35);
    }
    $('#tank').classList.toggle('quieto8', FROZEN || QLOW);
  }
  return { paso, corriente, entorno };
})();
