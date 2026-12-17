// Superficie del agua en perspectiva. Se calcula una vez sin cargar imágenes externas.
function luzMarina() {
  const fondo = document.createElement('canvas'),
    w = (fondo.width = 1600),
    h = (fondo.height = 1000);
  const ctx = fondo.getContext('2d'),
    map = ctx.createImageData(w, h);
  let n = 394;
  const rnd = () => (n = (n * 16807) % 2147483647) / 2147483647;
  const ruido = Float32Array.from({ length: 65536 }, rnd);
  function f(x, y) {
    const a = Math.floor(x),
      b = Math.floor(y);
    let u = x - a,
      v = y - b;
    u = u * u * (3 - 2 * u);
    v = v * v * (3 - 2 * v);
    const i = (b & 255) * 256,
      j = ((b + 1) & 255) * 256;
    return (
      ((1 - u) * ruido[i + (a & 255)] + u * ruido[i + ((a + 1) & 255)]) * (1 - v) +
      ((1 - u) * ruido[j + (a & 255)] + u * ruido[j + ((a + 1) & 255)]) * v
    );
  }
  function fb(x, y) {
    return (
      0.52 * f(x, y) +
      0.28 * f(x * 2.1, y * 2.1) +
      0.134 * f(x * 4.1, y * 4.1) +
      0.066 * f(x * 8.35, y * 8.35)
    );
  }
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const y = j / h,
        x = i / w - 0.638,
        a = x / (y + 0.36),
        indice = (j * w + i) * 4;
      const l = Math.exp(-y * 3.6 - x * x * 4.6);
      const bruma = fb(x * 4, 5 * y);
      const rayos = fb(a * 9, 1 + y * 0.28) * 0.69 + fb(a * 70, y * 0.13) * 0.31;
      const v = Math.pow(rayos, 2.5) * Math.exp(-y * 3.7 - 1.6 * x * x);
      let espuma = 0;
      if (y < 0.22) {
        const z = 1 / (0.29 - y),
          u = 14 * z * x;
        const agua = fb(u + 1.6 * f(u * 0.41, z * 14), 30 * z);
        espuma = (Math.pow(agua, 4) * 4.5 - 0.22) * (1 - y / 0.22) ** 2 * l;
      }
      const b = 6 * (rnd() - 0.5) + bruma * 6;
      map.data[indice] = b * 0.46 + 9 * l + v * 110 + espuma * 148;
      map.data[indice + 1] = b + 15 + 108 * l + 149 * v + espuma * 147 + bruma * 30 * (1 - y);
      map.data[indice + 2] = b + 28 + 114 * l + 158 * v + espuma * 122 + bruma * 48 * (1 - y);
      map.data[indice + 3] = 255;
    }
  ctx.putImageData(map, 0, 0);
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4800; i++) {
    const x = rnd() * w,
      y = rnd() * h,
      r = 0.26 + Math.pow(rnd(), 4) * 1.34;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 6.29);
    ctx.fillStyle = 'rgba(140,211,235,' + (0.045 + 0.46 * rnd() ** 3) + ')';
    ctx.fill();
  }
  for (let i = 0; i < 82; i++) {
    const x = rnd() * w,
      y = rnd() * h,
      r = 3 + 10 * rnd();
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, 'rgba(135,217,241,.091)');
    grad.addColorStop(1, 'rgba(97,179,243,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  return fondo.toDataURL('image/jpeg', 0.95);
}
