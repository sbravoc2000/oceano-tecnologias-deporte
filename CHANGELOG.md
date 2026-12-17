# Historial de versiones

## 8.1.2 · 2026-12-17

Pendientes de la [auditoría 8.1](docs/auditoria-claude-8.1.md).

- **Marcas.** Los 17 productos nuevos de 8.1 eran de Apple y Google. Se añaden seis de otras marcas, cada uno con la fuente del fabricante: Catapult minimaxX (2006), Wahoo KICKR (2012), Garmin Forerunner 620 con dinámica de carrera (2013), Stryd (2015), Abbott Libre Sense (2020) y KINEXON (c. 2020).
- **Periodo 1850-1990.** Se añaden diez artículos clásicos con DOI: Ryhming (1953), Margaria (1963 y 1966), Cavagna (1964, 1968, 1971 y 1977), Bergström y Hultman (1966), Cooper (1968) y Léger y Lambert (1982). También se añade la validación del analizador portátil COSMED K5 (2018).
- **Conexiones.** Hay 24 conexiones nuevas con nota. Por ejemplo, Cavagna (1968) aparece antes de Komi y Bosco, Margaria (1966) antes de Wingate, Cooper antes de Léger, el GPS habilita a Catapult y el KICKR habilita a Zwift.
- **Recolector.** En 8.1, el 65 % de los nodos de partida del autómata eran artículos. Con la mezcla fija por tipo, el 44 % son productos y el 32 % artículos (400 simulaciones). En los conjuntos completos, los productos pasan del 22 % al 33 %. El radar «tecnologías reales recientes» ya no incluye artículos de 2026.
- **Pruebas.** `validar_datos.py` exige la fila de `datos/verificacion_v8.csv`, el DOI o la fuente del fabricante y que no se repitan DOI. `laboratorio8.py` calcula el total de fichas a partir de los datos.

## 8.1.1 · 2026-12-17

Correcciones tras la [auditoría de Claude](docs/auditoria-claude-8.1.md), sin bloqueantes y con 60 de 60 registros de la muestra coincidentes con su fuente.

- Las fichas de 830 artículos añadidos en 7.0 tenían un texto de plantilla. Ahora muestran el título original verificado en PubMed y Crossref, con su autor y su año. Las afirmaciones de validez o repetibilidad se mantienen solo cuando el título las respalda, y la pregunta se conserva como pregunta para el aula.
- Las 721 conexiones entre registros del mismo año se muestran como «Mismo año en la serie» y no como antecesor o sucesor.
- La portada y la lámina se integran como WebP: el HTML baja de 10,0 a 4,2 MB. Los PNG originales se conservan.
- «Cómo citar» y el README avisan que la ilustración de la portada y la lámina se generaron con IA.
- Con los títulos originales, la clasificación automática reubicó 17 artículos (por ejemplo, de laboratorio a campo cuando el estudio usa el celular, o a salud y lesión cuando trata la reconstrucción del cruzado).
- Se corrigió una lista vacía inválida del laboratorio (axe-core: 0 infracciones en cinco vistas), una frase de `docs/edicion-7.1.md` y un carácter dañado en el autor de un artículo (Sánchez y Donoso, 1988).

## 8.1.0 · 2026-12-17

- Se corrigió la selección de Kinovea desde el animal, la etiqueta y el teclado. Los 22 pulpos tienen superficie sólida y la ficha mantiene la letra de verificación.
- El océano presenta ocho accesos mediante fauna tridimensional, un modo de nado y seis zonas de investigación. La capa 4 usa un resumen por rama y década y permite recuperar el detalle.
- El cuaderno incorpora seis simulaciones en 19 fichas prioritarias, un historial de conexiones en las fichas y un ejercicio de medición angular sobre archivos locales.
- El laboratorio muestra ocho etapas, compara tres diseños y ofrece expediente, revisión crítica, hoja de ruta y presupuesto con límite estricto. Mantiene la importación de proyectos de 8.0.
- Se añadió el caso de investigación con isquiotibiales y una guía de fuentes. El archivo de datos conserva los registros de 8.0.

Véase la [auditoría de la entrega](docs/auditoria-8.1.md).

## 8.0.0 · 2026-12-16

- Nuevo laboratorio con cinco etapas de investigación y una conversación local con memoria de sesión, citas, comparaciones y exportación.
- El mapa de oportunidades permite cambiar de área, periodo y criterio. Las fichas cuentan con esquemas por familia y rutas de conexión.
- Siete problemas guiados, 21 variantes, pregunta abierta, presupuesto y revisión de las decisiones. Exportación en HTML, Markdown y JSON.
- Calculadora de concordancia y protocolo de evaluación con tres grupos, rúbrica y dos archivos separados para la asignación y la evaluación.
- Nueve guías marinas, sonido opcional, corrientes de transferencia y controles de cámara. La escena agrupa luces y anillos por textura.
- Se conserva íntegra la base de la edición 7.1. Consulta la [auditoría](docs/auditoria-8.md) y los [resultados reproducibles](docs/pruebas-8.txt).

## 7.1.0 · 2026-12-16

- La portada adopta el formato de un cartel deportivo y vincula tres zonas de una brazada de crol con las fichas del atlas.
- El nuevo encuadre separa las siete medusas. La luz de la superficie ayuda a distinguir las capas de profundidad.
- Los modelos del delfín, el calamar y los cinco tipos de pulpo comparten perfiles y movimientos entre el mapa y una galería de primeros planos.
- La galería permite girar, ampliar, pausar, volver al encuadre inicial o pasar a la actividad correspondiente. Se puede abrir desde la portada, Aprender y las fichas.
- Se conservan los datos, las rutas y la función de cada animal. La [nota de edición](docs/edicion-7.1.md) describe las pruebas, los límites y el material para proyección.

## 7.0.0 · 2026-12-16

- La nueva portada explica la profundidad, muestra las cifras y permite explorar, buscar, hacer el tour o iniciar una ponencia.
- El océano, la constelación, el río del tiempo, el árbol y la matriz comparten búsqueda, filtros y fichas. Se incorporan cuatro temas, historial, brújula, comparación y recorrido por linaje.
- Se agrupan las herramientas en Explorar, Aprender, Presentar e Inventar. El pase automático recorre las seis escenas en tres minutos.
- Se añaden 1 047 tecnologías, 98 documentos y 1 176 relaciones anotadas. Se mantienen las 523 tecnologías, 22 convergencias, 52 escamas y 893 relaciones de la edición anterior.
- La nueva tanda contiene 854 artículos, 171 patentes europeas B1, 17 productos, cuatro reglas o protocolos y un hito. Se incluyen registros de verificación, DOI y patentes.
- Los módulos de JavaScript y CSS se ensamblan en un HTML autónomo, con los datos, las invenciones, las fuentes, Three.js y el generador QR incorporados.
- El motor agrupa geometrías mediante instancias, restringe el número de rótulos, reduce el coste de los halos y adapta la resolución. Sin WebGL se abre el catálogo.
- Se añaden pruebas de integridad, Crossref, EPO, interacción, generación local, capturas y rendimiento. Las limitaciones de cobertura y las mediciones se detallan en el [informe](docs/informe-astra-v7.md).

## 6.13.0 · 2026-12-14

- Pulpo recolector: un pulpo coral junto a la cima recoge las perlas (consigna, PUL) y los cristales (autómata, AUT) uno por uno y los ordena en cuatro repisas que miran siempre a la cámara: avanzar a piloto, madurar, vigilar y archivar o fusionar. Así se reduce el ruido de tantas invenciones: arriba queda lo que vale la pena probar.
- Evaluación de cartera de 0 a 100 con siete criterios de pesos ajustables: madurez tecnológica (TRL 1 a 9, Mankins 1995), madurez de los componentes, evidencia, impacto deportivo, viabilidad (costo y acceso), novedad y riesgo. Con recursos limitados (Cooper 1990), pasan a piloto las 3 mejores (60 puntos o más y evidencia de 0,55 o más), se maduran las 6 siguientes y se proponen fusionar las duplicadas. Panel «Recolector» con lista por decisión, barras por criterio, pesos, exportación CSV y un radar de las tecnologías reales recientes; cada ficha muestra su puesto, su TRL y el siguiente paso. Al pasar el puntero sobre una perla aparece su puntaje. Enlace `#recolector`.
- Nuevas tecnologías verificadas (15; de 508 a 523, y de 842 a 893 conexiones). Atletismo: luces de ritmo Wavelight (2020), foto-finish de 40 000 imágenes por segundo de París 2024, zona de batida de 40 cm probada y suspendida en 2025, jabalina con sensores de TDK (Tokio 2025), biomecánica sin marcadores en el Mundial de Tokio 2025 y su validación en garrocha (Bissas y Cronin, 2026), y OpenPose en salto largo (Cronin et al., 2024). Video y drones: seguimiento de jugadores con un dron (Russomanno et al., 2022) y drones FPV en Milano Cortina 2026. Modelos de IA: Claude 4, GPT-5, Gemini 3 Pro (2025), Claude Fable 5 y 5.2, Gemini 4 y GPT-6.3 Astra (2026), este último con comprensión directa de audio y video.
- El pulpo de la frontera siembra ahora GPT-6.3 Astra y los drones FPV.

## 6.12.0 · 2026-12-10

- Al tocar una escama ahora siempre se abre su ficha. El radio de selección crece con el tamaño aparente de la escama, así que funciona también de cerca, y se elige la escama más cercana al toque.
- Las escamas del mismo año ya no se encimaban en el mismo punto: se separan a lo largo del cuerpo de la serpiente.
- Tocar el cuerpo de la serpiente abre la evidencia más cercana a ese tramo.
- Al pasar el puntero sobre una escama aparece su tema, título y año, y el cursor cambia a mano.
- Escamas algo más grandes.

## 6.11.0 · 2026-12-09

- Navegación con ratón para entrar al océano: la rueda vuelve a acercar, ahora hacia el punto donde apunta el ratón y hasta muy cerca (distancia mínima 5 en lugar de 30); doble clic lleva a ese punto o a la tecnología más cercana; clic derecho, clic central o Mayús + arrastrar desplazan en todas las direcciones; Mayús + rueda sube y baja en el tiempo. Se anula el menú contextual del clic derecho sobre el océano.

## 6.10.0 · 2026-12-09

- El anillo de medusas se lee como el recorrido del deportista: cada medusa lleva su número (1 equipamiento, 2 imagen y cinemática, 3 cinética y fuerza, 4 fisiología, 5 wearables, 6 tracking, tiempo y arbitraje, 7 datos y analítica), flechas en el sentido del recorrido y una pregunta guía en el catálogo y en el tour (¿con qué compite?, ¿cómo se mueve?, ¿qué fuerza produce?…).
- Selector «Ordenar por» con cuatro vistas: tipo de tecnología (las medusas), qué mide (10 constructos: implementos, movimiento, fuerza, carga externa, carga interna, marca, juego y táctica, salud, recuperación, normas), para qué sirve (7 propósitos) y dónde se usa (laboratorio, campo, competición, uso masivo). Al cambiar de vista, las tecnologías viajan a su nuevo grupo y cada grupo muestra cuántas tiene. Enlace directo: `#vista=mide`, `#vista=prop` o `#vista=ctx`.
- Cada ficha muestra su clasificación en las tres vistas. Las 344 tecnologías del deporte se clasificaron por reglas (área, linaje y palabras clave) con ajustes a mano; la tabla queda en `datos/clasificaciones.csv` y en la hoja «Clasificaciones» del Excel para revisión.

## 6.9.0 · 2026-12-09

- Serpiente de la evidencia actualizada con los consensos y posicionamientos más recientes, verificados en diciembre de 2026 (13 nuevos, de 39 a 52 documentos; 21 con fuente A):
  - ACSM 2026: prescripción del entrenamiento de fuerza (Med Sci Sports Exerc 2026;58(4):851-872), primera actualización desde 2009; el de 2009 queda marcado como reemplazado.
  - NSCA: deportistas mujeres (2026) y halterofilia para el rendimiento (2023).
  - ACSM y ESSA: terminología de la intensidad (2025) y Guías ACSM, 12.ª edición (2025).
  - COI: eventos en el calor (2023), prevención de lesiones en mujeres y niñas, FAIR (2025), y salud mental de deportistas de élite (2026).
  - Consenso para optimizar el rendimiento de élite (2025).
  - Metaanálisis recientes: umbrales de pérdida de velocidad (2023), sprint resistido y asistido (2024) y volumen del ejercicio nórdico (2025).
  - Madurez clínica de la IA en medicina del deporte (revisión de alcance, 2026).
- Nuevo tema «Salud mental». El consenso de calor de 2015 pasa a fuente verificada (A).
- La conexión de la evidencia se ve mejor: hilos más visibles, que se encienden al tocar la escama o cualquiera de sus tecnologías, y la escama hace aparecer sus tecnologías aunque la capa las oculte.

## 6.8.0 · 2026-12-09

- Nueva relación «Habilita» (se apoya en / habilita a): une cada tecnología del deporte con la tecnología base que la hace posible, sea un sensor (MEMS, galgas, piezorresistivos, CMOS), electrónica (microprocesador, BLE, baterías), una señal o un método matemático (Nyquist, Kalman, FFT, Butterworth) o la IA (redes convolucionales, Transformer, aprendizaje automático). Son 162 conexiones (incluidas las revisadas a mano) generadas por reglas de componente, solo con habilitantes anteriores a la tecnología, como máximo 4 por nodo, con descartes revisados a mano (por ejemplo, el calzado con cámara de aire o la Kinect, que no usaba redes convolucionales). La lista completa queda en `datos/conexiones_habilitantes.csv` para revisión.
- Vínculos revisados a mano para los balones conectados: Trionda y Al Rihla se apoyan en el acelerómetro MEMS, el muestreo de Nyquist y el VAR; Trionda converge con el fuera de juego semiautomático de 2026.
- Al seleccionar una tecnología se dibujan en dorado sus conexiones habilitantes y aparecen sus nodos vecinos aunque la capa actual los oculte. Pasan de 679 a 842 conexiones; los nodos del deporte sin ninguna conexión con otra área bajan de 273 a 221 de 344.

## 6.7.0 · 2026-12-09

- Pulpo con consigna con tentáculos con función: ya no ata siempre 8 nodos. Ata tres tentáculos obligatorios, cada uno de un color: uno a la evidencia (una escama de la serpiente), uno a la IA y uno al software, hardware, sensor o sistema. Después suma solo los adicionales que la invención necesite, que pueden ser ninguno o pasar de 8 (máximo 12). En reposo muestra sus tres tentáculos.
- Claude recibe dos herramientas nuevas (buscar y atar evidencia) y un rol en cada atadura; el modo local también busca primero la evidencia, la IA y el sistema.
- La ficha agrupa los tentáculos por función (evidencia, IA, sistema, adicionales) y la evidencia abre su escama. El pulpo autómata sigue con 8.

## 6.6.0 · 2026-12-09

- Capas de detalle: la página empieza en la capa 1 (medusas de las áreas, núcleo de IA e hitos principales, sin pulpos ni rutas) y con los botones «Capas» se suman la capa 2 (todas las tecnologías, calamar y lobo marino), la 3 (serpiente, pulpos dorados y conexiones) y la 4 (la cima y las estaciones de la IA). Cada capa avisa qué agregó y limita cuántas etiquetas se muestran a la vez; el tour, las escenas y los enlaces suben de capa solos cuando lo necesitan.
- Ratón: la rueda sube y baja en el tiempo; Ctrl + rueda (o los nuevos botones + y −) acercan; clic derecho y arrastrar también sube y baja. Una ayuda breve lo explica al abrir la página.
- Calculadora de Villarreal fiel al § 6 «Movimiento al alzar un fardo» (pp. 26-28): fórmula general con carga Q, V² = 2g·A·(K − Q)/(P + Q), y h = A·K/P sin carga; trabajo del impulso en kilográmetros; botón con su ejemplo (Lambert: h = 0,65 m y P = 65 kg dan 42 kilográmetros).

## 6.5.0 · 2026-12-09

- Ruta andina y peruana con un lobo marino (como el calamar del mocap): 14 nodos nuevos verificados en esta búsqueda (13 con fuente A) que van de Viault en Morococha (1889) y Vergara Lope en México (1890) a Villarreal (1919), la expedición de Barcroft, la expedición peruana a La Oroya (1927), «La enfermedad de los Andes» de Monge (1928), las mediciones de Hurtado (1928), la tesis de Cervelli sobre el esfuerzo en la altura (1931), el Instituto de Biología Andina, el Instituto de Investigaciones de la Altura (1961), el capítulo de Hurtado en el Handbook of Physiology (1964), México 1968, Frisancho y colaboradores (1973), Kiyamu y colaboradores (2015) y el Laboratorio de Ciencias del Movimiento de la UPC.
- Nueva escena de ponencia (ahora seis), nueva parada del tour (esencial de 9 y completo de 19), pestaña «Ruta andina» en el catálogo y enlace directo `#andes`.

## 6.4.0 · 2026-12-09

Opciones aplicadas de la auditoría propia (`docs/auditoria-propia-v6.3.md`).

- Funciona sin internet: Three.js r128, las fuentes Sora e IBM Plex Sans y el generador de QR van en `vendor/` (con CDN de respaldo para Three.js). Basta copiar la carpeta a una memoria USB y abrir `index.html`.
- Enlaces directos a una vista: `#nodo=villarreal`, `#ev=vandyk2019`, `#serpiente`, `#mocap`, `#cima`, `#catalogo`, `#calc` y `#escena=1` a `#escena=5`. Las fichas, la serpiente, el calamar, la calculadora y las escenas tienen el botón «Enlace y QR».
- Modo ponencia con cinco escenas (profundidad y tiempo, Villarreal, ruta del mocap, serpiente, frontera) que avanzan con las flechas o con Re Pág / Av Pág de un control remoto.
- Calculadora de Villarreal: a partir de la masa y la altura del salto (o el tiempo de vuelo) calcula la velocidad de despegue, el esfuerzo suplementario K, la fuerza media, la duración y la potencia del impulso con el modelo de 1919.
- Celulares: el panel inferior se pliega tras un botón «Menú» (de 337 a 109 px de alto) y los controles miden 40 px o más.
- Calidad adaptativa: si el equipo dibuja menos de 22 cuadros por segundo, baja la resolución y muestra menos etiquetas; `?fps` muestra el contador y `?calidad=baja` fuerza el modo liviano.

## 6.3.0 · 2026-12-09

Mejoras a partir de la auditoría independiente de la versión 6.2 (ver `docs/auditoria-v6.2-respuesta.md`).

- Catálogo textual de todo el océano (tecnologías por área, pulpos, evidencia y ruta del mocap), con filtro, fichas y conexiones, accesible con teclado y lector de pantalla.
- Sin WebGL, la página ya no queda vacía: abre el catálogo y explica el motivo.
- Niveles A/B/C renombrados como verificación de la fuente («Fuente verificada (A)»…), con nota de que no indican certeza científica.
- Serpiente: «Evidencia relacionada» en lugar de «impacto»; cada vínculo indica si la tecnología es posterior al documento y una advertencia aclara que la relación no prueba la validez del dispositivo.
- Referencias corregidas: enlace de la patente US 3,020,639; DOI de Pareja-Blanco 2017 y de Gollnick y Karpovich 1964; autoría corporativa del ACSM en 1998 y 2009; Trionda fechado en su presentación (2 de octubre de 2025); fecha simbólica de la sandalia aclarada.
- Pulpo autómata apagado por defecto; sus fichas y las del pulpo con consigna se presentan como hipótesis de diseño con advertencia.
- Registro: identificador único interno, aviso si el navegador no pudo guardar y descarga .md sin depender de Claude.
- Búsqueda con lista de resultados (también por descripción y fuente) y mensaje cuando no hay coincidencias; «Vista general» restablece también el año, los filtros y el modo IA.
- Teclado: Escape cierra paneles, + y − acercan, ▲ ▼ funcionan con Enter, los atajos no interfieren con campos de texto, el control del año anuncia el año y el foco vuelve al cerrar una ficha.
- Botón «Pausar animación» (activado por defecto si el sistema pide reducir el movimiento) y «Modo ponencia» con textos y botones grandes.
- Tour del delfín esencial de 8 paradas, con opción de pasar a la versión completa; no se abre solo en modo ponencia.
- En celulares, las leyendas muestran su barra de desplazamiento.
- Federico Villarreal: ficha completa a partir del original (Lima, Imprenta de la Escuela de Ingenieros, mayo de 1919, 80 p.; ejemplar de la Biblioteca de Ingeniería de la PUCP), con su contenido (impulso, altura del salto, constante del hombre, empuje y lanzamiento); pasa a fuente verificada (A).

## 6.2.0 · 2026-12-09

- Serpiente de la evidencia: una serpiente marina rodea el océano y lleva en sus escamas 39 documentos de evidencia aplicada al deporte (1978-2023): posicionamientos del ACSM (cantidad y calidad del ejercicio 1978, 1998 y 2011; progresión de la fuerza 2009; adultos mayores, hidratación, nutrición), la NSCA y el COI, y revisiones de fuerza, entrenamiento por velocidad (VBT y pérdida de velocidad), perfil fuerza-velocidad, sprint, resistencia, prevención y retorno, nutrición y monitoreo.
- Cada escama se une con hilos a las tecnologías que aplican o miden ese avance (encoders, plataformas, cronometría, GPS, pulsómetros, etc.); el hilo se ilumina al seleccionarla.
- Ficha de evidencia con «Avance para el deporte», tecnologías y referencia con DOI; panel de la serpiente agrupado por tema.
- La ficha de cada tecnología agrega la sección «Evidencia de impacto en el deporte».
- Tour del delfín: nueva parada «La serpiente de la evidencia» (18 paradas).
- Excel: nueva hoja «Evidencia en el deporte».
- Evidencia de la serpiente: 8 documentos con nivel A (verificados en esta búsqueda) y 31 con nivel B.

## 6.1.0 · 2026-12-08

- Tour del delfín: un delfín guía recorre 17 paradas y explica el sistema; se abre solo en la primera visita.
- Calamar del mocap: recorre la ruta de la captura de movimiento (23 paradas, del Hombre de Vitruvio a OpenCap).
- Nuevos nodos: Hombre de Vitruvio y Manuscrito anatómico A de Leonardo da Vinci (1510-1511); traje con potenciómetros ANIMAC de Harrison (1959); electrogoniómetro de potenciómetro de Karpovich (patente de 1962) y su uso en gestos deportivos (Gollnick y Karpovich, 1964); exoesqueleto mecánico Gypsy y Gypsy Gyro (2004); SkillSpector.
- Federico Villarreal y su «Trabajo mecánico del hombre» (Lima, 1919) con mayor peso y una parada propia en el tour.

## 6.0.0 · 2026-12-08

- Base casi triplicada: de 163 a 486 tecnologías, de 13 a 22 pulpos de innovación y de 235 a 633 conexiones; normas de 9 a 48 y patentes de 6 a 12. 78 nodos con evidencia A, incluidas referencias verificadas en esta versión (World Athletics 2024, IFAB y FIFA EPTS, línea de gol, SENIAM, ISB, SPM, Hulin, Pose2Sim, TabPFN, Ley de IA de la UE, Ley 31814 y su reglamento).
- Linajes nuevos: músculo y electromiografía; estadística y medición; normas, ética y ciencia abierta; normas y regulación de la IA.
- Núcleo en triple hélice: IA, señales y matemática, y electrónica y cómputo dejan de ser medusas y se entrelazan en el centro.
- Etiquetas sin superposición: se colocan por prioridad y se ocultan si chocan entre sí o con los paneles.
- Pulpos por niveles: innovación en la profundidad, frontera (nuevo diseño de faro de cristal) en la cima, autómata encima y consigna en lo más alto.
- Pulpo autómata permanente (solo encender o apagar), siempre con IA, que registra nodos superiores con código AUT y sube de nivel al reutilizar invenciones.
- Registro persistente: base de datos del artefacto, copia en el navegador, subida de pendientes y exportación a JSON; build.py importa los registros exportados.

## 5.0.0 · 2026-12-07

- Corrección: los pulpos de convergencia no se mostraban (la condición de visibilidad comparaba identificadores en lugar de nodos).
- Nueva medusa «Señales y matemática»: cálculo, mínimos cuadrados, Fourier, Nyquist, Shannon, FFT, wavelets, Butterworth, Kalman, Savitzky-Golay, Winter 1974, Woltring y Madgwick.
- Nueva medusa «Electrónica y cómputo»: Wheatstone, piezoelectricidad, triodo, galga, transistor, circuito integrado, CCD, CMOS, ENIAC, FORTRAN, microprocesador, PC, MATLAB, LabVIEW, Python, R, CUDA, GitHub, web, ion de litio, Bluetooth y BLE.
- Primaveras e inviernos de la IA como anillos en la medusa central, con nuevos hitos (Lighthill, sistemas expertos, máquinas Lisp, SVM, LSTM, redes de creencia profunda, ImageNet, Nobel 2024).
- Cinco pulpos históricos sin IA: Marey (1882), ergoespirometría (1973), laboratorio 3D (1990), VFC (1996) y Kinovea (2009).
- 23 conexiones nuevas de transferencia entre la base técnica y el deporte.

## 4.0.0 · 2026-12-07

- Pulpo autómata con consigna: explora el océano, ata 8 nodos y registra invenciones con código y ficha.
- Primera invención registrada: PUL-2026-001 (BaroForce LCM), con firmware y script de calibración iniciales.
- Nuevo linaje de presión plantar y baropodometría (de 1882 a 2026) en la medusa de cinética.
- Interfaz compacta en la parte inferior.

## 3.0.0 · 2026-12-06

- Controles para subir y bajar (▲ ▼, teclado).
- Pulpo de la frontera que camina por la cima y siembra las tecnologías de 2024-2026.
- Vista «Lo más nuevo» y ocho hitos verificados de 2024-2026.

## 2.0.0 · 2026-12-06

- Búsqueda de fuentes y base ampliada con niveles de evidencia A, B y C.
- La IA como medusa central con brazos de influencia, «Modo IA» y panel de impacto por área.
- Libro Excel con nodos, conexiones e IA por área.

## 1.0.0 · 2026-12-06

- Prototipo: 7 medusas por área, 61 hitos y 8 pulpos de convergencia en escala de tiempo logarítmica.
