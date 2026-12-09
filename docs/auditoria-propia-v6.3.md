# Auditoría propia de la versión 6.3 y opciones de mejora

Fecha: 9 de diciembre de 2026. Complementa la auditoría externa de la versión 6.2 (`auditoria-v6.2-respuesta.md`) con lo que ella no pudo medir, porque esta revisión sí renderizó la escena.

## Método

- Página renderizada en Chromium con WebGL por software (SwiftShader), a 1400 × 860 px y en un celular simulado de 390 × 800 px.
- Escaneo automático de accesibilidad con axe-core 4 (reglas WCAG 2.0, 2.1 y 2.2 A y AA), en la vista general y con el catálogo abierto.
- Revisión de los datos con scripts: enlaces, referencias, cobertura por área, época y región, y vínculos de la serpiente.
- Prueba sin WebGL (contexto bloqueado) y del flujo de búsqueda, catálogo, tour y modo ponencia.

Límites: SwiftShader dibuja con la CPU, así que el tiempo por cuadro medido (mediana 217 ms) no representa una GPU real; no se probó con lector de pantalla humano, proyector ni equipos físicos.

## Resultados medidos

| Aspecto | Resultado |
|---|---|
| axe-core (WCAG A/AA) | 0 infracciones automáticas en la vista 3D y en el catálogo. Un escaneo automático no garantiza conformidad: el contraste de las etiquetas sobre el 3D no se puede medir así |
| Contraste en fichas | Texto secundario `#93b8c4` sobre el panel (`#03151f` al 93 %) ≈ 8:1; texto principal ≈ 15:1. El riesgo está en las etiquetas flotantes sobre zonas brillantes del 3D, no en las fichas |
| Sin WebGL | Abre el catálogo; sin errores |
| Celular (390 × 800) | El panel inferior ocupa 337 px, el 42 % de la pantalla; 36 controles miden menos de 44 px de alto (chips de 26 px, botones de 32 px) |
| Etiquetas | 98 en el DOM, 33 visibles en la vista general |
| Peso | `index.html` de 370 kB con los datos; Three.js y las fuentes se cargan de CDN (cdnjs y Google Fonts) |
| Datos | 494 tecnologías: 84 A, 334 B, 76 C. Sin enlace: 1 A, 242 B y 76 C (319 nodos, 65 %). Todas tienen referencia escrita |
| Serpiente | 39 documentos, 86 vínculos; 5 apuntan a tecnologías posteriores al documento (ya señalados en la ficha) |
| Cobertura regional | Un solo nodo peruano (Villarreal) y uno latinoamericano (pista de tartán, México 1968) |
| Cobertura temporal | 46 nodos antes de 1900, 66 desde 2020; 106 usan IA |

## Hallazgos

| ID | Hallazgo | Severidad | Por qué importa |
|---|---|---|---|
| P1 | Depende de internet para Three.js y las fuentes | Alta | En un auditorio con wifi inestable la página puede no cargar el 3D justo en la ponencia |
| P2 | En celular el panel ocupa casi la mitad de la pantalla | Alta | El océano queda reducido a una franja; los asistentes lo abrirán desde el QR en su teléfono |
| P3 | No hay enlaces a una vista o a un nodo concreto | Media | No se puede poner un QR que abra directamente la serpiente, Villarreal o una escena de la ponencia |
| P4 | 65 % de los nodos no tiene enlace a su fuente | Media | La ficha cita, pero el lector no puede verificar con un clic |
| P5 | Casi no hay historia peruana ni latinoamericana | Media | El público principal es peruano; Villarreal queda aislado como único hito local |
| P6 | El modo IA solo atenúa y el autómata sigue siendo opaco para el público | Baja | Ya se aclaró el texto, pero no hay una explicación visual del puntaje |
| P7 | Rendimiento sin medir en hardware real | Media | La escena actualiza cientos de líneas y etiquetas por cuadro; en laptops modestas puede ir lenta |
| P8 | Solo en español | Baja | Limita el uso en la pasantía internacional y en congresos |

## Opciones de mejora

### Rápidas (horas)

1. **Funcionar sin internet.** Incluir Three.js y las fuentes dentro del repositorio (y del artefacto) para que la página cargue sin CDN, y preparar una copia local en una memoria USB para la ponencia. *Recomendado antes de cualquier presentación.*
2. **Enlaces directos.** Que la dirección guarde la vista (`#nodo=villarreal`, `#serpiente`, `#escena=mocap`) y un botón «Copiar enlace a esta vista». Con eso se generan QR por escena.
3. **Panel plegable en celular.** En pantallas pequeñas, mostrar solo el año y un botón «Menú» que despliega filtros y botones; chips y botones de 44 px.
4. **Indicador de rendimiento.** Un parámetro `?fps` que muestre cuadros por segundo y baje la calidad (menos etiquetas, sin antialias) si el equipo es lento.

### Intermedias (días)

5. **Escenas de la ponencia.** Cinco escenas guardadas que se recorren con las flechas del control remoto: profundidad y tiempo, Villarreal y el salto, ruta del mocap, serpiente de la evidencia, del océano al LCM.
6. **Ruta peruana y latinoamericana.** Una nueva ruta (como el calamar) que vaya de Villarreal (1919) a la investigación actual del LCM, con hitos verificados de la biomecánica y las ciencias del deporte en el Perú y la región. Requiere búsqueda documentada; no se inventan hitos.
7. **Calculadora de Villarreal.** Una ficha interactiva que aplique sus fórmulas (altura del salto con h = V²/2g, constante del hombre, ángulo para empujar) y las compare con un salto medido hoy en plataforma de fuerza o con My Jump. Conecta 1919 con el taller CMJ y la validación Wii frente a AMTI.
8. **Enlaces de fuente por lotes.** Buscar DOI o enlaces institucionales para los 242 nodos B sin enlace, empezando por los de peso visual 3 y los de la serpiente.

### Grandes (semanas)

9. **Tipado de la serpiente revisado por el autor.** Clasificar a mano los 86 vínculos (usado en el estudio, validado, operacionaliza la variable, aplicación posterior, hipótesis) y añadir estudios de validez de cada dispositivo.
10. **Versión en inglés** de la interfaz y de las fichas principales.
11. **Estudio educativo.** Comparar el océano 3D con el catálogo 2D en estudiantes (tiempo para encontrar una ficha, comprensión, carga cognitiva y SUS) y publicarlo junto con un release archivado con DOI.

## Recomendación

Para la ponencia, hacer primero 1, 2, 3 y 5: aseguran que la página cargue, que se vea bien en el teléfono de los asistentes y que la exposición siga un guion. Para el valor científico y local, seguir con 7 y 6, que convierten a Villarreal en el puente entre la historia y el trabajo del LCM.

## Estado tras la versión 6.4.0

| Opción | Estado |
|---|---|
| 1. Funcionar sin internet | Hecho |
| 2. Enlaces directos y QR | Hecho |
| 3. Panel plegable en celular | Hecho |
| 4. Indicador de rendimiento y calidad adaptativa | Hecho (falta medir en equipos reales) |
| 5. Escenas de la ponencia | Hecho (cinco escenas; la quinta es la frontera, porque aún no hay hitos verificados del LCM) |
| 6. Ruta peruana y latinoamericana | Hecho en 6.5.0: ruta andina con lobo marino (falta el año de creación del LCM) |
| 7. Calculadora de Villarreal | Hecho |
| 8. Enlaces de fuente por lotes | Pendiente |
| 9. Tipado de la serpiente | Pendiente: requiere revisión del autor |
| 10. Versión en inglés | Pendiente |
| 11. Estudio educativo | Pendiente |
