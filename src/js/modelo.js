// Estado de navegación independiente del motor de dibujo.
let mascara = 'oceano',
  repintar = () => {},
  alSeleccionar = () => {},
  iniciarRama = null;
const filtro = { pais: '', decada: '', ia: '', texto: '' };
const decada = (n) => Math.floor(n.year / 10) * 10;
const extra = (n) =>
  (!filtro.pais || n.pais === filtro.pais) &&
  (!filtro.decada || decada(n) === +filtro.decada) &&
  (!filtro.ia || +filtro.ia === n.ai) &&
  (!filtro.texto || n.busqueda.includes(filtro.texto));
const orden = (a, b) => a.year - b.year || a.name.localeCompare(b.name, 'es');
const zonas = [
  'Equipamiento',
  'Imagen',
  'Fuerza',
  'Fisiología',
  'Wearables',
  'Seguimiento',
  'Analítica',
  'Señales',
  'Electrónica',
  'IA',
];
const paleta = {
  oceano: 'Océano',
  constelacion: 'Constelación',
  rio: 'Río del tiempo',
  arbol: 'Árbol de linajes',
  matriz: 'Matriz',
};
const nombres = {
  galaxia: 'constelacion',
  constelación: 'constelacion',
  río: 'rio',
  tiempo: 'rio',
  árbol: 'arbol',
  linajes: 'arbol',
  calor: 'matriz',
  océano: 'oceano',
};
const estadoRama = { area: '', rama: '' };
const temaActual = () => document.body.dataset.tema || 'oscuro';
