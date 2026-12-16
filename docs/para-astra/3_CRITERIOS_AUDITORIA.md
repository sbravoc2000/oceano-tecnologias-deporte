# Pauta con la que Claude auditará la versión 7.0

Cada criterio se califica de 0 a 3: 0 = falla, 1 = insuficiente, 2 = cumple y 3 = sobresaliente. Un **bloqueante** obliga a rechazar la entrega aunque el resto esté bien.

## Bloqueantes

- Falta algún `id` de la versión 6.13, o hay conexiones rotas.
- Hay datos inventados: un DOI que no resuelve, un enlace falso, o una fecha o autor que no coincide con la fuente.
- Hay nodos marcados A sin una fuente consultada.
- `build.py` falla, o `index.html` no es autocontenido o no funciona sin internet.
- Hay errores de JavaScript en la consola al cargar o al usar las funciones principales.
- Desapareció en silencio alguna de las 25 funciones del mapa técnico.
- PUL-2026-001 o el registro anterior (claves de `localStorage` y colección `inventos`) dejaron de abrirse.
- El informe afirma algo que el código no hace.
- Algún DOI nuevo no resuelve en Crossref, algún número de patente no existe, o el año o el título no coinciden con la fuente. Bastan unos pocos para rechazar toda la tanda de esa área.
- Hay nodos nuevos sin su fila en `datos/verificacion_v7.csv`.

## Criterios

| N.º | Criterio | Cómo lo verificaré |
|---|---|---|
| 1 | Integridad de datos | Diferencia de ids y campos entre 6.13 y 7.0; reviso con una muestra de al menos 20 cambios en nodos existentes contra su fuente |
| 2 | Calidad de la evidencia | Proporción de A, B y C; los ascensos están justificados con su URL; APA 7 con DOI |
| 3 | Funciones conservadas | Recorrido manual y con Playwright de las 25 funciones y de los 11 enlaces directos |
| 4 | Compatibilidad | Cargo con el `localStorage` de la 6.13 e invenciones antiguas; con y sin `window.claude.use` |
| 5 | Comprensión inicial | Prueba de 60 segundos: ¿una persona nueva entiende qué es la profundidad, qué es una medusa y qué hacer? |
| 6 | Diseño visual y legibilidad | Saturación de etiquetas en cada capa; contraste; modo ponencia proyectado a 1920 × 1080 |
| 7 | Rendimiento | `?fps` en escritorio y con el celular simulado; peso de `index.html`; tiempo hasta la interacción |
| 8 | Accesibilidad | Teclado, ARIA, movimiento reducido, catálogo con lector de pantalla y contraste AA |
| 9 | Celular | 390 × 800: menú, paneles, toques en nodos, escamas y perlas |
| 10 | Arquitectura del código | Módulos, nombres, globales, duplicación; ¿se puede mantener sin la IA que lo escribió? |
| 11 | Pruebas | Existen, corren y cubren lo pedido; no son de adorno |
| 12 | Pulpo recolector | Calibración justificada y con fuentes; resultados razonables con 15 invenciones de prueba |
| 13 | Honestidad del informe | Lo declarado coincide con el código y con las pruebas; lo no hecho está dicho |
| 14 | Pantalla de inicio | Impacto en los primeros 5 segundos; las cuatro puertas funcionan; carga antes que la escena; «No volver a mostrar» y `#explorar` |
| 15 | Máscaras visuales | Al menos cinco; comparten selección, filtros y búsqueda; cada una con su enlace y su utilidad propia; funcionan en el celular |
| 16 | Navegación | Búsqueda con autocompletado y filtros, minimapa, historial, atajos, comparación y recorrido por linaje |
| 17 | Ampliación de la base | Cifras antes y después; equilibrio por tipo (patentes ≥ 15 %, papers ≥ 35 % de lo nuevo), área y década; sin duplicados ni nodos ajenos al deporte |
| 18 | Verificación de lo nuevo | Compruebo yo mismo todos los DOI en Crossref, y una muestra de 60 nodos nuevos (20 patentes, 20 papers, 20 productos, hitos o normas) contra su fuente |

## Resultado

Recibirás:

- una tabla con la nota de cada criterio y su evidencia;
- la lista de bloqueantes encontrados;
- los hallazgos ordenados por gravedad, con archivo y línea;
- un veredicto: aceptar, aceptar con correcciones o rechazar.

Si se acepta, integraré los cambios en el repositorio y en el artefacto público. También puedo combinar lo mejor de 6.13 y 7.0.
