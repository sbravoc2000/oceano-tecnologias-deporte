# Auditoría de Océano 8.0

**Diciembre de 2026 · Revisión técnica y de contenido antes de la entrega**

El recorrido principal se puede completar sin conexión. Una pregunta lleva a una comparación, una propuesta, una revisión crítica y un expediente que se puede guardar y volver a importar. El trabajo pendiente más importante es medir la utilidad del sistema con estudiantes e investigadores y probar la escena 3D en equipos físicos.

## Qué cambió después de la primera revisión

| Hallazgo | Corrección y comprobación |
|---|---|
| En móvil era fácil pasar por alto «Validar» y «Conversar». | Los seis accesos ocupan dos filas en pantallas pequeñas. Se comprobó la navegación hasta un ancho de 320 píxeles. |
| El diálogo mostraba el final de respuestas largas y ocultaba la pregunta. | Al enviar una consulta se presenta el inicio del último intercambio. La entrada permanece disponible y el historial tiene desplazamiento propio. |
| Faltaba margen en el cuaderno de instrumentos y varias comparaciones aparecían como «Trabajo ↔ App». | Se restituyó el margen y se añadieron nombres como «Villarreal ↔ My Jump». La prueba de diseño comprueba ahora la posición del contenido. |
| El borrador podía perderse al cambiar de sección. | Se conservan los campos durante la sesión. Se ensayó volver al formulario, editar el límite, exportar el expediente y abrir el JSON. |
| Una lectura sobre pliometría podía parecer evidencia de validez del teléfono. | Se separaron las lecturas sobre métodos de los resultados temáticos. En el ejemplo aparece el [trabajo de Pueo y colaboradores sobre Kinovea](https://doi.org/10.1016/j.physbeh.2020.113144). El usuario debe comprobar población, variable y procedimiento. |
| Una coincidencia de «cámara» llevó a una patente de cámara de aire de zapatilla en una pregunta de vídeo. | Los siete casos guiados emplean una selección de antecedentes por componente. Se verificó que la respuesta de salto excluye EP3179876 y conserva la referencia de captura de movimiento EP2785424. Las preguntas abiertas siguen usando palabras clave. |
| Las tres alternativas podían diferenciarse solo por el equipo. | Cada uno de los siete problemas tiene tres procedimientos específicos. Se ejercitaron las 21 combinaciones. La opción abierta permite definir otra variable y referencia. |
| Las luces individuales añadían trabajo al representar el catálogo completo. | Se agruparon las luces y los anillos por textura y se simplificaron las esferas pequeñas a distancia en calidad baja. Se mantuvo la geometría detallada en la galería. |

## Qué se comprobó

Las pruebas usaron Chromium 156 en Linux. El navegador recibió el HTML desde memoria y bloqueó las peticiones externas durante las pruebas funcionales. Se probaron tanto WebGL por software como el catálogo de reserva sin WebGL.

- **Base del atlas.** El JSON coincide byte por byte con el de 7.1. Conserva 1 570 tecnologías, 22 convergencias, 2 069 relaciones y 150 documentos. El libro regenerado tiene seis hojas. Se comprobó que el código genera el contenido y el esquema de las 1 592 fichas sin errores ni campos indefinidos.
- **Conversación.** Se probaron el salto con teléfono, el cambio de 100 a 80 USD, referencias a la segunda opción, comparación de equipos, cambio de tema, búsqueda de un número ausente, apertura del calamar y una consulta de natación que recupera EP3429704B1. La conversación recuerda el contexto mientras la página sigue abierta. Se verificó la descarga del historial.
- **Seguridad y privacidad.** El chat utiliza reglas y búsqueda local. Se probó que texto introducido con etiquetas de script se exporte como texto inerte. El importador rechazó un JSON sin el formato correspondiente. No se efectuó una auditoría de seguridad independiente. Al pulsar enlaces de búsqueda externos pueden salir la pregunta y la variable. Evita información personal.
- **Diseño y accesibilidad.** Se probaron diez estados en seis tamaños, desde 320 × 660 hasta 1 440 × 900, sin desbordamientos horizontales del contenido. Se revisaron además los controles y textos de la portada y el laboratorio con once reglas de axe-core a 1 440 × 900. Estas verificaciones parciales no constituyen certificación de accesibilidad.
- **Proyectos.** Se ensayaron importes con coma decimal, presupuestos con y sin exceso, guardado, recarga del navegador, recuperación y exportaciones HTML, Markdown y JSON. El precio queda pendiente si falta una cotización. La persistencia local depende de los permisos del navegador y del origen del archivo.
- **Concordancia.** Con pares (10, 11), (12, 12) y (15, 14), la diferencia B − A da sesgo 0, error absoluto medio 0,6667 y límites de concordancia de −1,96 y +1,96. Se comprobó el CSV y se rechazó una fila no numérica. Tres pares sirven para comprobar el cálculo. La estimación requiere datos suficientes y no ajusta medidas repetidas ni estima intervalos de confianza.
- **Estudio propuesto.** Se comprobó que 18 identificadores simulados se repartieran en tres grupos de seis, que la hoja de evaluación omitiera el grupo y que la de coordinación conservara la clave. El generador rechazó 19 al exigir grupos del mismo tamaño. Es un diseño de estudio sin participantes reclutados ni resultados.
- **Funciones anteriores.** Pasaron las pruebas de las cinco vistas, rutas, filtros, comparación, calculadora de salto, QR, presentación de seis escenas, registro de invenciones y galería de siete modelos. Se comprobaron también los nueve accesos ilustrados, la activación voluntaria del audio y el regreso al mapa.

## Rendimiento 3D

El indicador recoge cuadros por segundo en ventanas de 6,5 segundos con SwiftShader, que dibuja por software. Cada tamaño es una ventana simulada. Una ejecución por condición permite detectar problemas gruesos, pero la carga del servidor puede cambiar. Los resultados de 7.1 proceden de sus registros anteriores.

| Versión | 1 366 × 768, básica | 390 × 800, básica | 1 366 × 768, completa | 390 × 800, completa |
|---|---:|---:|---:|---:|
| 7.1 de referencia | 10,1 | 16,6 | 3,3 | 3,9 |
| 8.0 antes de optimizar | 7,0 | 10,9 | 2,7 | 3,6 |
| 8.0 de entrega | 6,8 | 12,6 | 2,8 | 4,3 |

Las metas de 50 cuadros por segundo en portátil y 30 en teléfono quedan sin acreditar. Para una demostración en un equipo lento conviene empezar con la capa básica. El laboratorio y el catálogo permiten continuar la investigación sin representar la escena 3D. La versión autónoma pesa 9,94 MB e integra sus imágenes y datos.

## Cómo interpretar las respuestas

**Una propuesta sigue siendo una hipótesis.** Las letras A, B y C indican el grado de comprobación de la fuente. Los resultados del mapa describen la cobertura del atlas. Solo 187 tecnologías tienen un país explícito y ese país puede corresponder al titular de la patente. Una celda vacía no demuestra que un problema carezca de estudios.

La colección conserva las 171 patentes europeas documentadas en la ampliación previa. En esta revisión se comprobó la integridad de los registros locales. No se volvió a contactar a cada editorial u oficina. Las sugerencias de antecedentes no establecen novedad, titularidad vigente ni libertad de operación.

El laboratorio ofrece navegación en español, inglés y portugués. Se conservan el idioma original de las fichas, el español de la interfaz clásica y parte del contenido didáctico. Los nueve accesos marinos nuevos son ilustraciones funcionales. La galería mantiene siete modelos 3D.

## Cómo repetir la evaluación

El ZIP incluye el registro de pruebas en `docs/pruebas-8.txt`, los programas de comprobación en `tests/` y un caso reproducible en `docs/ejemplo-salto/`. El archivo `proyecto.json` se abre desde **Proyectos → Importar proyecto JSON**. Para valorar la utilidad con usuarios, el protocolo propone la misma consigna y tiempo para tres grupos, calificación independiente por dos jueces y revisión de originalidad, factibilidad y respaldo.
