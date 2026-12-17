// ---------- enlaces directos y QR
const PUB = 'https://sbravoc2000.github.io/oceano-tecnologias-deporte/';
const linkFor = (f) =>
  (/github\.io$/.test(location.hostname) || location.protocol === 'file:' || location.hostname === 'localhost'
    ? location.href.split(/[?#]/)[0]
    : PUB) +
  '#' +
  f;
const shareBtn = (f) => `<button class="act" data-share="${esc(f)}">Enlace y QR</button>`;
const loadQR = async () => !!window.qrcode;
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-share]');
  if (!b) return;
  const box = b.closest('.card');
  let sh = box.querySelector('.share');
  if (sh) {
    sh.remove();
    return;
  }
  const url = linkFor(b.dataset.share);
  sh = document.createElement('div');
  sh.className = 'share';
  sh.innerHTML = `<label class="sr" for="shu">Enlace a esta vista</label><input id="shu" readonly value="${esc(url)}"><div class="row"><button class="act" data-copy>Copiar enlace</button><span class="note2" role="status"></span></div><div class="qr" aria-label="Código QR de este enlace"></div>`;
  (b.closest('.row') || b).after(sh);
  sh.querySelector('[data-copy]').onclick = async () => {
    const st = sh.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(url);
      st.textContent = 'Enlace copiado.';
    } catch (_) {
      sh.querySelector('input').select();
      st.textContent = 'Selecciónalo y cópialo.';
    }
  };
  if ((await loadQR()) && window.qrcode) {
    const q = qrcode(0, 'M');
    q.addData(url);
    q.make();
    sh.querySelector('.qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
  } else sh.querySelector('.qr').remove();
});
