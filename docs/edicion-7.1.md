# Océano de tecnologías del deporte · 7.1

Sergio David Bravo Cucci · Laboratorio de Ciencias del Movimiento, UPC · Lima, diciembre de 2026

## Una brazada como punto de partida

La portada parte de una pregunta concreta para el auditorio. ¿Cómo medirías una brazada? Los números del grabado permiten pasar de un gesto conocido a tres registros reales de la base.

| Punto | Medición o dispositivo | Registro |
|---|---|---|
| 1 · Gorro | Sensor en la cabeza | `#nodo=pm34021091` |
| 2 · Brazo | Ángulos de la brazada | `#nodo=pm34320904` |
| 3 · Muñeca | Reloj de natación | `#nodo=doc7_1` |

El cartel combina azul ultramar, tinta oscura, papel marfil y bermellón. Anton compone el título. Sora, IBM Plex Sans e IBM Plex Mono distinguen los controles, la lectura y las referencias. Las cinco vistas se representan con dibujos de línea. Las cifras cuentan al entrar y respetan la preferencia de movimiento reducido.

![Cartel interactivo](../capturas/portada.png)

## Fauna 3D

Añade el fragmento al nombre del archivo HTML para abrir un primer plano. También se puede entrar desde la portada, las fichas o el menú Aprender. Cada fila enlaza a una captura del modelo.

| Animal | Enlace | Actividad |
|---|---|---|
| [Delfín guía](../capturas/fauna-delfin.png) | `#fauna=delfin` | Iniciar el tour de 9 o 20 paradas |
| [Calamar](../capturas/fauna-calamar.png) | `#fauna=calamar` | Seguir la historia de la captura de movimiento |
| [Pulpo de la frontera](../capturas/fauna-frontera.png) | `#fauna=frontera` | Examinar las novedades de 2024 a 2026 |
| [Pulpo con consigna](../capturas/fauna-consigna.png) | `#fauna=consigna` | Plantear una misión de diseño |
| [Pulpo autómata](../capturas/fauna-automata.png) | `#fauna=automata` | Revisar los controles de generación automática |
| [Pulpo recolector](../capturas/fauna-recolector.png) | `#fauna=recolector` | Revisar y priorizar la cartera |
| [Pulpo dorado](../capturas/fauna-dorado.png) | `#fauna=dorado` | Abrir una de las 22 convergencias |

Las fichas de invención siguen siendo hipótesis de diseño. Abrir el primer plano del autómata no lo activa. Pulsar el botón principal lleva a sus controles.

### Construcción y movimiento

Los animales del mapa y los del primer plano comparten perfiles. El mapa usa mallas ligeras. Al abrir la galería se genera el modelo detallado de cada animal bajo demanda y se detiene el dibujo del mapa. El motor conserva el modelo para la siguiente visita.

- El delfín tiene un rostro alargado, un melón curvo, un vientre claro y dos lóbulos en la aleta caudal. La flexión vertical aumenta hacia la cola.
- El calamar tiene collar, manto, aletas laterales, ocho brazos y dos tentáculos más largos. Una onda recorre las extremidades y las aletas mientras el manto se contrae.
- Los pulpos comparten ocho brazos con curvas independientes, ventosas, papilas, sifón y pupilas horizontales. Los colores mantienen las funciones que tienen en el atlas. Los hilos de datos conectan cada pulpo con sus fuentes.
- La textura de la piel, las variaciones de pigmentación y los reflejos del agua se calculan por código. Los ojos y las ventosas tienen volumen. El número de triángulos del primer plano es de 33 904 para el delfín, 102 552 para el calamar y 157 408 para cada pulpo.

Son interpretaciones digitales con movimiento procedural. Su función es facilitar la navegación y la explicación del atlas. La forma y el nado no han sido validados como modelos biológicos o biomecánicos.

### Recursos para presentar

La [lámina panorámica](fauna-panoramica.png) muestra juntos al delfín, al calamar y al pulpo. Es una ilustración de apariencia fotográfica generada con IA para proyección. El grabado de la portada también se creó con generación de imágenes. La lámina también se muestra en el laboratorio de invenciones (desde 8.1.1, como copia WebP integrada en el HTML). Las capturas de la galería muestran la geometría que se dibuja en el navegador.

El fondo marino se calculó con la función `luzMarina()` de `src/arte/agua.js` y se guardó en `src/arte/agua.jpg` para evitar repetir ese proceso en cada apertura. El grabado, el fondo y las tipografías quedan integrados en el HTML mediante `build.py`.

## Verificación

La huella SHA-256 del JSON se mantiene en `012b306ec5a2a348d65b41ee128a818c073c45ca0f97b17dee568fec5652355c`. La base conserva 1 570 tecnologías, 22 convergencias, 2 069 relaciones y 150 documentos. Esta edición visual reutiliza la verificación de fuentes de la [versión 7.0](informe-astra-v7.md).

- `python3 tests/validar_datos.py` comprueba la integridad y compara los registros heredados.
- `python3 tests/fauna.py --capturas` comprueba los siete primeros planos, las tres fichas de la brazada, los controles, la navegación táctil y el retorno entre modelo y función. El navegador intercepta cualquier petición externa como error.
- `python3 tests/movimiento.py` comprueba el avance de la animación y la pausa durante el cambio de escala para el delfín, el calamar y el pulpo de la frontera.
- `python3 tests/humo.py` prueba la portada, las cinco máscaras, la búsqueda, los recorridos, la selección en el mapa, el registro y el catálogo de reserva sin WebGL.
- Para reproducir las capturas generales se usa `python3 tests/capturas.py`. Para las ventanas de prueba se utilizó el HTML servido desde memoria. El navegador de prueba restringe la navegación automatizada con `file://`.

Consulta el [registro de las pruebas de esta edición](pruebas-7.1.txt).

### Fluidez en la máquina virtual

Chromium 156.0.8078.79, SwiftShader, una muestra de 6,5 segundos por ventana. Cada fila corresponde al mapa en `?fps&debug#explorar`. El indicador activó la calidad baja en los cuatro casos. La columna de inicio mide el tiempo hasta `DOMContentLoaded` al abrir directamente el mapa.

| Ventana | Capa | Inicio 7.1 | Cuadros/s en 7.0 | Cuadros/s en 7.1 |
|---|---:|---:|---:|---:|
| 1366 × 768 | 1 | 3 215 ms | 11,5 | 10,1 |
| 390 × 800 | 1 | 1 605 ms | 16,9 | 16,6 |
| 1366 × 768 | 4 | 3 225 ms | 3,7 | 3,3 |
| 390 × 800 | 4 | 1 878 ms | 4,9 | 3,9 |

El nuevo HTML pesa 6 488 082 bytes frente a 2 413 909 en la versión 7.0. Las mediciones se realizaron en momentos distintos y varían con la carga de la máquina. En la prueba por software, el mapa queda por debajo de la meta de 50 cuadros/s en escritorio y 30 en móvil. Se desconoce el rendimiento con GPU física. Para una ponencia en un equipo lento se recomienda comenzar en la capa 1, abrir los animales de uno en uno o usar las vistas 2D.

Repite la medición con `python3 tests/rendimiento.py` y `python3 tests/rendimiento.py --capa 4`.

