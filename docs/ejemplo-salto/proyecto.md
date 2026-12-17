# Salto vertical · Recursos mínimos

OCÉANO 8.0 · LCM / UPC · 2026-12-17

## Problema

- Tengo un teléfono y un tope de 100 USD. ¿Cómo puedo medir el salto vertical en deportistas adultos?
- Hipótesis de diseño. Los antecedentes orientan la búsqueda. No prueban novedad, seguridad ni validez clínica.

## Hipótesis

- ¿Qué diferencia hay entre la estimación de tiempo de vuelo (ms) con esta propuesta y el resultado obtenido con plataforma de fuerza sincronizada?
- La hipótesis es que el error absoluto se mantendrá dentro del margen acordado antes del estudio.

## Arquitectura

- fotogramas de despegue y aterrizaje → Cámara lenta en el celular + Kinovea: análisis de video libre → tiempo de vuelo (ms)
- Cuenta fotogramas entre despegue y contacto. Divide por la frecuencia real del vídeo y multiplica por 1 000. Revisa los casos dudosos a ciegas.
- Ejemplo didáctico. No hay datos reales ni cotizaciones. Antes de medir, acordar un margen útil en ms con el equipo técnico y registrar el criterio de despegue y aterrizaje. Si no hay plataforma disponible, limitar el piloto al acuerdo entre observadores.

## Tres alternativas

- ✓ Recursos mínimos · Cámara lenta en el celular + Kinovea: análisis de video libre. Cuenta fotogramas entre despegue y contacto. Divide por la frecuencia real del vídeo y multiplica por 1 000. Revisa los casos dudosos a ciegas.
- Captura asistida · Barras ópticas OptoJump + Python. Calcula el intervalo entre la última y la primera interrupción de la barrera óptica. Contrasta cada evento con el umbral de fuerza fijado antes de la prueba.
- Doble registro · Plataforma piezoeléctrica comercial (Kistler) + MediaPipe BlazePose. Detecta los dos eventos en los tobillos del vídeo y sincronízalos con la plataforma. Reserva la fuerza como referencia independiente. No la uses para corregir el vídeo de prueba.

## Presupuesto declarado

- Cámara lenta en el celular · USD 0.00
- Kinovea: análisis de video libre · USD 0.00
- Acceso al patrón de referencia · Por definir
- Personal, soporte y otros gastos · Por definir
- USD 0.00 / USD 100.00 · Faltan cotizaciones · 2

## Objeciones y respuestas

- Novedad · Contrasta la combinación con las reivindicaciones de las patentes. Revisa otras oficinas y literatura reciente. / Pendiente de revisión documental. Comparar la pregunta con el estudio de Pueo y colaboradores (2020) y registrar qué diferencia concreta se pretende estudiar.
- Medición · Define el evento exacto, fija la unidad y cuantifica el error frente a plataforma de fuerza sincronizada. / Conservar los números de fotograma y las marcas de tiempo. Comprobar la tasa real de grabación y anotar los fotogramas duplicados u omitidos.
- Factibilidad · Documenta disponibilidad, licencias, acceso al patrón y coste real por sesión. / Supuesto del ejemplo. El teléfono y Kinovea ya están disponibles sin gasto adicional. Faltan el coste del personal y el acceso a la plataforma. El tope de 100 USD no basta para confirmar viabilidad.
- Sesgo y privacidad · Comprueba fallos por subgrupo, separa datos de prueba y fija un plazo de borrado de imágenes y señales. / Diseño pendiente de revisión. Preparar un sistema de códigos de sesión, evitar rostros, restringir el acceso a los vídeos y fijar una fecha de borrado.
- Compatibilidad · Justifica la contribución de cada ficha añadida. Verifica que las salidas, las unidades y la sincronización sean compatibles. / Por definir

## Protocolo propuesto

- Define población, tarea y criterios de exclusión. Obtén revisión ética, consentimiento y un plan de protección de datos antes de incluir personas.
- Ensaya primero con datos de prueba. Registra unidades, versión del software, frecuencia y condiciones de calibración.
- Registra por pares · fotogramas de despegue y aterrizaje / plataforma de fuerza sincronizada. Cuenta fotogramas entre despegue y contacto. Divide por la frecuencia real del vídeo y multiplica por 1 000. Revisa los casos dudosos a ciegas.
- Predefine el margen útil y calcula el tamaño muestral según la precisión deseada. Separa a las personas entre desarrollo y prueba.
- Estima sesgo, error absoluto medio y límites de concordancia con incertidumbre. Modela las repeticiones por participante. Repite otra sesión para evaluar fiabilidad y pérdidas.
- Si el error o su incertidumbre superan el margen, rediseña. Contrasta luego en otro centro antes de plantear una aplicación.

## Hoja de ruta

- Concepto → prueba de banco → piloto aprobado → validación externa. Avanzar solo si se cumple el margen predefinido y se documentan riesgos y costes.

## Componentes

- slowmophone · Cámara lenta en el celular · 2013 · B · Apple iPhone 5s, 2013
- kinovea · Kinovea: análisis de video libre · 2009 · C · Kinovea, software libre; fecha aproximada · https://www.kinovea.org

## Lecturas sobre el método

- pm32822710 · Análisis del salto con celular y Kinovea · 2020 · B · Pueo, B., Penichet-Tomas, A., & Jimenez-Olmedo, J. M. (2020). Validity, reliability and usefulness of smartphone and kinovea motion analysis software for direct measurement of vertical jump height. Physiology &amp; Behavior, 227, 113144. https://doi.org/10.1016/j.physbeh.2020.113144 · https://doi.org/10.1016/j.physbeh.2020.113144
- pm28416900 · Errores al inferir altura de salto por tiempo de vuelo con fotocélulas · 2017 · B · Attia, A., Dhahbi, W., Chaouachi, A., Padulo, J., Wong, D., & Chamari, K. (2017). Measurement errors when estimating the vertical jump height with flight time using photocell devices: the example of Optojump. Biology of Sport, 1, 63–70. https://doi.org/10.5114/biolsport.2017.63735 · https://doi.org/10.5114/biolsport.2017.63735
- pm20647944 · Altura de salto con fotocélulas Optojump · 2011 · B · Glatthorn, J. F., Gouge, S., Nussbaumer, S., Stauffacher, S., Impellizzeri, F. M., & Maffiuletti, N. A. (2011). Validity and Reliability of Optojump Photoelectric Cells for Estimating Vertical Jump Height. Journal of Strength and Conditioning Research, 25(2), 556–560. https://doi.org/10.1519/jsc.0b013e3181ccb18d · https://doi.org/10.1519/jsc.0b013e3181ccb18d
- pm32466091 · Salto vertical con My Jump 2 · 2020 · B · Bogataj, Š., Pajek, M., Hadžić, V., Andrašić, S., Padulo, J., & Trajković, N. (2020). Validity, Reliability, and Usefulness of My Jump 2 App for Measuring Vertical Jump in Primary School Children. International Journal of Environmental Research and Public Health, 17(10), 3708. https://doi.org/10.3390/ijerph17103708 · https://doi.org/10.3390/ijerph17103708

## Evidencia temática

- markovic2007 · La pliometría mejora el salto vertical · 2007 · B · Markovic G. Br J Sports Med 2007;41:349-355 · https://doi.org/10.1136/bjsm.2007.035113
- suchomel2016 · La importancia de la fuerza muscular en el rendimiento deportivo · 2016 · B · Suchomel TJ et al. Sports Med 2016;46:1419-1449 · https://doi.org/10.1007/s40279-016-0486-0
- sanchezmedina2011 · La pérdida de velocidad indica la fatiga neuromuscular · 2011 · A · Sánchez-Medina L, González-Badillo JJ. Med Sci Sports Exerc 2011;43:1725-1734 · https://doi.org/10.1249/MSS.0b013e318213f880
- seitz2014 · La mejora de la fuerza se transfiere al sprint · 2014 · B · Seitz LB et al. Sports Med 2014;44:1693-1702 · https://doi.org/10.1007/s40279-014-0227-1
- morin2016 · Interpretar perfiles fuerza-velocidad-potencia · 2016 · A · Morin JB, Samozino P. Int J Sports Physiol Perform 2016;11:267-272 · https://doi.org/10.1123/ijspp.2015-0638

## Artículos por coincidencia de texto

- pm27428530 · Saltos unilaterales y tiempo en veinte metros · 2016 · B · Schuster, D., & Jones, P. A. (2016). Relationships between unilateral horizontal and vertical drop jumps and 20 m sprint performance. Physical Therapy in Sport, 21, 20–25. https://doi.org/10.1016/j.ptsp.2016.02.007 · https://doi.org/10.1016/j.ptsp.2016.02.007
- pm38088887 · Evaluación del salto vertical fuera del laboratorio · 2024 · B · Wirtz, S., Julian, R., Schmale, R., & Eils, E. (2024). Concurrent Validity and Reliability of In-Field Vertical Jump Performance Measures on Sand Surfaces. Journal of Strength &amp; Conditioning Research, 38(4), 687–693. https://doi.org/10.1519/jsc.0000000000004681 · https://doi.org/10.1519/jsc.0000000000004681
- pm39651113 · Salto vertical de jugadores de fútbol americano de élite · 2024 · B · Grace, J., Hancock, M., Malone, M., Adlou, B., Kosek, J., Houde, H., Wilburn, C., & Weimar, W. (2024). Video Analysis of Elite American Football Athletes During Vertical Jump. Open Access Journal of Sports Medicine, Volume 15, 197–208. https://doi.org/10.2147/oajsm.s481805 · https://doi.org/10.2147/oajsm.s481805
- pm36662168 · Medición de salto vertical en campo · 2023 · B · Comyns, T. M., Murphy, J., & O'Leary, D. (2023). Reliability, Usefulness, and Validity of Field-Based Vertical Jump Measuring Devices. Journal of Strength &amp; Conditioning Research, 37(8), 1594–1599. https://doi.org/10.1519/jsc.0000000000004436 · https://doi.org/10.1519/jsc.0000000000004436
- pm26256752 · Biomecánica del salto vertical mediante sensor inercial · 2016 · B · Setuain, I., Martinikorena, J., Gonzalez-Izal, M., Martinez-Ramirez, A., Gómez, M., Alfaro-Adrián, J., & Izquierdo, M. (2016). Vertical jumping biomechanical evaluation through the use of an inertial sensor-based technology. Journal of Sports Sciences, 34(9), 843–851. https://doi.org/10.1080/02640414.2015.1075057 · https://doi.org/10.1080/02640414.2015.1075057
- linthorne · Salto vertical con plataforma de fuerza (Linthorne) · 2001 · B · Linthorne NP, Am J Phys 2001;69:1198-1204 · https://doi.org/10.1119/1.1397460

## Patentes relacionadas

- En los casos guiados se muestran antecedentes de componentes o del ámbito deportivo. En preguntas abiertas se buscan coincidencias de palabras. Revisa el alcance de las reivindicaciones. La novedad y la libertad de operación requieren otras búsquedas.
- edgerton · Estroboscopio electrónico (Edgerton) · 1931 · B · Edgerton HE, MIT, 1931
- galga · Galga extensométrica · 1938 · B · Simmons EE; Ruge AC, 1938
- ep2785424 · Montaje para captura de movimiento · 2011 · A · Bentley, M., Kaps, R., & Bose, B. (2020). Enclosure and mount for motion capture element (Patente europea n.º EP2785424B1). Oficina Europea de Patentes. Titular en la concesión: Blast Motion Inc.. Prioridad: 2011-11-29. https://data.epo.org/publication-server/rest/v1.2/patents/EP2785424NWB1/document.xml · https://data.epo.org/publication-server/rest/v1.2/patents/EP2785424NWB1/document.xml