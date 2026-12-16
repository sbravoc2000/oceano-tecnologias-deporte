# Encargo: rediseñar el «Océano de tecnologías del deporte» y triplicar su base (versión 7.0)

Eres el director de arte, el ingeniero principal y el documentalista de la versión 7.0 del Océano de tecnologías del deporte. Trabaja de forma autónoma hasta terminar. Al final, otra IA (Claude) auditará tu entrega con la pauta adjunta (`3_CRITERIOS_AUDITORIA.md`).

Este encargo no es retocar: es **rediseñar la experiencia visual y la organización** y **triplicar la base de tecnologías y de evidencia**, sin perder lo que ya funciona y sin inventar un solo dato.

## Contexto

- **Autor:** Sergio David Bravo Cucci. Es fisioterapeuta, investigador RENACYT, doctorando en Salud Pública y coordinador del Laboratorio de Ciencias del Movimiento (LCM) de la UPC, en Lima.
- **Uso:** la página acompaña una ponencia sobre nuevas tecnologías en el deporte. El público son estudiantes de terapia física y ciencias del deporte, docentes, entrenadores y clínicos. También se explora con libertad en el celular, la computadora y proyectada en un auditorio.
- **Dónde funciona hoy:**
  - Página pública en GitHub Pages: https://sbravoc2000.github.io/oceano-tecnologias-deporte/
  - Repositorio: https://github.com/sbravoc2000/oceano-tecnologias-deporte (versión 6.13.0, adjunto en ZIP).
  - Artefacto público de Claude, que ofrece base de datos, descargas y modelo mediante `window.claude.use`.
- **Qué es hoy:** un mapa 3D (Three.js r128) de 523 tecnologías, 22 pulpos de innovación, 893 conexiones y 52 documentos de evidencia.
  - La profundidad es el tiempo: el fondo es el 10 000 a. C. y la superficie es hoy.
  - Las medusas son áreas del deporte, y un núcleo en triple hélice reúne IA, señales y matemática, y electrónica.
  - Hay varios seres: una serpiente de la evidencia, un calamar del mocap, un lobo marino de la ruta andina, un delfín guía y cinco pulpos (dorados, de la frontera, autómata, con consigna y recolector).
  - Incluye además un registro de invenciones, una cartera evaluada por TRL, un catálogo sin 3D, un modo ponencia, la calculadora de Villarreal (1919), capas de detalle y vistas para ordenar.
  - Lee `README.md`, `CHANGELOG.md` y `2_ARQUITECTURA.md` antes de tocar nada.

## Objetivo 1: una experiencia visual de alto impacto

Quiero que quien abra la página diga «guau» en los primeros 5 segundos y entienda qué hacer en los primeros 60. Tienes libertad total para rediseñar la estética, la composición, el movimiento, la tipografía, el color y la organización de la interfaz.

### 1.1 Pantalla de inicio

- Una portada cinematográfica, con el título, una frase que explique la idea («la profundidad es el tiempo») y las cifras de la base que se animan al llegar.
- Cuatro puertas de entrada: **Explorar libremente**, **Tour guiado**, **Modo ponencia** y **Buscar una tecnología**.
- Un selector de máscara visual (ver 1.2) con una vista previa de cada una.
- Créditos, cómo citar y la versión.
- La opción «No volver a mostrar», guardada en `oceano.inicio.visto`, y el enlace `#explorar` para saltarla.
- Debe cargar rápido: la portada aparece antes de que termine de construirse la escena 3D.

### 1.2 Máscaras visuales: varias formas de ver los mismos datos

Crea al menos **cinco máscaras** que se cambian sin recargar. Todas comparten los mismos datos, los filtros, la búsqueda y la tecnología seleccionada, y cada una tiene su enlace `#mascara=nombre`.

1. **Océano:** la metáfora actual, rediseñada y más bella.
2. **Constelación o galaxia:** red de fuerzas donde las conexiones dibujan la estructura y las áreas son cúmulos.
3. **Río del tiempo:** una línea de tiempo horizontal con un carril por área, ideal para la ponencia y para el celular.
4. **Árbol de linajes:** cada linaje como un árbol genealógico, de su origen a hoy.
5. **Matriz o mapa de calor:** áreas por décadas, con la densidad de tecnologías y la penetración de la IA.

Además:

- **Temas de color:** oscuro, claro, alto contraste y proyector.
- Si propones otra máscara mejor, añádela y justifícala.

### 1.3 Navegación

- Una búsqueda con autocompletado y filtros por área, tipo (paper, patente, producto, hito o norma), evidencia, década, IA y país cuando se conozca.
- Un minimapa o brújula que indique dónde estás en el tiempo y en las áreas.
- Migas de pan, historial con Atrás y Adelante, y atajos de teclado visibles con la tecla «?».
- Transiciones de cámara suaves al saltar entre tecnologías, linajes y épocas.
- Una forma de **comparar dos tecnologías** lado a lado.
- Un **recorrido por linaje**: elegir un linaje y recorrerlo de su origen a hoy.

### 1.4 Calidad visual con rendimiento

- Puedes usar posprocesado (resplandor, profundidad de campo), partículas, instancias (`InstancedMesh`) y niveles de detalle. Cualquier librería va en `vendor/`, sin dependencias de internet.
- Con la base triplicada, unas 1600 tecnologías, la meta es:
  - 50 cuadros por segundo o más en una laptop común;
  - 30 o más en un celular de gama media;
  - un modo liviano automático cuando no se alcance.
- Mide y documenta el antes y el después con `?fps`.

### 1.5 Organización

- Reorganiza la interfaz por tareas (explorar, aprender, presentar e inventar), no por botones sueltos. Hoy hay demasiados botones en una sola barra.
- Aunque hay capas, todavía hay saturación de etiquetas y de seres. Diseña una jerarquía clara.
- Crea un recorrido narrativo de unos 3 minutos para la ponencia y conserva las 6 escenas actuales o mejóralas.
- Divide el código: `src/index_tpl.html` es un monolito de unas 1500 líneas con variables globales. Pásalo a módulos fuente (`src/js/*.js` y `src/css/*.css`). `build.py` debe seguir produciendo un solo `index.html` autocontenido.

## Objetivo 2: triplicar la búsqueda bibliográfica, de patentes y de productos

Retoma la búsqueda y lleva la base al triple:

- **Tecnologías:** de 523 a **unas 1570** (unas 1050 nuevas).
- **Documentos de evidencia de la serpiente:** de 52 a **unos 150** (posicionamientos, consensos, guías, revisiones sistemáticas y metaanálisis).
- **Conexiones:** las que correspondan, cada una con su nota.

### 2.1 Dónde buscar

- **Papers:** Crossref, PubMed, Google Scholar, Scopus y SciELO. Incluye trabajos latinoamericanos y peruanos.
- **Patentes:** Google Patents, Espacenet, WIPO Patentscope e INDECOPI. Para cada una, anota el número, el titular, el año de prioridad y el enlace.
- **Productos, hitos y normas:** las notas oficiales de empresas, federaciones (World Athletics, FIFA, COI, ITF, UCI y otras), organismos (ISO, IEEE, FDA, CONCYTEC) y museos.

### 2.2 Equilibrio de la base nueva

- **Patentes:** hoy son muy pocas (12). Que lleguen al menos al 15 % de los nodos nuevos.
- **Papers:** al menos el 35 % de los nodos nuevos, priorizando los de validación de instrumentos y los que marcaron un antes y un después.
- **Áreas:** cada una de las 10 debe crecer, con prioridad para atletismo, análisis de video, drones, wearables, fisiología, rehabilitación y deporte adaptado, y la IA de 2023 a 2026.
- **Períodos:** cubre los vacíos históricos, en especial 1850–1950 y 1950–1990, no solo lo reciente.

### 2.3 Reglas de verificación (las más importantes del encargo)

1. **No inventes nada:** ni fechas, ni autores, ni DOI, ni números de patente, ni enlaces. Es preferible entregar 700 nodos reales que 1050 con uno inventado. Si no llegas al triple, dilo en el informe.
2. **Cada nodo nuevo** lleva una fuente que hayas consultado en el campo `link`:
   - el DOI, para un paper;
   - la página de Google Patents o Espacenet, para una patente;
   - la nota oficial, para un producto, hito o norma.
3. **Nivel A** solo si consultaste la fuente primaria. Usa B si la fuente es secundaria y fiable, y C si la fecha o la atribución es aproximada.
4. **Registro de verificación:** anota cada nodo nuevo en `datos/verificacion_v7.csv` con estas columnas:
   - `id`, `tipo`, `nombre`, `anio`, `fuente_url`, `doi_o_patente`, `verificado_el`, `como_se_verifico`.
5. **Dónde van:** los nodos y conexiones nuevos van en `src/data_v7.py`, con el mismo formato de tupla. La evidencia nueva va en `EVID7`.
6. **Referencias:** en APA 7 con DOI cuando exista.
7. **Calidad antes que cantidad:**
   - Sin duplicados.
   - Nada sin relación con el deporte, el ejercicio o la rehabilitación.
   - Cada nodo con una descripción propia de una o dos frases que diga qué aportó.

## Restricciones obligatorias (incumplir una es causa de rechazo)

1. **Datos.**
   - La fuente única es `src/data.py` + `src/data_v6.py` (+ `src/data_v7.py`), y se genera con `python3 build.py --xlsx`. No edites `datos/oceano_datos.json` ni el Excel a mano.
   - No borres ni renombres ningún `id` existente.
2. **Idioma y estilo.**
   - Español en toda la interfaz y la documentación, con mayúscula solo al inicio en los títulos (sentence case).
   - Escribe en un lenguaje claro para estudiantes.
3. **Honestidad.**
   - Las invenciones de los pulpos son hipótesis de diseño, no invenciones validadas, y los avisos de la página deben seguir diciéndolo.
   - Los niveles A, B y C miden cuán verificada está la fuente, no la validez científica.
4. **Compatibilidad.**
   - Conserva estos enlaces directos: `#nodo=`, `#ev=`, `#serpiente`, `#mocap`, `#andes`, `#cima`, `#catalogo`, `#calc`, `#escena=N`, `#vista=`, `#recolector`. Añade `#mascara=`, `#explorar` y los que necesites.
   - Conserva estas claves de `localStorage`: `oceano.inventos.v1`, `oceano.nivel`, `oceano.tour.visto`, `oceano.autonomo`, `oceano.autonomo.dia`, `oceano.recolector`, `oceano.recolector.pesos`.
   - No cambies el esquema de las invenciones (`inventos/*.json`, colección `inventos` en la base del artefacto). PUL-2026-001 debe seguir abriéndose.
   - Conserva el uso opcional de `window.claude.use('db' | 'downloads' | 'sample')` con su respaldo cuando no existe.
5. **Entrega autocontenida.**
   - `index.html` debe funcionar sin internet, con las librerías y fuentes en `vendor/`, con licencia compatible.
   - Si no hay WebGL, la página abre el catálogo o la máscara 2D del río del tiempo.
6. **Accesibilidad y celular.** Mantén o mejora:
   - el uso con teclado y los atributos ARIA;
   - el respeto a `prefers-reduced-motion`;
   - el catálogo legible con lector de pantalla;
   - el menú en celulares;
   - el modo `?calidad=baja`;
   - el contraste AA.
7. **Funciones.** Conserva todas las de la lista de `2_ARQUITECTURA.md`. Puedes fusionar o rediseñar una función si lo justificas en el informe, pero no puedes eliminarla en silencio.

## Pruebas automáticas

- **`tests/validar_datos.py`:**
  - ids únicos;
  - conexiones que apuntan a ids existentes;
  - años y tipos válidos;
  - formato de DOI y de enlaces;
  - que ningún id de la versión 6.13 haya desaparecido;
  - que cada nodo nuevo esté en `verificacion_v7.csv`.
- **`tests/doi_check.py`:** comprueba en Crossref que cada DOI nuevo resuelve y que el año y el título coinciden. Guarda el resultado en `datos/doi_check_v7.csv`.
- **`tests/humo.py` (Playwright):**
  - la portada carga sin errores de consola;
  - cada máscara se abre con su enlace;
  - cada enlace directo abre lo que debe;
  - clic en un nodo, en una escama, en una perla y en cada pulpo;
  - el modo ponencia, el catálogo y el celular de 390 px.

## Entregables

1. **ZIP del repositorio completo** con la misma estructura y `index.html` ya generado. El ZIP que recibes trae solo 4 capturas, para que pese menos. No borres las demás capturas del repositorio: entrega solo las nuevas o las que cambies.
2. **`CHANGELOG.md`** con la entrada 7.0.0.
3. **`docs/informe-astra-v7.md`** con:
   - el diagnóstico inicial;
   - el concepto visual, con un tablero de estilo (colores, tipografía y movimiento);
   - las decisiones de diseño;
   - la lista de funciones conservadas, fusionadas o rediseñadas;
   - las cifras de la base antes y después, por área, tipo, década y nivel de evidencia;
   - la tabla de cambios en los nodos existentes: id, campo, antes, después y fuente;
   - las mediciones de rendimiento;
   - la salida de las tres pruebas;
   - lo que no hiciste;
   - los riesgos conocidos.
4. **`datos/verificacion_v7.csv`** y **`datos/doi_check_v7.csv`**.
5. **Capturas en `capturas/`:** la portada, cada máscara, la cima, el modo ponencia, el celular y el catálogo.

## Forma de trabajo

Trabaja en este orden y no pases a la siguiente fase sin cerrar la anterior:

1. **Diagnóstico y concepto.** Escribe en el informe el diagnóstico, el concepto visual y el plan de las máscaras.
2. **Estructura.** Pasa el código a módulos sin cambiar el comportamiento, y comprueba que las pruebas de humo siguen pasando.
3. **Rediseño.** Construye la portada, las máscaras, la navegación y los temas.
4. **Base de datos.** Haz la búsqueda en tandas por área y verifica cada tanda con `validar_datos.py` y `doi_check.py`.
5. **Pulido.** Revisa el rendimiento, la accesibilidad, el celular y la ponencia.
6. **Cierre.** Ejecuta `python3 build.py --xlsx` y las tres pruebas, y pega sus salidas en el informe.

Si algo de este encargo es imposible, dilo en el informe en lugar de simularlo.
