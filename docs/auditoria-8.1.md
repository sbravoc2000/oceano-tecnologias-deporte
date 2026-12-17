# Océano de tecnologías del deporte

## Qué se corrigió

La ficha de Kinovea estaba representada por una malla hueca. El programa aplicaba el aspecto de la categoría C también al cuerpo del pulpo. El área de selección era pequeña y la etiqueta no aceptaba pulsaciones. El nivel C se conserva en la ficha para señalar la incertidumbre de la fecha o la fuente.

Ahora los seis pulpos clasificados C conservan su superficie. Se puede abrir Kinovea pulsando el animal de la izquierda, su modelo dentro del mapa o su etiqueta. La cámara deja espacio a la ficha y vuelve al encuadre anterior al cerrar. En una segunda revisión se corrigió un toque móvil que además activaba un botón de la ficha recién abierta.

![Modelo de Kinovea seleccionado en la vista del océano.](../capturas/81-kinovea.png)

## Qué probar en la aplicación

| Recorrido | Resultado que puedes observar |
|---|---|
| Explorar libremente → Kinovea → Ver Kinovea por dentro | Ficha, estudio de salto, simulación de inclinación y acceso a la medición manual sobre material local. |
| Laboratorio → Desmontar la plataforma de fuerzas | Modelo orientable con cuatro apoyos. Al desplazar la carga se recalculan las reacciones laterales y el centro de presión. |
| Inventar con el pulpo → Generar tres alternativas | Tres combinaciones y ocho etapas, desde la exploración hasta la ruta de desarrollo. Se incluyen hipótesis, señales de fallo y expedientes. |
| Validar → Revisión del tiburón | Objeciones relativas a la pregunta, al método y a la propuesta elegida. Las respuestas quedan en la copia del proyecto. |
| Oportunidades → una zona de la fosa → Investigar con el pulpo | Pregunta editable, procedencia de la señal y cobertura documental del atlas. |
| Nadar → Avanzar → Regresar | Desplazamiento en el océano y retorno a la vista general. El audio requiere activación manual. |

La ballena abre los hitos. La tortuga recupera registros históricos. El cardumen compara periodos de investigación. El cangrejo selecciona la alternativa de recursos mínimos. El arrecife permite seguir transferencias. La perla da acceso a los proyectos. El tiburón revisa el proyecto activo y usa el caso de ejemplo si todavía no se inició otro. En móvil se cambia de pareja con **Más fauna**.

## El caso de los futbolistas juveniles

El expediente plantea cómo estudiar el acuerdo de una medición angular durante un ejercicio nórdico. La alternativa básica utiliza vídeo lateral y marcado manual. Las otras dos exploran la estimación automática de pose y la comparación de instrumentación inercial y óptica. La referencia de laboratorio requiere una cotización o un convenio de uso.

![Selección de componentes para el caso guiado.](../capturas/81-pulpo.png)

La revisión incluye los antecedentes Nordic Angle y DrGoniometer. La fuerza excéntrica y el ángulo son magnitudes distintas. Para estimar riesgo de lesión haría falta un estudio prospectivo con exposición, lesiones confirmadas y validación externa. Se deben resolver las condiciones éticas antes de involucrar a menores.

Los 35 USD del escenario ilustran cómo repartir un tope de compra de materiales. No representan una oferta comercial. Las cotizaciones de referencia y personal siguen pendientes. La prueba automática rechazó 100 USD y admitió 99,99 USD cuando todos los campos se habían completado y el requisito decía «inferior a 100 dólares». TRL 2 describe una propuesta conceptual sin validación experimental.

## Qué se midió

| Comprobación | Resultado |
|---|---|
| Datos de origen | 1.570 tecnologías, 22 convergencias, 2.069 relaciones y 150 documentos. El JSON coincide byte a byte con el de la entrega anterior. |
| Laboratorio | Se generaron las 1.592 fichas sin referencias indefinidas en la plantilla. Se probaron siete escenarios, tres alternativas por escenario, conversación, guardado y recuperación de proyectos. |
| Interacción en el agua | Pruebas con clic y toque en Kinovea, seis zonas, ocho acciones de fauna, acercamiento, audio, control de nado y retorno. |
| Pantallas | Diez estados en seis tamaños desde 320 × 660 hasta 1.440 × 900. Sin desbordamiento horizontal en los controles revisados. Se ejecutó una selección de reglas de axe-core en escritorio. |
| Medición local | Figura y PNG en escritorio y pantalla táctil simulada. Se comprobó también un vídeo WebM sintético en escritorio. Se exportaron coordenadas, tiempo cuando correspondía y ángulo. |
| Funciones heredadas | Se comprobaron las cinco vistas, rutas, enlaces, tours, inventos, presentación, galería, movimiento y catálogo sin WebGL. |
| Apertura sin red | Se cargó el HTML completo en memoria, se creó el caso, se descargó el JSON y se abrió la figura de práctica. El navegador administrado de pruebas bloqueó la navegación directa por file://. |

El ejercicio de la figura usa una inclinación de 37°. Las pulsaciones simuladas devolvieron de 37,69° a 38,66° según el tamaño y el redondeo de coordenadas. Es una prueba de interacción sobre una imagen sintética. No estima la precisión en deportistas.

![Práctica de lectura de un ángulo y descarga del CSV.](../capturas/81-medicion-1440.png)

## Capa 4 y rendimiento

La vista lejana combina hitos, un registro representativo de cada área, rama y década, y elementos activos. En una prueba a 1.366 × 768 se vieron 302 registros frente a 1.570 al activar **Todo visible**. Las llamadas de dibujo de esa toma se redujeron de 899 a 345. El número puede variar por movimiento, filtros y selección. La búsqueda y la vista detallada conservan todos los registros.

| Vista | 8.0 en 1.366 × 768 | 8.1 en 1.366 × 768 | 8.0 en 390 × 800 | 8.1 en 390 × 800 |
|---|---:|---:|---:|---:|
| Capa 1 | 6,8 fps | 10,5 fps | 12,6 fps | 20,7 fps |
| Capa 4 | 2,8 fps | 7,0 fps | 4,3 fps | 13,2 fps |

La medición corresponde al navegador Chromium 156 mediante SwiftShader en una máquina virtual de dos CPU. Cada lectura usa una ventana de 6,5 segundos de animación. Las cifras de 8.0 proceden de su registro previo y las de 8.1 se midieron en esta revisión. La capa 4 sigue teniendo movimiento entrecortado por software. Faltan pruebas en teléfonos físicos y en equipos con GPU dedicada.

## Alcance científico y técnico

- Hay seis simulaciones en **19 fichas prioritarias**. El resto utiliza diagramas de familia, fuentes y conexiones disponibles. La plataforma es una geometría didáctica de cuatro apoyos. Su forma y sus cifras simuladas no especifican las de un producto concreto.
- La herramienta de marcado manual pertenece a Océano. No ejecuta el software Kinovea ni identifica lesiones. Se probó con archivos sintéticos. El soporte de formatos y la precisión temporal dependen del navegador.
- El diálogo, la generación de alternativas y la revisión utilizan reglas y búsquedas locales en las fichas. Los documentos sugeridos requieren lectura crítica. La coincidencia con una patente no determina novedad, infracción ni libertad de operación. No se repitió la auditoría bibliográfica completa de 8.0.
- Las seis oportunidades describen cobertura de la colección. La falta de un documento asociado no prueba ausencia de estudios. Solo 187 de los 1.570 registros incluyen país. Ese país puede ser el del titular de una patente.
- Los animales del mapa son modelos tridimensionales estilizados. Las siete vistas de detalle de la galería se mantienen separadas. El mapa necesita WebGL y el catálogo ofrece acceso a las fichas y al laboratorio sin él.
- Esta auditoría es una revisión técnica interna. No incluye ensayos con deportistas, evaluación clínica, certificación de hardware ni revisión externa del método.

El SHA-256 de `datos/oceano_datos.json` es `012b306ec5a2a348d65b41ee128a818c073c45ca0f97b17dee568fec5652355c`. Las pruebas y sus instrucciones se incluyen en el repositorio. Consulta las [fuentes y tarifas de las fichas](fuentes-8.1.md).

