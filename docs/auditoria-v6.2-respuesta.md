# Respuesta a la auditoría independiente de la versión 6.2

Auditoría recibida el 9 de diciembre de 2026 (17 hallazgos, calificación global 2,75 de 5). Esta tabla registra qué se aceptó, qué se discute y qué quedó en la versión 6.3.0.

| ID | Hallazgo | Decisión | Qué se hizo en 6.3 | Pendiente |
|---|---|---|---|---|
| H01 | Fallo total sin WebGL | Aceptado | Detección previa de WebGL y captura del error del renderizador; sin WebGL se abre el catálogo textual | Probar en equipos reales sin GPU |
| H02 | Sin alternativa textual al 3D | Aceptado | Catálogo textual: tecnologías por área, pulpos, evidencia y ruta del mocap, con filtro, fichas y conexiones | Registro y pulpos generadores en modo sin 3D |
| H03 | Teclado y foco incompletos | Aceptado en parte | Escape, + y −, ▲ ▼ con teclado, atajos fuera de campos de texto, `aria-valuetext` con el año, región `aria-live` y retorno del foco | Prueba con NVDA y VoiceOver |
| H04 | Contraste y dependencia del color | Aceptado como riesgo | Sin cambios de paleta en esta versión | Medir contraste real y probar daltonismo y proyector |
| H05 | Movimiento no desactivable | Aceptado | Botón «Pausar animación»; activado por defecto con `prefers-reduced-motion` | — |
| H06 | Interfaz compacta en móvil y proyector | Aceptado en parte | Modo ponencia con textos y botones grandes; barra de desplazamiento visible en leyendas móviles | Objetivos táctiles de 44 px en todo el panel |
| H07 | Búsqueda silenciosa y reinicio parcial | Aceptado | Lista de resultados (nombre, descripción, fuente), mensaje sin resultados; «Vista general» restablece año, filtros y modo IA; texto del modo IA corregido (resalta, no filtra) | — |
| H08 | Carga cognitiva y tour pasivo | Aceptado en parte | Tour esencial de 8 paradas con opción completa | Rutas temáticas y preguntas de comprensión |
| H09 | A/B/C comunicado como evidencia | Aceptado | Renombrado como verificación de la fuente y nota explícita en leyenda, catálogo y README | Registrar fecha, método y revisor de cada verificación |
| H10 | La serpiente mezcla evidencia de intervención y de dispositivo | Aceptado | «Evidencia relacionada»; cada vínculo indica si la tecnología es posterior al documento y una advertencia aclara que no prueba validez | Tipar cada vínculo a mano (usado en el estudio, validado, operacionaliza la variable, aplicación posterior, hipótesis) y añadir estudios de validez propios (p. ej., Opar 2013 para NordBord) |
| H11 | Referencias y fechas | Aceptado | Patente US 3,020,639; DOI de Pareja-Blanco 2017 y Gollnick y Karpovich 1964; autoría ACSM 1998 y 2009; Trionda 2025; sandalia como fecha simbólica | Ficha catalográfica de «Trabajo mecánico del hombre» (1919) |
| H12 | No exhaustivo ni para decidir | Aceptado | Alcance declarado en README | Protocolo de búsqueda y filtros por población y constructo |
| H13 | El autómata es heurístico | Aceptado | Apagado por defecto; fichas como «hipótesis de diseño» con advertencia | Semilla reproducible |
| H14 | Registro frágil | Aceptado en parte | UUID interno, aviso si el navegador no guardó, descarga .md con Blob | Importar registro y resolver conflictos entre navegadores |
| H15 | Coste de renderizado | Aceptado como riesgo | La pausa evita el movimiento, pero el cuadro sigue dibujándose | Perfilado en hardware real y servir Three.js localmente |
| H16 | Sin modo presentación | Aceptado en parte | Modo ponencia y tour esencial; el tour no se abre solo en ese modo | Escenas guardadas por enlace y guion de 10 minutos |
| H17 | Publicación y reproducibilidad | Aceptado | — | Release con DOI (Zenodo), diccionario de datos y pruebas de integridad |

## Puntos que se discuten

- **H04 y H06.** El auditor no pudo renderizar la escena (falló WebGL en su navegador), así que contraste, tamaño de objetivos y rendimiento son riesgos inferidos y no mediciones. Se tratan como pendientes de prueba, no como fallas confirmadas.
- **H10.** Que una tecnología sea posterior al documento no invalida el vínculo: la serpiente quiere mostrar qué avance del deporte aplica o mide cada tecnología. Lo que sí se corrige es que no se presente como prueba de validez.
- **Calificación de accesibilidad (1/5).** Se aceptaba antes de esta versión; el catálogo textual y la pausa responden a los dos hallazgos críticos.
