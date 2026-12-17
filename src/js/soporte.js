const GLOK = (() => {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) {
    return false;
  }
})();
const KL = {
  Evolución: ['Antecesor en el linaje', 'Sucesor en el linaje'],
  Convergencia: ['Integra', 'Converge en'],
  'Impulso IA': ['Impulsado por IA', 'Impulsa con IA'],
  Transferencia: ['Viene de', 'Transfiere a'],
  Regulación: ['Responde a', 'Provoca la norma'],
  Habilita: ['Se apoya en', 'Habilita a'],
};
// Una conexión «Evolución» entre registros del mismo año solo ordena una serie: no indica quién antecede a quién.
const klab = (k, d, a, b) => (k === 'Evolución' && a && b && a.year === b.year ? 'Mismo año en la serie' : KL[k][d]);

let cambioEntrada;
if (!GLOK || !window.THREE) {
  portadilla.ocultar();
  noGL('WebGL no está disponible en este equipo.');
  taller.hash();
  addEventListener('hashchange',()=>{if(!taller.hash())taller.cerrar(false)});
  document.getElementById('volver').onclick = () => CAT.open();
} else {
  addEventListener('hashchange', () => {
    if(taller.hash())return;
    taller.cerrar(false);
    portadilla.ocultar();
    if (!cambioEntrada) iniciarMotor();
    cambioEntrada('directo', 'oceano');
  });
  portadilla.preparar((accion, mascara) => {
    if(accion==='directo'&&location.hash.startsWith('#lab=')){
      portadilla.mostrar();
      taller.hash();return
    }
    portadilla.ocultar();
    if (!cambioEntrada) iniciarMotor();
    cambioEntrada(accion, mascara);
  });
}
