# Encargo: rehacer y mejorar el «Océano de tecnologías del deporte» (versión 7.0)

Eres el ingeniero y diseñador principal de la versión 7.0 del Océano de tecnologías del deporte. Trabaja de forma autónoma hasta terminar. Al final, otra IA (Claude) auditará tu entrega con la pauta adjunta (`3_CRITERIOS_AUDITORIA.md`).

## Contexto

- **Autor:** Sergio David Bravo Cucci. Es fisioterapeuta, investigador RENACYT, doctorando en Salud Pública y coordinador del Laboratorio de Ciencias del Movimiento (LCM) de la UPC, en Lima.
- **Uso:** la página acompaña una ponencia sobre nuevas tecnologías en el deporte. El público son estudiantes de terapia física y ciencias del deporte, docentes, entrenadores y clínicos. También se usa para explorar con libertad en el celular o la computadora.
- **Dónde funciona hoy:**
  - Página pública en GitHub Pages: https://sbravoc2000.github.io/oceano-tecnologias-deporte/
  - Repositorio: https://github.com/sbravoc2000/oceano-tecnologias-deporte (versión 6.13.0, adjunto en ZIP).
  - Artefacto público de Claude, que ofrece base de datos, descargas y modelo mediante `window.claude.use`.
- **Qué es:** un mapa 3D (Three.js r128) de 523 tecnologías, 22 pulpos de innovación, 893 conexiones y 52 documentos de evidencia.
  - La profundidad representa el tiempo: el fondo es el 10 000 a. C. y la superficie es hoy.
  - Las medusas son áreas del deporte, y un núcleo en triple hélice reúne IA, señales y matemática, y electrónica.
  - Hay varios seres: una serpiente de la evidencia, un calamar del mocap, un lobo marino de la ruta andina, un delfín guía y cinco pulpos (dorados, de la frontera, autómata, con consigna y recolector).
  - Incluye además un registro de invenciones, una cartera evaluada por TRL, un catálogo sin 3D, un modo ponencia, la calculadora de Villarreal (1919), capas de detalle y vistas para ordenar.
  - Lee `README.md`, `CHANGELOG.md` y `2_ARQUITECTURA.md` antes de tocar nada.

## Objetivo

Rehaz la página para que sea más clara, más bella, más rápida y más fácil de mantener, sin perder nada de lo que ya funciona ni la integridad de los datos. Tienes libertad para rediseñar la interfaz, la estética, la narrativa y la organización del código. No tienes libertad para inventar datos.

## Restricciones obligatorias (incumplir una es causa de rechazo)

1. **Datos.**
   - La fuente única es `src/data.py` + `src/data_v6.py`, y se genera con `python3 build.py --xlsx`. No edites `datos/oceano_datos.json` ni el Excel a mano.
   - No borres ni renombres ningún `id` existente.
   - No inventes fechas, autores, DOI ni enlaces.
   - Un nodo nuevo o una mejora a nivel A requiere una fuente primaria que hayas consultado, con su enlace en `link`. Cuando no la consultaste, usa B o C.
   - Toda referencia académica va en APA 7 con DOI cuando exista.
2. **Idioma y estilo.**
   - Español en toda la interfaz y la documentación, con mayúscula solo al inicio en los títulos (sentence case).
   - Escribe en un lenguaje claro para estudiantes.
3. **Honestidad.**
   - Las invenciones de los pulpos son hipótesis de diseño, no invenciones validadas, y los avisos de la página deben seguir diciéndolo.
   - Los niveles A, B y C miden cuán verificada está la fuente, no la validez científica.
4. **Compatibilidad.**
   - Conserva estos enlaces directos: `#nodo=`, `#ev=`, `#serpiente`, `#mocap`, `#andes`, `#cima`, `#catalogo`, `#calc`, `#escena=N`, `#vista=`, `#recolector`.
   - Conserva estas claves de `localStorage`: `oceano.inventos.v1`, `oceano.nivel`, `oceano.tour.visto`, `oceano.autonomo`, `oceano.autonomo.dia`, `oceano.recolector`, `oceano.recolector.pesos`.
   - No cambies el esquema de las invenciones (`inventos/*.json`, colección `inventos` en la base del artefacto). PUL-2026-001 debe seguir abriéndose.
   - Conserva el uso opcional de `window.claude.use('db' | 'downloads' | 'sample')` con su respaldo cuando no existe.
5. **Entrega autocontenida.**
   - `index.html` debe funcionar sin internet, con las librerías y fuentes en `vendor/`.
   - Cualquier librería nueva va en `vendor/`, con licencia compatible.
   - Si no hay WebGL, la página abre el catálogo.
6. **Accesibilidad y celular.** Mantén o mejora:
   - el uso con teclado y los atributos ARIA;
   - el respeto a `prefers-reduced-motion`;
   - el catálogo legible con lector de pantalla;
   - el menú en celulares;
   - el modo `?calidad=baja`.
7. **Funciones.** Conserva todas las de la lista de `2_ARQUITECTURA.md`. Puedes fusionar o rediseñar una función si lo justificas en el informe, pero no puedes eliminarla en silencio.

## Qué mejorar (prioridades)

1. **Comprensión en los primeros 60 segundos.** Rediseña la entrada y la jerarquía visual. Aunque hay capas, todavía hay saturación de etiquetas y seres. Propón un recorrido narrativo de unos 3 minutos para la ponencia.
2. **Arquitectura del código.** `src/index_tpl.html` es un monolito de unas 1500 líneas con variables globales. Divídelo en módulos fuente (por ejemplo `src/js/*.js` y `src/css/*.css`). `build.py` debe seguir produciendo un solo `index.html` autocontenido.
3. **Rendimiento.**
   - Meta: 50 cuadros por segundo o más en una laptop común y 30 o más en un celular de gama media.
   - Mide y documenta el antes y el después, usando `?fps`.
   - Reduce el trabajo por cuadro de las etiquetas, los hilos y las perlas.
4. **Datos.**
   - Verifica en línea los nodos C que puedas y sube a A los B que confirmes, con su enlace.
   - Amplía con cuidado el atletismo, el análisis de video, los drones y la IA de 2025 y 2026, con la misma regla de verificación.
   - Haz una lista de cada cambio en una tabla.
5. **Pruebas automáticas.**
   - Un script de validación de datos (`tests/validar_datos.py`): ids únicos, conexiones que apuntan a ids existentes, años y tipos válidos, formato de DOI y enlaces, y que ningún id de la versión 6.13 haya desaparecido.
   - Un script de humo con Playwright (`tests/humo.py`): carga sin errores de consola, cada enlace directo abre lo que debe, clic en un nodo, en una escama, en una perla y en cada pulpo, el modo ponencia, el catálogo y el celular de 390 px.
6. **Pulpo recolector.**
   - Revisa la calibración de los siete criterios y de los umbrales de decisión. Justifica tus cambios con fuentes sobre TRL y gestión de cartera.
   - Haz que la cartera se lea sola en la ponencia.

## Entregables

1. **ZIP del repositorio completo** con la misma estructura y `index.html` ya generado. El ZIP que recibes trae solo 4 capturas, para que pese menos. No borres las demás capturas del repositorio: entrega solo las nuevas o las que cambies.
2. **`CHANGELOG.md`** con la entrada 7.0.0.
3. **`docs/informe-astra-v7.md`** con:
   - el diagnóstico inicial;
   - las decisiones de diseño;
   - la lista de funciones conservadas, fusionadas o rediseñadas;
   - la tabla de cambios en los datos: id, campo, antes, después y fuente consultada con su URL;
   - las mediciones de rendimiento;
   - la salida de las pruebas;
   - lo que no hiciste;
   - los riesgos conocidos.
4. **Capturas en `capturas/`:** vista general, cima, modo ponencia, celular y catálogo.

## Forma de trabajo

- Primero escribe el diagnóstico en el informe y después implementa.
- Al terminar, ejecuta `python3 build.py --xlsx`, `python3 tests/validar_datos.py` y `python3 tests/humo.py`. Pega sus salidas en el informe.
- Si algo de este encargo es imposible, dilo en el informe en lugar de simularlo.
