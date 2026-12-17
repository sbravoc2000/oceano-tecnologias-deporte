# Auditoría de Claude a la versión 8.1.0 y correcciones de 8.1.1

Fecha: 17 de diciembre de 2026. Pauta: `docs/para-astra/3_CRITERIOS_AUDITORIA.md`, con 8 bloqueantes y 18 criterios calificados de 0 a 3.

## Veredicto

**Aceptar con correcciones.** No se encontró ningún bloqueante. Las seis correcciones necesarias se aplicaron en la versión 8.1.1, que es la que queda publicada.

## Bloqueantes

| Bloqueante | Resultado |
|---|---|
| Ids de 6.13 perdidos o conexiones rotas | Ninguno. Los 523 nodos, 22 pulpos, 52 escamas y 893 conexiones siguen; ningún campo de los nodos de 6.13 cambió |
| Datos inventados | Ninguno en la muestra: 60 de 60 registros coinciden con su fuente (ver abajo) |
| Nodos A sin fuente consultada | Ninguno en la muestra: las 20 patentes A coinciden con la EPO o Google Patents y los 20 productos, hitos o normas A con su página oficial |
| `build.py` falla o el HTML depende de internet | No: la compilación reproduce el HTML byte a byte y las pruebas bloquean toda petición externa |
| Errores de JavaScript | Ninguno en las pruebas ni en el recorrido manual |
| Funciones eliminadas en silencio | Ninguna: las pruebas de humo recorren las 25 funciones y los enlaces directos |
| Invenciones o registro anterior rotos | No: PUL-2026-001, las claves de `localStorage` y la colección `inventos` funcionan |
| El informe afirma algo que el código no hace | Una contradicción menor, corregida (hallazgo 5) |

## Muestra verificada contra la fuente

Se eligieron al azar (semilla 20261217) 20 artículos, 20 patentes, 20 productos, hitos o normas y 8 escamas nuevas. El detalle está en `docs/auditoria-claude-8.1-muestra.csv`.

| Tipo | Revisados | Coinciden | Observaciones |
|---|---:|---:|---|
| Artículos | 20 | 20 | En tres casos la ficha usa el año del número impreso y no el de la publicación en línea (aceptable en APA 7) |
| Patentes europeas B1 | 20 | 20 | Número, título, inventores, titular y prioridad; en una, la página no mostraba el inventor ni la fecha de concesión |
| Productos, hitos y normas | 20 | 20 | Fecha y función descrita coinciden con la nota oficial |
| Escamas de evidencia | 8 | 4 | Las otras 4 no se pudieron leer por el límite del servicio de lectura, no por un error del dato |

## Calificación

| N.º | Criterio | 8.1.0 | 8.1.1 | Evidencia |
|---|---|:-:|:-:|---|
| 1 | Integridad de datos | 3 | 3 | Diferencia de ids y campos contra 6.13: sin pérdidas ni cambios |
| 2 | Calidad de la evidencia | 2 | 3 | Niveles prudentes (artículos en B); las descripciones de plantilla se corrigieron |
| 3 | Funciones conservadas | 3 | 3 | `humo.py` y recorrido manual a 1440 y 390 px |
| 4 | Compatibilidad | 3 | 3 | `compatibilidad.py`, `invenciones.py`, `archivo81.py` |
| 5 | Comprensión inicial | 2 | 2 | Portada clara con cuatro puertas; el laboratorio ofrece muchas opciones a la vez. No se probó con personas |
| 6 | Diseño visual y legibilidad | 3 | 3 | Portada tipo cartel, fauna y escena 3D cuidadas |
| 7 | Rendimiento | 1 | 2 | El HTML pesaba 10 MB (6,8 MB eran dos PNG en base64); ahora 4,2 MB. DOM listo en 1,6 s en escritorio y 1,1 s en celular (antes 2,2 y 1,7). Las cifras de cuadros por segundo con SwiftShader no representan una GPU real |
| 8 | Accesibilidad | 2 | 3 | axe-core (WCAG 2 A y AA) en portada, océano, catálogo, laboratorio y celular: una lista inválida, corregida; ahora 0 infracciones |
| 9 | Celular | 3 | 3 | Menú, fichas, medición, mapa e invención a 390 px |
| 10 | Arquitectura del código | 2 | 2 | 46 módulos de JS y 9 de CSS, pero se concatenan en un ámbito compartido y el orden importa; `data_v7.py` pesa 1,5 MB |
| 11 | Pruebas | 3 | 3 | 18 scripts de prueba (más uno de apoyo) que corren y fallan cuando algo se rompe |
| 12 | Pulpo recolector | 2 | 2 | Con 15 casos reparte 3, 6, 5 y 1, y detecta el duplicado. No revisé a fondo la calibración |
| 13 | Honestidad del informe | 2 | 3 | Una contradicción sobre la lámina y un aviso de imágenes con IA que solo figuraba en `docs/` |
| 14 | Pantalla de inicio | 3 | 3 | Cuatro puertas, cifras, cita, «No volver a mostrar» y `#explorar` |
| 15 | Máscaras visuales | 3 | 3 | Cinco vistas con enlace propio que comparten búsqueda, filtros y fichas |
| 16 | Navegación | 3 | 3 | Historial, brújula, comparación, linaje y atajos |
| 17 | Ampliación de la base | 2 | 2 | 1047 tecnologías nuevas (patentes 16 %, artículos 82 %). Débil en historia: solo 79 (7,5 %) son anteriores a 1990. Los 17 productos nuevos son de dos marcas (14 de Apple y 3 de Google) |
| 18 | Verificación de lo nuevo | 2 | 3 | 60 de 60 coinciden; las descripciones ya no afirman lo que el título no respalda |

## Hallazgos y correcciones

1. **Descripciones de plantilla (importante).** 830 de los 854 artículos nuevos tenían un texto genérico: 445 decían solo que el trabajo «permite plantear una pregunta» y otros omitían la población estudiada (por ejemplo, pacientes con diabetes tipo 2 o con fibromialgia). *Corrección:* cada una muestra ahora el título original verificado en PubMed y Crossref, con su autor y su año. Las afirmaciones de validez o repetibilidad se conservan solo cuando el título las respalda (307 casos) y la pregunta se conserva como «pregunta para el aula» (445). Las 24 descripciones propias no cambian.
2. **Conexiones del mismo año presentadas como linaje (importante).** 721 de las 1176 conexiones nuevas unen registros del mismo año con el tipo «Evolución», y la ficha las mostraba como «Antecesor» o «Sucesor en el linaje». *Corrección:* cuando los dos registros son del mismo año, la ficha y el catálogo dicen «Mismo año en la serie».
3. **Peso de la página (moderado).** *Corrección:* la portada y la lámina se integran como WebP (0,7 MB en lugar de 5,3 MB). Los PNG originales siguen en el repositorio con sus metadatos de procedencia. El HTML baja de 10,0 a 4,2 MB.
4. **Ilustraciones generadas con IA sin aviso en la aplicación (moderado).** Los metadatos C2PA de la portada y de la lámina indican que se generaron con ChatGPT. *Corrección:* el aviso figura ahora en «Cómo citar» y en el README.
5. **Contradicción en la documentación (menor).** `docs/edicion-7.1.md` decía que la lámina no se cargaba en el atlas, pero `build.py` la integra en el laboratorio. *Corrección:* el texto se actualizó.
6. **Lista vacía inválida (menor).** El laboratorio escribía «—» directamente dentro de una lista cuando no había documentos. *Corrección:* el texto va dentro de un elemento de la lista.

## Recomendaciones que no se aplicaron

- Equilibrar los productos con otras marcas y con instrumentos de laboratorio, y ampliar el período 1850–1990, con la misma regla de verificación.
- Escribir resúmenes propios de los artículos más importantes a partir de su resumen publicado.
- Revisar la calibración del pulpo recolector con la base ampliada.
- Aclarar la licencia: el README dice que la base es CC BY 4.0, pero `LICENSE` y `CITATION.cff` solo declaran MIT.

## Pruebas de 8.1.1

- `validar_datos.py`: 1570 tecnologías, 22 convergencias, 2069 conexiones y 150 documentos; 597 registros de 6.13 sin cambios.
- Pasan `humo.py`, `inmersion81.py`, `capas81.py`, `medicion81.py`, `compatibilidad.py`, `invenciones.py` y `archivo81.py`.
- Recorrido manual a 1440 y 390 px:
  - Kinovea abre solo su ficha, y la medición con la figura de práctica da 37,7°.
  - `#lab=comprender&id=kistler` abre la plataforma de fuerzas, y la zona 6 del mapa de oportunidades muestra su detalle.
  - «Inventar con el pulpo» genera tres alternativas, y el expediente se descarga.
  - El menú del celular funciona y no hay errores de consola.
- axe-core: 0 infracciones en 5 vistas.

## Seguimiento en 8.1.2

| Pendiente | Resultado |
|---|---|
| Productos nuevos solo de Apple y Google | Se añaden seis productos de Catapult, Wahoo, Garmin, Stryd, Abbott y KINEXON, cada uno con la fuente del fabricante. |
| Pocas altas anteriores a 1990 (7,5 %) | Se añaden diez artículos de 1953 a 1982 con DOI, conectados con nodos existentes como Hill, Wingate, Komi y Bosco y Harvard Fatigue Laboratory. |
| Calibración del recolector | El autómata usa una mezcla fija por tipo. Los nodos de partida pasan del 65 % al 32 % de artículos, y el radar muestra solo productos, hitos y normas. |
| Licencia de los datos | Queda pendiente la decisión del autor. |

Las fuentes de las 17 altas están en `datos/verificacion_v8.csv`. Ninguna se pudo cotejar en PubMed desde este entorno. Los DOI se confirmaron con los registros de las revistas y las listas de referencias de PMC.
