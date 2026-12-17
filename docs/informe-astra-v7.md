# Océano de tecnologías del deporte · informe de la versión 7.0

> **Actualización 7.1** · La [nota de la edición visual](edicion-7.1.md) documenta la portada actual, los animales, las pruebas y las nuevas mediciones. Las cifras y el cotejo de fuentes de este informe se conservan.

## Diagnóstico de la 6.13

La entrada combina una metáfora potente con un problema de orientación. En la captura de control a 1366 × 768, leyendas, instrucciones y controles ocupan casi el tercio inferior. Las fechas y los rótulos se cruzan con la escena. En teléfono se libera espacio, pero la búsqueda y el significado de las formas quedan detrás del menú. La carga del tour cambia el encuadre a los pocos segundos. El archivo HTML depende de scripts, fuentes y un JSON vecinos. El mapa trae 523 tecnologías, 22 convergencias, 893 relaciones y 52 documentos. El identificador del área de señales en los datos es `se`, aunque el mapa técnico dice `sm`. Se conserva `se`.

## Concepto y tablero de estilo

La primera pregunta para el estudiante es «¿Qué podíamos medir entonces?». Una medusa luminosa enseña la forma de leer el océano antes de entrar. La superficie representa el presente, la profundidad representa el tiempo y cada tentáculo reúne un linaje. El usuario elige si quiere explorar, buscar, aprender o presentar.

| Recurso | Uso previsto |
|---|---|
| Azul abisal #03101e y azul petróleo #092337 | Agua, profundidad y superficies de lectura |
| Menta #68f4dc y blanco hielo #effaff | Acciones, foco y texto |
| Ámbar #ffda91 y violeta #c5b4ff | Tiempo, convergencias e inteligencia artificial |
| Sora e IBM Plex Sans | Titulares y lectura. Tipografía local con licencia OFL |
| Movimiento | Flotación lenta, conteo al llegar y cámara amortiguada. Respetar la preferencia de movimiento reducido |

## Plan de las máscaras

1. **Océano** para descubrir tecnologías, criaturas, tiempo y fuentes en 3D.
2. **Constelación** para reconocer grupos y conexiones entre áreas mediante fuerzas.
3. **Río del tiempo** para localizar fechas por carril y recorrer la historia con el dedo.
4. **Árbol** para seguir una rama en orden cronológico. La proximidad temporal no implica filiación causal.
5. **Matriz** para comparar recuentos y porcentaje con IA dentro de cada área y década. El universo es el de este atlas.

La selección, los filtros y el tiempo pertenecen al conjunto de datos. Cambiar la representación debe conservarlos. El catálogo queda como alternativa textual. Los accesos de exploración, aprendizaje, presentación e invención reúnen los controles por intención.

## Resultado de la entrega

**7.0.0 · 16 de diciembre de 2026** · Sergio David Bravo Cucci · LCM, Universidad Peruana de Ciencias Aplicadas

La edición contiene 1 570 tecnologías, 22 convergencias, 2 069 conexiones y 150 documentos. El buscador, los recorridos y el generador local se pueden utilizar con el HTML separado del repositorio. Ni el sitio público ni la base del artefacto se modificaron.

| Conjunto | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| Tecnologías | 523 | 1 570 | 1 047 |
| Pulpos de convergencia | 22 | 22 | 0 |
| Documentos de la serpiente | 52 | 150 | 98 |
| Conexiones con nota | 893 | 2 069 | 1 176 |
| Invenciones integradas | 1 | 1 | 0 |

Se alcanzaron las cifras objetivo. La meta de 50 y 30 cuadros por segundo quedó pendiente de comprobación en equipos físicos. La prueba con gráficos por software dio cifras inferiores.

## Decisiones de diseño e implementación

- **Entrada.** Una medusa dibujada en Canvas, las cifras animadas y las cuatro acciones aparecen antes de crear el motor 3D. La preferencia de movimiento reducido evita el conteo progresivo, detiene la flotación inicial y evita los vuelos largos. El tour automático al llegar se transformó en una puerta explícita. La portada se puede omitir con `#explorar` o con la preferencia `oceano.inicio.visto`.
- **Lectura.** El fondo oscuro y el contorno luminoso de las campanas mantienen el carácter del original. El modo claro modifica las superficies de lectura y los gráficos 2D. El agua sigue siendo oscura para conservar el contraste de las medusas. Los otros temas son oscuro, alto contraste y proyector.
- **Jerarquía.** En 3D hay cuatro capas. La primera muestra los registros de mayor peso visual. Las áreas y los seres guía tienen prioridad frente a las fechas y las etiquetas secundarias. La escena evita superponer rótulos con las fichas. Los hilos documentales aparecen al seleccionar una ficha relacionada o al acercarse.
- **Tiempo.** El océano mantiene la profundidad logarítmica. Se separan las escamas contiguas a lo largo de la serpiente para poder seleccionarlas. Su orden sigue la cronología, pero su posición vertical queda desplazada respecto a la escala exacta. La fecha se consulta en la ficha. El río agrupa la historia anterior a 1850 en cuatro intervalos y después en décadas. La matriz usa la década real en todas sus columnas.
- **Máscaras.** La constelación utiliza 44 pasos de atracción por enlace y repulsión local con centros por área. La red dibuja las aristas cuyos dos extremos son tecnologías visibles. El árbol agrupa por área y linaje. La matriz cuenta tecnologías filtradas y calcula la proporción con IA dentro de cada celda. Los porcentajes se redondean a enteros. Las criaturas y convergencias se conservan en el océano y el catálogo, fuera del denominador de las vistas 2D.
- **Navegación.** El menú agrupa las herramientas por tarea. El historial interno recuerda la vista y la ficha. Conserva los filtros vigentes, sin guardar cada movimiento de cámara. Seguir un enlace explícito a una ficha excluida puede abrir el filtro que la ocultaba. La búsqueda admite nombre, identificador, referencia y DOI. Los enlaces combinan máscara y selección. Los filtros completos no se codifican en la URL.
- **Arquitectura.** La plantilla ordena 28 archivos JS, cinco hojas de estilo y una portada HTML. El montaje es por concatenación dentro de ámbitos compartidos, con un inicializador diferido del motor. El orden importa. `modelo.js` y `estado.js` contienen el estado, `mascaras.js` dibuja el plano y `navegacion.js` sincroniza los controles. `build.py` incrusta Three.js r128, qrcode-generator, cuatro recursos WOFF2, datos y fichas de invención. Se mantienen las licencias MIT y OFL en los recursos distribuidos.
- **Celular y teclado.** El menú se pliega. Las fichas se sitúan en la parte inferior y los gráficos admiten desplazamiento dentro de su propio marco. Se conservan los gestos y se priorizan los centros de objetos vecinos al tocar. Hay etiquetas accesibles, anuncios de cambios de ficha y foco visible. El catálogo permite leer y buscar sin interpretar el lienzo.

## Las 25 funciones de la edición anterior

| N.º | Función | Situación en 7.0 |
|---:|---|---|
| 1 | Capas 1 a 4 | Conservadas con memoria local y menos rótulos secundarios. |
| 2 | Cuatro formas de ordenar | Explorar permite ordenar por tipo, medida, propósito o contexto. El núcleo sigue separado. |
| 3 | Tiempo y reproducción | El control inferior también filtra las cuatro vistas 2D. |
| 4 | Búsqueda | Se añade autocompletado y lista de coincidencias. |
| 5 | Filtros | Se conservan área, tipo, A/B/C y resaltado IA. Se añaden década, presencia de IA y país. |
| 6 | Ficha de nodo | Conserva fuentes, conexiones, habilitantes, evidencia, enlace y QR. Añade comparación, linaje y campos de patente. |
| 7 | Serpiente | Pasa a 150 escamas, con panel temático, fichas e hilos contextuales. |
| 8 | Calamar y lobo marino | Siguen sus rutas de 23 y 15 paradas, con acceso desde Aprender. |
| 9 | Pulpos dorados | Se mantienen las 22 convergencias desde la capa 3. |
| 10 | Frontera | La cima y Lo más nuevo conservan las tecnologías de 2024 a 2026. |
| 11 | Autómata | Se mantiene el interruptor, ocho aportes con IA, código AUT y límite de 20 altas diarias. |
| 12 | Consigna | Misión PUL, evidencia, IA y sistema obligatorios, hasta 12 aportes, ficha, profundización opcional y Markdown. |
| 13 | Recolector | Conserva repisas, pesos, CSV, radar y evaluación en la ficha. |
| 14 | Registro | Se mantiene la exportación JSON y la lectura local, integrada y opcional del artefacto. |
| 15 | Impacto IA | Barras por área desde 2010 en Aprender. |
| 16 | Estaciones de la IA | Se conservan los seis periodos aproximados. |
| 17 | Delfín | Tour esencial de 9 y completo de 20 paradas, iniciados a elección del público. |
| 18 | Ponencia | Seis escenas con teclado, avance manual y nuevo temporizador de tres minutos. |
| 19 | Catálogo | Selección manual, atajo C y apertura automática si falta WebGL. |
| 20 | Villarreal | Calculadora, ejemplo de 1919 y salto actual desde Aprender o desde su ficha. |
| 21 | Vista general | Restablece tiempo, filtros y encuadre en Explorar. |
| 22 | Pausa | Se mantiene el control en Explorar y se respeta la preferencia del sistema. |
| 23 | Menú móvil | Las mismas cuatro tareas se muestran en el panel desplegable. |
| 24 | Enlaces | Se conservaron las once familias heredadas, además de las cinco máscaras y el acceso directo. |
| 25 | Sin conexión | El documento incorpora los recursos y el registro de partida. Abrir una fuente externa requiere red. |

Se conservan `oceano.inventos.v1`, `oceano.nivel`, `oceano.tour.visto`, `oceano.autonomo`, `oceano.autonomo.dia`, `oceano.recolector` y `oceano.recolector.pesos`. Se añadieron `oceano.inicio.visto` y `oceano.tema`. El esquema de las invenciones y la colección `inventos` permanecen iguales. La persistencia de un HTML abierto desde disco depende de las reglas del navegador para archivos locales.

### Guion sugerido para los tres minutos

| Tiempo | Escena | Intervención sugerida |
|---|---|---|
| 0–30 s | Profundidad | «Imagina que bajas desde el entrenamiento de hoy hasta las primeras herramientas del deporte. ¿Dónde situarías la medida de un salto?» |
| 30–60 s | Villarreal | «En Lima, en 1919, Federico Villarreal relacionó el impulso con la altura del salto. Comparemos ese cálculo con los sensores que hoy utilizamos». |
| 60–90 s | Calamar | «Sigamos el movimiento. Desde las imágenes sucesivas hasta el vídeo sin marcadores, cada sistema decide qué parte del gesto registrar». |
| 90–120 s | Serpiente | «Antes de elegir una herramienta, abramos una escama. ¿Qué estudia la revisión y qué falta comprobar en nuestro dispositivo?» |
| 120–150 s | Ruta andina | «La altitud cambia el contexto de una prueba. Pensemos en la población en que se midió y en aquella con la que vamos a trabajar». |
| 150–180 s | Frontera | «Elige una tecnología reciente. ¿Qué patrón de referencia y qué comparación necesitarías para introducirla en tu práctica?» |

El temporizador cambia de escena cada 30 segundos. El guion es una ayuda para la voz del ponente. No hay audio grabado.

## Comparación de datos

Las tablas de tecnologías excluyen pulpos y documentos. Se indican aparte las cifras de la serpiente y las relaciones.

| Área | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| Equipamiento y calzado | 59 | 306 | 247 |
| Imagen y cinemática | 50 | 144 | 94 |
| Cinética y fuerza | 53 | 181 | 128 |
| Fisiología | 64 | 205 | 141 |
| Wearables e inerciales | 39 | 131 | 92 |
| Tracking, tiempo y arbitraje | 44 | 125 | 81 |
| Datos y analítica | 44 | 99 | 55 |
| Señales y matemática | 38 | 122 | 84 |
| Electrónica y cómputo | 59 | 118 | 59 |
| Inteligencia artificial | 73 | 139 | 66 |
| **Total** | **523** | **1570** | **1047** |

| Tipo de tecnología | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| Artículo | 176 | 1030 | 854 |
| Patente | 13 | 184 | 171 |
| Producto | 205 | 222 | 17 |
| Hito | 80 | 81 | 1 |
| Norma o política | 49 | 53 | 4 |
| **Total** | **523** | **1570** | **1047** |

| Verificación de las tecnologías | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| A | 109 | 302 | 193 |
| B | 338 | 1192 | 854 |
| C | 76 | 76 | 0 |
| **Total** | **523** | **1570** | **1047** |

| Verificación de la evidencia | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| A | 21 | 21 | 0 |
| B | 31 | 129 | 98 |
| C | 0 | 0 | 0 |
| **Total** | **52** | **150** | **98** |

| Tipo de relación | 6.13 | 7.0 | Altas |
|---|---:|---:|---:|
| Evolución | 510 | 1682 | 1172 |
| Convergencia | 78 | 78 | 0 |
| Impulso IA | 33 | 33 | 0 |
| Transferencia | 87 | 91 | 4 |
| Regulación | 9 | 9 | 0 |
| Habilita | 176 | 176 | 0 |
| **Total** | **893** | **2069** | **1176** |

Las 171 patentes constituyen el **16,33 %** de las altas de tecnologías. Los 854 artículos constituyen el **81,57 %**. El recuento directo de la base anterior da 13 patentes. Se utilizó esa cifra en la comparación. Las 98 altas de evidencia corresponden a 56 revisiones sistemáticas y 42 registros clasificados como metaanálisis por su título. Las etiquetas bibliográficas pueden requerir ajuste al leer el método completo.

La base añade 21 fichas entre 1850 y 1950 y 60 entre 1950 y 1990, con extremos inclusivos. Una de ellas corresponde a 1950 y aparece en ambos intervalos. La primera alta es de 1907. Siguen existiendo vacíos antes de ese año. Entre 2023 y 2026 se añadieron 81 fichas con IA. El inventario completo tiene 203 tecnologías marcadas con IA.

### Décadas con registros

Los intervalos son los del mapa de calor, con división entera hacia abajo, también para las fechas negativas. La década de 2020 termina aquí en 2026. Las décadas sin registros en ninguna versión se omiten.

| Inicio de década | Tecnologías 6.13 | Tecnologías 7.0 | Altas | Documentos 6.13 | Documentos 7.0 | Altas |
|---|---:|---:|---:|---:|---:|---:|
| 10000 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 780 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 700 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 490 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 300 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 250 a. C. | 1 | 1 | 0 | 0 | 0 | 0 |
| 170 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1490 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1500 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1510 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1630 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1680 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1760 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1770 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1780 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1790 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1800 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1810 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1820 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1830 | 3 | 3 | 0 | 0 | 0 | 0 |
| 1840 | 4 | 4 | 0 | 0 | 0 | 0 |
| 1850 | 2 | 2 | 0 | 0 | 0 | 0 |
| 1870 | 3 | 3 | 0 | 0 | 0 | 0 |
| 1880 | 4 | 4 | 0 | 0 | 0 | 0 |
| 1890 | 8 | 8 | 0 | 0 | 0 | 0 |
| 1900 | 4 | 5 | 1 | 0 | 0 | 0 |
| 1910 | 8 | 11 | 3 | 0 | 0 | 0 |
| 1920 | 13 | 16 | 3 | 0 | 0 | 0 |
| 1930 | 10 | 13 | 3 | 0 | 0 | 0 |
| 1940 | 12 | 22 | 10 | 0 | 0 | 0 |
| 1950 | 15 | 18 | 3 | 0 | 0 | 0 |
| 1960 | 31 | 36 | 5 | 0 | 0 | 0 |
| 1970 | 42 | 63 | 21 | 1 | 1 | 0 |
| 1980 | 41 | 71 | 30 | 0 | 0 | 0 |
| 1990 | 53 | 74 | 21 | 1 | 1 | 0 |
| 2000 | 60 | 129 | 69 | 6 | 7 | 1 |
| 2010 | 104 | 585 | 481 | 26 | 58 | 32 |
| 2020 | 82 | 479 | 397 | 18 | 83 | 65 |
| **Total** | **523** | **1 570** | **1 047** | **52** | **150** | **98** |

### Cambios en registros existentes

| ID | Campo | Antes | Después | Fuente |
|---|---|---|---|---|
| Ninguno | Ninguno | 523 tecnologías, 22 pulpos y 52 documentos | Los mismos 597 registros, sin cambio de campos ni niveles | JSON original del ZIP 6.13.0 y huellas en `tests/base_613.json` |

La comparación serializa cada registro con claves ordenadas y compara su SHA-256. También se cotejó la inclusión de las 893 aristas antiguas. Tres pares conservan dos registros de evolución con anotaciones distintas en la base de partida. Son `oroya1927 → hurtado1928`, `monge1928 → iba1934` e `iba1934 → iia1961`. Se preservaron las dos notas de cada par. El total de 2 069 es el número de filas con nota y hay 2 066 combinaciones diferentes de origen, destino y tipo.

## Procedencia y verificación

### Literatura

Se reunieron 2 044 resultados en 45 lotes de PubMed, antes de la eliminación de coincidencias entre búsquedas. La selección se centró en pruebas y métodos para cuantificar el rendimiento, validar instrumentos y estudiar ejercicio o rehabilitación. Las líneas de búsqueda abarcaron los diez ámbitos que se enumeran a continuación.

| Área | Temas de las consultas |
|---|---|
| Equipamiento | Economía de carrera, calzado, silla de ruedas, prótesis y superficies de juego. |
| Imagen | Análisis de vídeo en dos dimensiones, captura con y sin marcadores, drones, análisis cinemático y gesto deportivo. |
| Cinética | Plataformas de fuerza, salto, baropodometría, dinamometría y medición de potencia. |
| Fisiología | Consumo de oxígeno, respuesta cardiovascular, espectroscopia, electromiografía, ergometría, trabajos históricos y fisiología andina. |
| Wearables | Actividad ambulatoria, sensores inerciales y evaluación de dispositivos de consumo. |
| Seguimiento | GPS, cronometraje, velocidad y posición de jugadores. |
| Analítica | Carga, lesiones, análisis de partidos y pruebas de rendimiento en estudios latinoamericanos. |
| Señales | Variabilidad, procesamiento, fiabilidad y error de medición. |
| Electrónica | Sensores, adquisición de datos y transmisión inalámbrica. |
| IA | Riesgo, análisis del movimiento y aplicaciones de IA generativa. |

Se buscaron revisiones para la serpiente en monitoreo, prevención, potencia y salto, deporte adaptado y calzado, resistencia e IA. Las fichas de actividad física y condición física en población peruana incluyen, por ejemplo, [PMID 32429040](https://pubmed.ncbi.nlm.nih.gov/32429040/) y [PMID 31712437](https://pubmed.ncbi.nlm.nih.gov/31712437/). El índice completo de PubMed está en la columna `url_pubmed` del CSV de DOI.

**Selección y nivel B.** Se contrastaron metadatos de PubMed con la [API de Crossref](https://api.crossref.org/works). Se excluyeron DOI ya presentes, coincidencias repetidas y registros que carecían de título, autoría o revista utilizables, entre otros filtros. Se revisaron títulos y, cuando estaban disponibles, extractos de resúmenes. Las descripciones didácticas se redactaron a partir de etiquetas específicas y estructuras compartidas por tema. Algunas formulan preguntas de lectura. No se leyó el texto íntegro de todos los artículos ni se estimó la calidad metodológica. Las 952 altas bibliográficas permanecen en B. Las referencias se formatearon automáticamente en texto plano siguiendo la estructura de APA 7. Se mantienen las grafías de los metadatos, con posibles diferencias de capitalización, iniciales, páginas o fechas electrónicas. No se realizó una corrección tipográfica individual de las 952 referencias.

El comprobador contrasta el DOI exacto sin distinguir mayúsculas, el título normalizado y el año. Ignora signos, etiquetas de marcado, espacios, acentos y caja del título. Acepta el año de emisión, publicación electrónica o impresa del registro de Crossref. Se verificó que Crossref devuelve la obra. No se probaron todos los destinos editoriales ni el acceso al texto completo. Los 854 artículos se cuentan como fichas tecnológicas conforme al esquema del proyecto. Pueden evaluar un mismo instrumento en poblaciones o tareas distintas.

### Patentes, productos e instituciones

La consulta de patentes utilizó el [servidor de publicaciones de la Oficina Europea de Patentes](https://data.epo.org/publication-server/), alternativa aprobada por el autor tras los bloqueos de Google Patents y Espacenet. Se examinó una selección de publicaciones semanales de las clases A63 y A43, con énfasis en deporte y calzado. Se conservaron 171 publicaciones B1 identificables por su número EP. Se contrastaron el título en inglés, la primera prioridad, los inventores, la publicación B1 y el titular de la concesión. El año del nodo es el de la primera prioridad y la referencia usa el de la publicación B1. El número no se debe interpretar como prueba de vigencia, libertad de operación o efectividad.

La tabla [patentes_v7.csv](../datos/patentes_v7.csv) contiene las fechas, el título, los nombres, la dirección oficial y la huella del XML consultado. El comprobador vuelve a leer B110, B140, B320, B541/B542, B721 y B731. Como ejemplo, [EP1646432B1](https://data.epo.org/publication-server/rest/v1.2/patents/EP1646432NWB1/document.xml) registra una prioridad de 2003 y una publicación de 2011. El titular indicado es el de la publicación. Un navegador puede mostrar el XML sin formato.

Se incorporaron 17 presentaciones de Apple y Google, cuatro reglas o protocolos de IFAB y el debut paralímpico de las carreras en silla de ruedas documentado por el IPC. Las publicaciones institucionales respaldan los hechos atribuidos a la entidad. Las reglas consultadas corresponden a la edición 2026/27 y sus direcciones `latest` pueden cambiar. Estas 22 altas y las 171 patentes son las 193 nuevas fuentes A. No hubo ascensos de categoría de registros antiguos.

Se registró país en 187 tecnologías. Para una patente se tomó el domicilio del primer titular. En los estudios es la población explicitada y en el hito es la sede. La ausencia de país significa que quedó sin consignar. No debe inferirse la nacionalidad de un inventor o investigador a partir de ese campo.

### Relaciones y archivos de control

- [verificacion_v7.csv](../datos/verificacion_v7.csv) asigna una fila a cada una de las 1 047 altas, con identificador, tipo, nombre, año, URL, DOI o patente cuando corresponde, fecha y método.
- [doi_check_v7.csv](../datos/doi_check_v7.csv) permite comparar los títulos, años y enlaces de los 854 artículos y 98 documentos nuevos. Las 98 filas documentales llevan el código `ev`.
- Los 1 172 nuevos enlaces de evolución se generaron por proximidad cronológica y pertenencia al linaje. Cuatro transferencias anotadas conectan temas de zancada, carga, frecuencia cardiaca y cronometraje. Los vínculos entre documentos y tecnologías son temáticos. No demuestran que los autores hayan probado ese dispositivo concreto.
- Se conservó la clasificación por reglas para las siete áreas aplicadas. Las 379 tecnologías del núcleo técnico no tienen esa clasificación alternativa. Por eso el Excel muestra 1 191 filas de datos en Clasificaciones.
- Las fuentes son `src/data.py`, `src/data_v6.py` y `src/data_v7.py`. El generador produce los archivos de lectura. El contraste de DOI y el de patentes tienen sus propios programas.

### Alcance y sesgos

La búsqueda es dirigida y no constituye una revisión sistemática. Google Scholar, Scopus y SciELO limitaron las consultas automatizadas. Google Patents, Espacenet y WIPO tampoco aportaron registros verificables por esa vía. Se exploró INDECOPI sin integrar una ficha que se pudiera respaldar con todos los campos pedidos. Las altas proceden de las fuentes identificadas arriba. No se cubrieron sistemáticamente todas las federaciones, museos y organismos propuestos.

El muestreo de patentes concentra 159 de 171 en equipamiento. Las novedades de producto se concentran en dos fabricantes. La mayor parte de las altas es reciente. Se preservaron los trabajos antiguos, pero hay menos cobertura histórica y latinoamericana que contemporánea. Los identificadores y DOI de la tanda son distintos. El cotejo no permite descartar que dos publicaciones describan variantes de una familia tecnológica común.

## Registro de invenciones y prioridad de la cartera

La referencia heredada al modelo de madurez de Mankins para NASA (1995) aporta el marco TRL del 1 al 9. El [modelo de Cooper de 1990](https://doi.org/10.1016/0007-6813(90)90040-I) da contexto a las decisiones por etapas. Ninguna de esas referencias valida los coeficientes concretos del proyecto.

Se conservaron los pesos relativos heredados para mantener comparables las carteras. Evidencia e impacto reciben 20 cada uno. Madurez, componentes, viabilidad y novedad reciben 15 cada uno. El complemento del riesgo recibe 10. El sistema divide por la suma de pesos, 110 en la configuración inicial. La intención es que una combinación novedosa tenga que mostrar también evidencia e impacto. El cálculo de novedad compara los conjuntos de aportes dentro del registro con el índice de Jaccard. Un solapamiento de al menos 0,6 con una ficha anterior en el orden de puntuación sugiere fusionar.

Se reservan tres plazas de piloto para propuestas con al menos 60 puntos y un índice de evidencia de 0,55. Se reservan seis de maduración para puntuaciones desde 50. Las coincidencias y las propuestas por debajo de 40 van a archivo. Las demás quedan en vigilancia. En el perfil de prueba se usaron la ficha original y 14 casos sintéticos. El resultado fue 3 propuestas para piloto, 6 para maduración, 5 para vigilar y 1 para archivar o fusionar. Se comprobó que los puntajes estuvieran entre 0 y 100 y se detectara el duplicado introducido. Es una prueba de funcionamiento. La novedad legal, la madurez real y la utilidad clínica requieren evaluación independiente.

## Rendimiento y accesibilidad

Se ejecutó `tests/rendimiento.py` con Chromium 156.0.8078.79 sin interfaz, SwiftShader y `?fps&debug#explorar`, en una máquina virtual de dos CPU virtuales. Cada resolución usa un perfil nuevo y escala de píxel 1. Se midió una ventana de 6,5 segundos desde el primer cuadro de la muestra mediante `requestAnimationFrame`. El indicador interno usa ventanas propias y redondea. El tiempo DOM se tomó de `domContentLoadedEventEnd`. Es una referencia de inicialización y no mide la respuesta a un gesto real ni la primera pintura de la portada.

| Resolución | Edición y capa | DOM en ms | Cuadros/s de la muestra | Indicador final | Calidad final |
|---|---|---:|---:|---:|---|
| 1366 × 768 | 6.13 · 1 | 2 235 | 8,4 | 9 | Normal |
| 1366 × 768 | 7.0 · 1 | 1 364 | 11,5 | 12 | Baja |
| 390 × 800 | 6.13 · 1 | 920 | 15,6 | 16 | Normal |
| 390 × 800 | 7.0 · 1 | 1 082 | 16,9 | 18 | Baja |
| 1366 × 768 | 7.0 · 4 | 1 637 | 3,7 | 4 | Baja |
| 390 × 800 | 7.0 · 4 | 1 513 | 4,9 | 5 | Baja |

El HTML pasó de 495 608 a 2 413 909 bytes. La primera cifra excluye las dependencias externas al documento de 6.13. En 7.0 el HTML ya las contiene. Las pruebas se hicieron sirviendo los archivos desde memoria. La política del navegador gestionado bloqueó la navegación automática por `file://`. Playwright entregó el HTML en una dirección de prueba e interceptó cualquier petición adicional como error. El contenido funcionó sin peticiones externas.

El motor agrupa los nodos por forma y nivel mediante `InstancedMesh`, reduce los halos lejanos y detiene el dibujo del océano bajo la portada, en el catálogo y en las vistas 2D. El monitor reduce automáticamente la resolución si el promedio cae por debajo de 50 cuadros/s en escritorio o 30 en ventanas menores de 700 píxeles. El parámetro `?calidad=baja` permite empezar con resolución reducida y sin suavizado de bordes. Las dos mediciones de capa 1 mejoraron en esta corrida. También cambió la calidad final, por lo que no se puede atribuir la diferencia a una única optimización.

**Resultado pendiente.** No se alcanzaron 50 ni 30 cuadros/s en la máquina virtual. Una ventana de 390 px reproduce el ancho de un móvil, no su GPU. La capa 4 sigue siendo exigente. Para equipos sin aceleración conviene presentar el río, la matriz o el catálogo, y para una ponencia con WebGL ensayar en el equipo real.

Se revisaron capturas de 1440 × 900, 390 × 800 y 1920 × 1080. Una comprobación parcial con axe-core cubrió contraste, nombres accesibles, etiquetas y atributos ARIA en portada, menú, fichas y catálogo. No detectó infracciones en las reglas ejecutadas en esas muestras. No se certificó WCAG AA ni se realizó una sesión con lector de pantalla o con público. Los puntos próximos del río o la constelación pueden requerir búsqueda o filtros en pantalla pequeña.

## Pruebas de cierre

Las salidas siguientes proceden de la ejecución de los programas incluidos. La prueba bibliográfica se repitió en línea. La corrección final del texto de la hoja Léeme no cambió las huellas del HTML ni del JSON.

#### python3 build.py --xlsx

```text
Excel · 6 hojas y 1592 filas de datos en Nodos, incluidos los pulpos
Listo: 1570 nodos, 22 pulpos, 2069 conexiones, 150 documentos. Invenciones integradas: 1.
```

#### python3 tests/validar_datos.py

```text
OK · 1570 tecnologías, 22 convergencias, 2069 conexiones con nota y 150 documentos
6.13 · 597 registros conservados sin cambios
7.0 · 1047 registros verificados, 171 patentes y 952 DOI únicos
```

#### python3 tests/doi_check.py

```text
Crossref (en línea) total · 952 de 952 DOI con título y año coincidentes · 0 incidencias
```

#### python3 tests/humo.py

```text
OK · Portada antes del motor, cuatro accesos, cita, preferencia guardada y tours de 9 y 20 paradas
OK · Cinco enlaces #mascara, recuentos del río, la red y la matriz, desglose de celdas
OK · #explorar, búsqueda compartida, historial, comparación, linaje, teclado y cuatro temas
OK · Once familias de enlaces heredadas, QR, catálogo, calculadora y seis escenas a 1920 × 1080
OK · Clics a 1366 × 768 · nodo, escama, perla y cinco tipos de pulpo
OK · Toques y menú a 390 × 800 · nodo, escama, perla y cinco tipos de pulpo
OK · Registro local y conexión simulada a inventos, PUL-2026-001, 15 casos con duplicado · {'av': 3, 'ma': 6, 'vi': 5, 'ar': 1}
OK · Sin WebGL, catálogo automático con búsqueda y apertura de ficha
OK · Sin errores de JavaScript o consola ni peticiones externas
```

#### Cotejo adicional de XML oficiales con tests/epo_check.py --cache ../epo --csv

```text
EPO · 171 publicaciones B1 comprobadas en XML (descarga conservada)
```

#### python3 tests/invenciones.py

```text
OK · Misión local con tres roles, exportación Markdown, JSON y CSV, persistencia tras recarga
```

#### python3 tests/ponencia.py

```text
OK · Temporizador de 30 s, seis avances y salida automática con reloj controlado
```

#### python3 tests/compatibilidad.py

```text
OK · WebGL, Villarreal, QR, catálogo y recolector con PUL-2026-001 sin red
```

La carpeta temporal de XML no se distribuye. Para repetir la descarga oficial se usa `python3 tests/epo_check.py --csv`. El cotejo del Excel recalculó las fórmulas en una copia de revisión y confirmó 1 592 entradas, incluidas las 22 convergencias, y 206 marcadas con IA al incluir esos pulpos. No aparecieron errores de fórmula en la revisión.

## Límites de la entrega

- La prueba de `window.claude.use` utilizó una colección simulada. Se comprobó por separado la creación local y la descarga de archivos. No se escribió en una base real ni se comprobó una generación remota con Claude.
- La temporización de la ponencia se comprobó con un reloj controlado y el teclado. No se usó un mando físico, un proyector real ni una audiencia de prueba.
- La versión mantiene el perfil original de 6.13 y sus atribuciones. No se volvió a auditar la exactitud científica del fondo heredado. No se comprobó el firmware ni se certificó una invención.
- No se publicaron cambios en GitHub Pages ni en el artefacto. Los enlaces públicos pueden seguir mostrando la edición anterior. Los códigos QR generados desde un archivo local pueden apuntar a una ruta que solo existe en ese dispositivo.
- Las trece capturas disponibles en `capturas/` son nuevas o sustituyen las cuatro recibidas. El archivo de origen omitió otras capturas históricas. Esta entrega no solicita borrarlas al integrar.
