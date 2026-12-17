"""Versión 8.1.2. Equilibrio de marcas y refuerzo del periodo 1850-1990.

Cada registro tiene una fila en VERIFICACION8 con la fuente consultada.
Los artículos se enlazan por DOI (ev. B). Los productos se enlazan al comunicado
o a la página de historia del propio fabricante (ev. A), salvo que se indique otra fuente.
"""

V = '2026-12-17'

# (id, año, aprox, área, hebra, tipo, peso, ev, ia, nombre, descripción, referencia, enlace)
N11 = [
    # ---------- Periodo 1850-1990: fisiología y mecánica del movimiento
    ('ryhming1953', 1953, 0, 'fi', 0, 'p', 2, 'B', 0, 'Test de escalón de Harvard modificado (Ryhming)',
     'Adapta la prueba de escalón nacida en el Harvard Fatigue Laboratory para estimar la condición física a partir del pulso. Título original: «A modified Harvard step test for the evaluation of physical fitness» (Ryhming, 1953).',
     'Ryhming, I. (1953). A modified Harvard step test for the evaluation of physical fitness. Arbeitsphysiologie, 15(3), 235-250. https://doi.org/10.1007/BF00933320',
     'https://doi.org/10.1007/BF00933320'),
    ('margaria1963', 1963, 0, 'fi', 1, 'p', 3, 'B', 0, 'Costo energético de la carrera (Margaria)',
     'Mide cuánta energía cuesta correr una distancia y muestra que, por kilómetro, casi no depende de la velocidad. Título original: «Energy cost of running» (Margaria y colaboradores, 1963).',
     'Margaria, R., Cerretelli, P., Aghemo, P., & Sassi, G. (1963). Energy cost of running. Journal of Applied Physiology, 18(2), 367-370. https://doi.org/10.1152/jappl.1963.18.2.367',
     'https://doi.org/10.1152/jappl.1963.18.2.367'),
    ('cavagna1964', 1964, 0, 'ci', 1, 'p', 3, 'B', 0, 'Trabajo mecánico en la carrera (Cavagna)',
     'Calcula el trabajo mecánico que hacen los músculos al correr a partir de los cambios de energía del centro de masa. Título original: «Mechanical work in running» (Cavagna y colaboradores, 1964).',
     'Cavagna, G. A., Saibene, F. P., & Margaria, R. (1964). Mechanical work in running. Journal of Applied Physiology, 19(2), 249-256. https://doi.org/10.1152/jappl.1964.19.2.249',
     'https://doi.org/10.1152/jappl.1964.19.2.249'),
    ('margaria1966', 1966, 0, 'ci', 1, 'p', 3, 'B', 0, 'Prueba de potencia en escalera (Margaria)',
     'Estima la potencia anaeróbica con el tiempo que tarda una persona en subir corriendo unos escalones. Título original: «Measurement of muscular power (anaerobic) in man» (Margaria y colaboradores, 1966).',
     'Margaria, R., Aghemo, P., & Rovelli, E. (1966). Measurement of muscular power (anaerobic) in man. Journal of Applied Physiology, 21(5), 1662-1664. https://doi.org/10.1152/jappl.1966.21.5.1662',
     'https://doi.org/10.1152/jappl.1966.21.5.1662'),
    ('bergstrom1966', 1966, 0, 'fi', 3, 'p', 3, 'B', 0, 'Biopsia y glucógeno muscular (Bergström y Hultman)',
     'Con biopsias del músculo muestra que el glucógeno se recarga más en la pierna que hizo ejercicio. Base de la carga de carbohidratos. Título original: «Muscle glycogen synthesis after exercise» (Bergström y Hultman, 1966).',
     'Bergström, J., & Hultman, E. (1966). Muscle glycogen synthesis after exercise: An enhancing factor localized to the muscle cells in man. Nature, 210, 309-310. https://doi.org/10.1038/210309a0',
     'https://doi.org/10.1038/210309a0'),
    ('cavagna1968', 1968, 0, 'ci', 2, 'p', 3, 'B', 0, 'Trabajo positivo tras el estiramiento (Cavagna)',
     'Un músculo que se acorta justo después de ser estirado hace más trabajo que uno que parte de la contracción isométrica. Es el ciclo de estiramiento y acortamiento. Título original: «Positive work done by a previously stretched muscle» (Cavagna y colaboradores, 1968).',
     'Cavagna, G. A., Dusman, B., & Margaria, R. (1968). Positive work done by a previously stretched muscle. Journal of Applied Physiology, 24(1), 21-32. https://doi.org/10.1152/jappl.1968.24.1.21',
     'https://doi.org/10.1152/jappl.1968.24.1.21'),
    ('cooper1968', 1968, 0, 'fi', 1, 'p', 3, 'B', 0, 'Test de 12 minutos (Cooper)',
     'Estima el consumo máximo de oxígeno con la distancia recorrida en 12 minutos. En 115 hombres de la Fuerza Aérea, la correlación con la prueba en cinta fue de 0,90. Título original: «A means of assessing maximal oxygen intake» (Cooper, 1968).',
     'Cooper, K. H. (1968). A means of assessing maximal oxygen intake: Correlation between field and treadmill testing. JAMA, 203(3), 201-204. https://doi.org/10.1001/jama.1968.03140030033008',
     'https://doi.org/10.1001/jama.1968.03140030033008'),
    ('cavagna1971', 1971, 0, 'ci', 1, 'p', 2, 'B', 0, 'Mecánica de la salida en el esprint (Cavagna)',
     'Mide el trabajo para acelerar el cuerpo desde la salida hasta unos 34 km/h. En el primer segundo, casi todo el trabajo se convierte en energía cinética. Título original: «The mechanics of sprint running» (Cavagna y colaboradores, 1971).',
     'Cavagna, G. A., Komarek, L., & Mazzoleni, S. (1971). The mechanics of sprint running. The Journal of Physiology, 217(3), 709-721. https://doi.org/10.1113/jphysiol.1971.sp009595',
     'https://doi.org/10.1113/jphysiol.1971.sp009595'),
    ('cavagna1977', 1977, 0, 'ci', 1, 'p', 2, 'B', 0, 'Eficiencia al caminar y correr (Cavagna y Kaneko)',
     'Al correr, la eficiencia aparente sube con la velocidad porque los tendones devuelven energía elástica. Título original: «Mechanical work and efficiency in level walking and running» (Cavagna y Kaneko, 1977).',
     'Cavagna, G. A., & Kaneko, M. (1977). Mechanical work and efficiency in level walking and running. The Journal of Physiology, 268(2), 467-481. https://doi.org/10.1113/jphysiol.1977.sp011866',
     'https://doi.org/10.1113/jphysiol.1977.sp011866'),
    ('leger1982', 1982, 0, 'fi', 1, 'p', 3, 'B', 0, 'Test de ida y vuelta de 20 m (Léger y Lambert)',
     'Prueba de campo con señales sonoras que aumentan la velocidad cada etapa para estimar el VO2máx. Hoy se usa en escuelas y clubes. Título original: «A maximal multistage 20-m shuttle run test to predict VO2 max» (Léger y Lambert, 1982).',
     'Léger, L. A., & Lambert, J. (1982). A maximal multistage 20-m shuttle run test to predict VO2 max. European Journal of Applied Physiology and Occupational Physiology, 49(1), 1-12. https://doi.org/10.1007/BF00428958',
     'https://doi.org/10.1007/BF00428958'),
    # ---------- Validación de un analizador portátil de otra marca
    ('perezsuarez2018', 2018, 0, 'fi', 1, 'p', 2, 'B', 0, 'Exactitud del analizador portátil COSMED K5',
     'Compara el K5 con un analizador de laboratorio en reposo y en bicicleta y mide su repetibilidad en caminatas de 13 km. Título original: «Accuracy and precision of the COSMED K5 portable analyser» (Perez-Suarez y colaboradores, 2018).',
     'Perez-Suarez, I., Martin-Rincon, M., Gonzalez-Henriquez, J. J., Fezzardi, C., Perez-Regalado, S., Galvan-Alvarez, V., Juan-Habib, J. W., Morales-Alamo, D., & Calbet, J. A. L. (2018). Accuracy and precision of the COSMED K5 portable analyser. Frontiers in Physiology, 9, 1764. https://doi.org/10.3389/fphys.2018.01764',
     'https://doi.org/10.3389/fphys.2018.01764'),
    # ---------- Productos de otras marcas (no Apple ni Google)
    ('catapult2006', 2006, 0, 'tr', 1, 'pr', 3, 'A', 0, 'Wearable GPS para deportes de equipo (Catapult minimaxX)',
     'Nace de un proyecto del Australian Institute of Sport con los Cooperative Research Centres. Catapult lo comercializa en 2006 y lo adoptan clubes de fútbol australiano.',
     'Catapult. (s. f.). A history of elite wearable technology in team sport. https://www.catapult.com/blog/history-elite-wearable-technology',
     'https://www.catapult.com/blog/history-elite-wearable-technology'),
    ('kickr2012', 2012, 0, 'ci', 1, 'pr', 2, 'A', 0, 'Rodillo inteligente con potencia (Wahoo KICKR)',
     'Rodillo de ciclismo que mide potencia y deja que una app controle la resistencia por Bluetooth o ANT+. Presentado en Eurobike 2012.',
     'Wahoo Fitness. (2012, 31 de agosto). World\'s first iPhone powered bike trainer, the Wahoo Fitness KICKR Power Trainer uncovered at EUROBIKE 2012 [Comunicado de prensa, reproducido por Engadget].',
     'https://www.engadget.com/2012-08-31-wahoo-kickr-power-trainer-lets-iphone-cyclists-feel-the-burn.html'),
    ('fr620', 2013, 0, 'wb', 2, 'pr', 2, 'A', 0, 'Dinámica de carrera en el reloj (Garmin Forerunner 620)',
     'Con la banda HRM-Run da cadencia, oscilación vertical y tiempo de contacto con el suelo, además de una estimación del VO2máx y del tiempo de recuperación.',
     'Garmin. (2013, 16 de septiembre). There\'s a coach in every watch: Garmin Forerunner 620 and 220 with color display [Comunicado de prensa].',
     'https://www.garmin.com/en-US/newsroom/press-release/outdoor/2013-theres-a-coach-in-every-watch-garmin-forerunner-620-and-220-with-color-display/'),
    ('stryd2015', 2015, 0, 'wb', 1, 'pr', 2, 'A', 0, 'Potenciómetro para correr (Stryd)',
     'Primer wearable que estima la potencia de carrera en vatios a partir del movimiento. Se financió en Kickstarter en 2015.',
     'Stryd. (2015, 3 de marzo). Announcing the world\'s first wearable power meter for runners [Blog].',
     'https://blog.stryd.com/2015/03/03/announcing-the-worlds-first-wearable-power-meter-for-runners-get-yours-on-kickstarter-today/'),
    ('libresense2020', 2020, 0, 'fi', 1, 'pr', 2, 'A', 0, 'Biosensor de glucosa para deportistas (Abbott Libre Sense)',
     'Sensor de glucosa continuo con marca CE para deportistas de 16 años o más, sin diabetes. Se lleva en el brazo hasta 14 días y se lee en una app.',
     'Abbott. (2020, 17 de septiembre). Abbott introduces Libre Sense Glucose Sport Biosensor in Europe [Comunicado de prensa].',
     'https://abbott.mediaroom.com/2020-09-17-Abbott-Introduces-Libre-Sense-Glucose-Sport-Biosensor-in-Europe-Worlds-First-Glucose-Biosensor-Designed-for-Athletes'),
    ('kinexon2020', 2020, 1, 'tr', 1, 'pr', 2, 'A', 0, 'Seguimiento por radio de banda ultraancha (KINEXON)',
     'Sensores de radio UWB que registran posición y carga en pista cubierta. En 2020 la empresa informaba que más del 70 % de los equipos de la NBA lo usaban.',
     'KINEXON. (2020). KINEXON partners with SPORTA to implement next level sports technology in Japan [Comunicado de prensa].',
     'https://kinexon.com/pr/kinexon-partners-with-sporta-to-implement-next-level-sports-technology-in-japan'),
]

# (origen, destino, tipo, nota)
E11 = [
    ('harvardfatigue', 'ryhming1953', 'Transferencia', 'La prueba de escalón nace en el Harvard Fatigue Laboratory y Ryhming la modifica'),
    ('hill', 'margaria1963', 'Evolución', 'Gases y metabolismo · del VO2máx (1923) al costo energético de la carrera (1963)'),
    ('margaria1963', 'cavagna1964', 'Transferencia', 'Escuela de Margaria en Milán: del costo energético al trabajo mecánico de la carrera'),
    ('cavagna1964', 'cavagna1971', 'Evolución', 'Mecánica de la carrera aplicada a la aceleración del esprint'),
    ('cavagna1964', 'cavagna1977', 'Evolución', 'Trabajo mecánico de la carrera, extendido a la marcha y a la eficiencia'),
    ('cavagna1968', 'cavagna1977', 'Transferencia', 'La energía elástica explica la alta eficiencia aparente al correr'),
    ('cavagna1968', 'komibosco', 'Evolución', 'Salto · el trabajo tras el estiramiento antecede a la energía elástica en el salto'),
    ('margaria1966', 'wingate', 'Evolución', 'Mecánica y potencia · de la escalera de Margaria (1966) a la prueba de Wingate (1974)'),
    ('hill', 'cooper1968', 'Transferencia', 'El VO2máx medido en laboratorio se estima en el campo'),
    ('cooper1968', 'leger1982', 'Evolución', 'Pruebas de campo del VO2máx: de 12 minutos de carrera al test de ida y vuelta'),
    ('ryhming1953', 'cooper1968', 'Evolución', 'Estimar la condición aeróbica sin laboratorio: del escalón a la carrera'),
    ('basmajian', 'bergstrom1966', 'Evolución', 'Músculo · del registro eléctrico a la bioquímica del músculo por biopsia'),
    ('douglas', 'perezsuarez2018', 'Transferencia', 'La medición de gases espirados sale del laboratorio con analizadores portátiles'),
    ('navstar', 'catapult2006', 'Habilita', 'El GPS permite medir distancia y velocidad de los jugadores en el campo'),
    ('catapult2006', 'kinexon2020', 'Evolución', 'Seguimiento de jugadores con wearables: del GPS al aire libre a la radio en pista cubierta'),
    ('lps', 'kinexon2020', 'Evolución', 'Posicionamiento local por radio UWB llevado a ligas profesionales'),
    ('srm', 'kickr2012', 'Evolución', 'La medición de potencia en ciclismo pasa al rodillo de casa'),
    ('kickr2012', 'zwift', 'Habilita', 'Un rodillo con resistencia controlada por app hace posible el ciclismo virtual'),
    ('fr620', 'stryd2015', 'Evolución', 'Métricas de técnica y potencia de carrera en wearables de consumo'),
    ('stryd2015', 'pm32698464', 'Transferencia', 'Validación del dispositivo en carrera submáxima'),
    ('stryd2015', 'pm31288288', 'Transferencia', 'Validación del dispositivo en senderos'),
    ('stryd2015', 'pm34896839', 'Transferencia', 'Validación del dispositivo al caminar'),
    ('libresense2020', 'stelo', 'Evolución', 'Glucosa continua fuera de la diabetes: de Libre Sense (2020) a Stelo (2024)'),
    ('bergstrom1966', 'libresense2020', 'Transferencia', 'El combustible del músculo, de la biopsia a la glucosa continua'),
]

_DOI = 'DOI consultado en doi.org y en el registro de la revista o en listas de referencias de PMC: autores, título, año, volumen y páginas.'
_PR = 'Página oficial del fabricante: fecha, nombre del producto y funciones descritas.'
VERIFICACION8 = [
    (n[0], n[5], n[9], n[1], n[12],
     n[12].split('doi.org/')[1] if n[5] == 'p' else '',
     V,
     _DOI if n[5] == 'p' else (
         'Comunicado de Wahoo Fitness (31 de agosto de 2012) reproducido íntegro por Engadget.' if n[0] == 'kickr2012' else
         'Comunicado del fabricante; el año del dato de uso en la NBA es aproximado (2020).' if n[0] == 'kinexon2020' else _PR))
    for n in N11
]
