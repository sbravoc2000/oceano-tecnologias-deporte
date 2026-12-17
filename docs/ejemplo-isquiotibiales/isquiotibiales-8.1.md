# Isquiotibiales · Recursos mínimos

OCÉANO 8.1 · LCM / UPC · 2026-12-17

## Problema

- Necesito desarrollar una tecnología económica para evaluar el riesgo de lesión de isquiotibiales en futbolistas juveniles, utilizando un teléfono móvil y un presupuesto inferior a 100 dólares.
- Hipótesis de diseño. Los antecedentes orientan la búsqueda. No prueban novedad, seguridad ni validez clínica.

## Hipótesis

- ¿Qué diferencia hay entre la estimación de ángulo de tronco en la pérdida de control (°) con esta propuesta y el resultado obtenido con captura óptica 3D con un evento definido a priori?
- La hipótesis es que el error absoluto se mantendrá dentro del margen acordado antes del estudio.

## Arquitectura

- secuencia lateral de hombro, cadera y rodilla → Cámara lenta en el celular + Kinovea: análisis de video libre → ángulo de tronco en la pérdida de control (°)
- Traza la línea hombro–cadera en vista lateral y mide su ángulo respecto de la vertical en un evento acordado por dos observadores. Registra por separado la flexión de cadera.
- Ejemplo de planificación. Suponemos que el móvil y el ordenador ya están disponibles. Falta cotizar el acceso a la referencia, soporte, personal y materiales. Definir el error máximo tolerable antes de iniciar el estudio.

## Tres alternativas

- ✓ Recursos mínimos · Cámara lenta en el celular + Kinovea: análisis de video libre. Traza la línea hombro–cadera en vista lateral y mide su ángulo respecto de la vertical en un evento acordado por dos observadores. Registra por separado la flexión de cadera.
- Captura asistida · Smartphone con acelerómetro + MediaPipe BlazePose. Obtén hombro y cadera del vídeo. Señala oclusiones y revisa la pérdida de control cuadro a cuadro sin mostrar al observador la salida automática.
- Doble registro · Traje inercial Moven / MVN (Xsens) + Primer sistema Vicon (Oxford). Compara la orientación inercial del tronco con marcadores ópticos al mismo instante. Registra la deriva respecto a la postura inicial.

## Presupuesto declarado

- Cámara lenta en el celular · USD 0.00
- Kinovea: análisis de video libre · USD 0.00
- Acceso al patrón de referencia · Por definir
- Personal, soporte y otros gastos · Por definir
- USD 0.00 / \< USD 100.00 · Faltan cotizaciones · 2

## Objeciones y respuestas

- Menores · Exige supervisión cualificada, revisión ética, autorización del representante y asentimiento. Evita registrar identificadores en el atlas. / Por definir
- Riesgo clínico · Una medición no predice lesiones individuales. Para estudiar riesgo necesitas seguimiento prospectivo, exposición, definición de lesión, calibración y validación externa. / Por definir
- Qué puedes medir · El ángulo del tronco no equivale a fuerza excéntrica. La técnica y el ángulo de cadera pueden cambiar el resultado. / Por definir
- Novedad · Contrasta la combinación con las reivindicaciones de las patentes. Revisa otras oficinas y literatura reciente. / Por definir
- Medición · Define el evento exacto, fija la unidad y cuantifica el error frente a captura óptica 3D con un evento definido a priori. / Por definir
- Factibilidad · Documenta disponibilidad, licencias, acceso al patrón y coste real por sesión. / Por definir
- Sesgo y privacidad · Comprueba fallos por subgrupo, separa datos de prueba y fija un plazo de borrado de imágenes y señales. / Por definir
- Antecedentes directos · Nordic Angle (PMID 37547835) y DrGoniometer (PMID 32371847) ya estimaron ángulos con teléfono. ¿Qué aporta tu método a la definición del evento, el cegamiento o la medición de error en juveniles? / Por definir
- Punto de fallo · Dos evaluadores pueden marcar fotogramas diferentes. Conserva sus lecturas independientes y recalcula el resultado desplazando un fotograma el evento. / Por definir
- Alcance del presupuesto · ¿Existe un convenio de préstamo para la captura óptica y el tiempo de laboratorio? Sin él, separa la prueba de banco de la validación. / Por definir
- Antecedente técnico candidato · Examina las reivindicaciones de Electrogoniómetro de potenciómetro (Karpovich) y compara sus elementos con la propuesta. Distingue coincidencia de componente, finalidad y método. Registra también las diferencias. / Por definir
- Criterio de abandono · Fija el error máximo aceptable para ángulo de tronco en la pérdida de control (°) antes de recoger datos. ¿Qué decisión tomarás si los límites de concordancia superan ese margen? / Por definir

## Protocolo propuesto

- Define población, tarea y criterios de exclusión. Obtén revisión ética, consentimiento y un plan de protección de datos antes de incluir personas.
- Ensaya primero con datos de prueba. Registra unidades, versión del software, frecuencia y condiciones de calibración.
- Registra por pares · secuencia lateral de hombro, cadera y rodilla / captura óptica 3D con un evento definido a priori. Traza la línea hombro–cadera en vista lateral y mide su ángulo respecto de la vertical en un evento acordado por dos observadores. Registra por separado la flexión de cadera.
- Predefine el margen útil y calcula el tamaño muestral según la precisión deseada. Separa a las personas entre desarrollo y prueba.
- Estima sesgo, error absoluto medio y límites de concordancia con incertidumbre. Modela las repeticiones por participante. Repite otra sesión para evaluar fiabilidad y pérdidas.
- Si el error o su incertidumbre superan el margen, rediseña. Contrasta luego en otro centro antes de plantear una aplicación.
- Antes de incluir deportistas, usa grabaciones autorizadas o una plantilla angular de referencia. Registra grados, orientación frontal del plano, vertical de calibración y tasa de cuadros efectiva. Comprueba ángulos conocidos en todo el rango.
- Predefine qué cambio observable marca la pérdida de control. Dos jueces cegados a la referencia elegirán de forma independiente el fotograma. Cuantifica discrepancias de tiempo y el efecto de inclinar la cadera. Identifica cada ensayo mediante un código.
- Para un estudio autorizado con menores se requieren consentimiento del representante, asentimiento, supervisión profesional y criterios de interrupción. Minimiza el vídeo identificable y fija su eliminación. No selecciones ni excluyas jugadores a partir del ángulo.
- Para investigar riesgo de lesión se necesitaría otra fase prospectiva, con horas de exposición, definición de lesión confirmada, seguimiento de pérdidas, suficientes eventos, calibración y validación externa.

## Hoja de ruta

- Concepto → prueba de banco → piloto aprobado → validación externa. Avanzar solo si se cumple el margen predefinido y se documentan riesgos y costes.

## Medición angular y riesgo · Lecturas seleccionadas

- Nordic Angle frente a análisis 2D. Diferencia media de 0,4 ± 2,1° y límites de acuerdo de −3,9 a 4,6°. La correlación de rangos fue 0,75 con p = 0,052. El estudio evaluó el ángulo en su propio protocolo. https://pubmed.ncbi.nlm.nih.gov/37547835/
- DrGoniometer en 50 grabaciones evaluadas por cuatro personas. ICC entre evaluadores de 0,82 (IC 95 % de 0,74 a 0,89), error estándar de 2° y cambio mínimo detectable de 5,5°. Hay que estimar esos parámetros de nuevo con jóvenes y con el software elegido. https://pubmed.ncbi.nlm.nih.gov/32371847/
- Opar y colaboradores midieron fuerza excéntrica con celdas de carga. Su error típico, de 21,7 a 27,5 N, se refiere a la fuerza. https://pubmed.ncbi.nlm.nih.gov/23886674/
- Bahr examina los límites de usar una prueba de cribado para anticipar lesiones individuales. Estudiar el acuerdo de una medida angular es una pregunta distinta. https://pubmed.ncbi.nlm.nih.gov/27095747/

## Plan de gastos para el banco · Supuestos

- Escenario condicional de banco, sin incluir todavía participantes. Si se dispone de móvil y ordenador, su coste incremental puede ser 0 USD. La licencia de Kinovea es gratuita. https://www.kinovea.org/
- Una posible asignación de topes, pendiente de cotizaciones, reserva 20 USD al soporte de cámara, 5 a la referencia vertical y 10 a materiales de calibración. Son 35 USD de planificación. Con un límite estricto de 100 USD quedan menos de 65 USD para otros gastos.
- Verifica aparte la disponibilidad de captura 3D, personal, instalación segura y revisión ética. Si no se pueden cubrir, limita el alcance a un banco angular o a grabaciones autorizadas. El coste del estudio completo está sin confirmar.

## Madurez y pruebas de avance

- TRL 2 de 9 propuesto · Concepto formulado. La combinación de Cámara lenta en el celular y Kinovea: análisis de video libre sigue siendo una hipótesis de diseño.
- Hacia TRL 3 · Demuestra en banco la cadena de medición de ángulo de tronco en la pérdida de control (°). Publica las pruebas fallidas y conserva un juego de señales de control con valor conocido.
- Hacia TRL 4 · Integra componentes y versiones, repite el ensayo en laboratorio contra captura óptica 3D con un evento definido a priori y comprueba el margen preespecificado. Si se rebasa, vuelve a calibrar y repite con datos nuevos.
- Hacia TRL 5 · Evalúa con equipos y personal independientes en el entorno previsto tras las aprobaciones pertinentes. Documenta repetibilidad, pérdidas, coste por medida y tiempo de montaje. Esta hoja de ruta no certifica madurez tecnológica.

## Componentes

- slowmophone · Cámara lenta en el celular · 2013 · B · Apple iPhone 5s, 2013
- kinovea · Kinovea: análisis de video libre · 2009 · C · Kinovea, software libre; fecha aproximada · https://www.kinovea.org

## Lecturas sobre el método

- bahr2016 · Por qué las pruebas de cribado no predicen lesiones · 2016 · B · Bahr R, Br J Sports Med 2016;50:776-780 · https://doi.org/10.1136/bjsports-2016-096256
- nordbord · Dispositivo nórdico de isquiotibiales · 2013 · A · Opar DA et al., J Orthop Sports Phys Ther 2013;43:636-640 · https://doi.org/10.2519/jospt.2013.4837
- pm34876406 · Patrones de lesión de isquiotibiales en fútbol masculino · 2022 · B · Gronwald, T., Klein, C., Hoenig, T., Pietzonka, M., Bloch, H., Edouard, P., & Hollander, K. (2022). Hamstring injury patterns in professional male football (soccer): a systematic video analysis of 52 cases. British Journal of Sports Medicine, 56(3), 165–171. https://doi.org/10.1136/bjsports-2021-104769 · https://doi.org/10.1136/bjsports-2021-104769

## Evidencia temática

- vandyk2019 · El ejercicio nórdico reduce las lesiones de isquiotibiales · 2019 · A · van Dyk N et al. Br J Sports Med 2019;53:1362-1370 · https://doi.org/10.1136/bjsports-2018-100045
- cholp2025 · Volumen del ejercicio nórdico y arquitectura de los isquiotibiales · 2025 · A · Cholp J, Zemková E. Effect of high vs. low volume of the nordic hamstring curl on hamstring muscle architecture and eccentric strength in soccer players: a systematic review and meta-analysis. Front Physiol 2025;16:1631205 · https://doi.org/10.3389/fphys.2025.1631205

## Artículos por coincidencia de texto

- pm37829713 · Incidencia de lesión en futbolistas varones juveniles · 2023 · B · Nilsson, T., Börjesson, M., Lundblad, M., Ivarsson, A., & Fransson, D. (2023). Injury incidence in male elite youth football players is associated with preceding levels and changes in training load. BMJ Open Sport &amp; Exercise Medicine, 9(4), e001638. https://doi.org/10.1136/bmjsem-2023-001638 · https://doi.org/10.1136/bmjsem-2023-001638
- pm40735069 · Predicción de lesiones deportivas de extremidad inferior · 2025 · B · Chellamuthu, G., Sahanand, S., Sundar, S., Bradley, S., Gudimetla, A., & Rajan, D. V. (2025). Injury prediction model for lower-limb sports injuries: A novel machine learning-based approach. Journal of Clinical Orthopaedics and Trauma, 69, 103114. https://doi.org/10.1016/j.jcot.2025.103114 · https://doi.org/10.1016/j.jcot.2025.103114
- pm40757598 · Fuerza de cadera y lesión inguinal en futbolistas · 2024 · B · Kekelekis, A., Musa, R. M., Nikolaidis, P. T., Clemente, F. M., & Kellis, E. (2024). Hip Muscle Strength Ratios Predicting Groin Injury in Male Soccer Players Using Machine Learning and Multivariate Analysis—A Prospective Cohort Study. Muscles, 3(3), 297–309. https://doi.org/10.3390/muscles3030026 · https://doi.org/10.3390/muscles3030026
- pm42884429 · Ángulos articulares de marcha en entornos no controlados · 2026 · B · Pérez-de la Cruz, S., Molina-Rueda, F., & Fernández-González, P. (2026). Reliability of Markerless 2D Video Analysis for Calculating Gait Joint Angles in Uncontrolled Environments. Sensors, 26(19), 6229. https://doi.org/10.3390/s26196229 · https://doi.org/10.3390/s26196229
- pm43048938 · Modelo en línea de riesgo de lesión con doce métodos · 2026 · B · Zhang, B., & Shen, T. (2026). Development and validation of an online predictive model for athlete sports injury risk using 12 machine learning algorithms. Technology and Health Care, 09287329261508373. https://doi.org/10.1177/09287329261508373 · https://doi.org/10.1177/09287329261508373
- leckey · Revisión: ML para riesgo de lesión (Leckey et al.) · 2025 · A · Leckey C et al., Br J Sports Med 2025;59:491-500 · https://doi.org/10.1136/bjsports-2024-108576

## Patentes relacionadas

- En los casos guiados se muestran antecedentes de componentes o del ámbito deportivo. En preguntas abiertas se buscan coincidencias de palabras. Revisa el alcance de las reivindicaciones. La novedad y la libertad de operación requieren otras búsquedas.
- elgon · Electrogoniómetro de potenciómetro (Karpovich) · 1962 · A · Karpovich PV et al., patente US 3,020,639 (1962) · https://patents.google.com/patent/US3020639A/en
- ep2785424 · Montaje para captura de movimiento · 2011 · A · Bentley, M., Kaps, R., & Bose, B. (2020). Enclosure and mount for motion capture element (Patente europea n.º EP2785424B1). Oficina Europea de Patentes. Titular en la concesión: Blast Motion Inc.. Prioridad: 2011-11-29. https://data.epo.org/publication-server/rest/v1.2/patents/EP2785424NWB1/document.xml · https://data.epo.org/publication-server/rest/v1.2/patents/EP2785424NWB1/document.xml