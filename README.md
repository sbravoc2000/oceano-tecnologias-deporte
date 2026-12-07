# Océano de tecnologías del deporte

Mapa 3D interactivo de la evolución de las tecnologías del deporte, desde el arco y la sandalia griega hasta 2026. Cada área es una medusa cuyos tentáculos bajan hasta sus orígenes; la inteligencia artificial es una medusa central que muestra hacia dónde se extiende; los pulpos dorados representan tecnologías que combinan varias áreas. Un **pulpo autómata** recibe una consigna, explora el océano, ata 8 tecnologías y propone una invención que queda registrada con un código y una ficha.

**Ver el océano:** https://sbravoc2000.github.io/oceano-tecnologias-deporte/

![Vista general del océano](capturas/vista-general.png)

## Cómo se lee

| Elemento | Significado |
|---|---|
| Profundidad | Tiempo en escala logarítmica: la superficie (la cima) es hoy; el fondo, 10 000 a. C. |
| Medusa | Un área tecnológica; cada tentáculo es un linaje |
| Medusa central | Inteligencia artificial; sus brazos violetas llegan a las tecnologías que la usan y sus anillos marcan primaveras (✿) e inviernos (❄) |
| Pulpo dorado | Tecnología de convergencia que integra varias áreas |
| Pulpo de la frontera | Camina por la cima y siembra las tecnologías de 2024-2026 |
| Pulpo autómata | Agente que, con una consigna, ata 8 nodos e inventa una aplicación |
| Perla | Invención registrada, atada a sus 8 nodos |
| Forma del nodo | ● paper · ◆ patente · ■ producto · ▲ hito histórico · ⬢ norma o política |
| Aspecto del nodo | Sólido = evidencia A · translúcido = evidencia B · alambre = evidencia C |

Controles: arrastrar para girar; ▲ ▼ o las flechas del teclado para subir y bajar; rueda o pellizco para acercar; ▶ para recorrer la historia; **Lo más nuevo** para ir a la cima; **Impacto IA** para ver la penetración de la IA por área.

## Base de datos

Versión 5: **163 tecnologías, 13 pulpos de convergencia y 235 conexiones** en 10 áreas (equipamiento y calzado; imagen y cinemática; cinética y fuerza, incluida presión plantar y baropodometría; fisiología; wearables e inerciales; tracking, tiempo y arbitraje; datos y analítica; señales y matemática; electrónica y cómputo; inteligencia artificial).

Las medusas de **señales y matemática** (del cálculo y Fourier a la FFT, el filtro de Kalman, el filtrado de Winter y el filtro de Madgwick) y de **electrónica y cómputo** (del piezoeléctrico y el transistor al microprocesador, Python, la GPU y el Bluetooth de bajo consumo) muestran la base técnica sobre la que se construyeron las tecnologías del deporte. Los anillos alrededor de la medusa de IA marcan sus **primaveras e inviernos** (1956-1973, 1974-1980, 1980-1987, 1987-1993, 1993-2011 y 2012-hoy; fechas aproximadas). Los pulpos dorados ahora también aparecen en la profundidad: la estación fisiológica de Marey (1882), la ergoespirometría respiración a respiración (1973), el laboratorio de movimiento 3D (1990), la variabilidad de la frecuencia cardíaca (1996) y Kinovea (2009).

| Nivel de evidencia | Criterio | Nodos |
|---|---|---|
| A · verificada | Fuente primaria o institucional consultada (DOI, nota oficial de empresa, federación u organismo) | 60 |
| B · referenciable | Hito establecido con referencia citada, no re-verificado en línea | 56 |
| C · aproximada | Fecha o atribución estimada; requiere verificación | 12 |

Tipos de conexión: evolución (mismo linaje), convergencia (pulpo), impulso de la IA, transferencia entre áreas y regulación.

Archivos:

- `datos/oceano_datos.json`: nodos, pulpos y conexiones (lo que lee la página).
- `datos/Oceano_tecnologias_deporte_base.xlsx`: la misma base en Excel, con hojas Nodos, Conexiones e IA por área.
- `src/data.py`: **fuente única** de la base; cada nodo lleva año, área, linaje, tipo, evidencia, uso de IA, descripción, referencia y enlace.

## Pulpo autómata e invenciones

En la versión publicada como artefacto de Claude, el pulpo usa a Claude (con permiso del usuario) para explorar el océano con tres herramientas (`buscar_nodos`, `ver_nodo`, `atar_nodo`), atar 8 nodos de al menos 4 áreas y redactar una ficha de invención que se guarda en una base de datos. En GitHub Pages funciona en **modo local**: elige los nodos por conceptos de la consigna y genera una ficha preliminar, y muestra en solo lectura las invenciones registradas en este repositorio.

| Código | Invención | TRL | Archivos |
|---|---|---|---|
| PUL-2026-001 | BaroForce LCM: alfombra baropodométrica de Velostat sobre plataforma de fuerza, con IMU e IA | 2 | [ficha](inventos/PUL-2026-001.json) · [profundización](inventos/PUL-2026-001/profundizacion-1.md) · [firmware](inventos/PUL-2026-001/firmware/baroforce_v01.ino) · [calibración](inventos/PUL-2026-001/analisis/calibracion.py) |

Cada invención nueva se registra como `inventos/PUL-AAAA-NNN.json`, con su carpeta de desarrollo (`inventos/PUL-AAAA-NNN/`). El código de PUL-2026-001 es un punto de partida: no se ha compilado ni probado en hardware.

![Pulpo autómata explorando](capturas/pulpo-automata.png)

## Cómo actualizar

1. Edita `src/data.py` (agrega nodos o conexiones; asigna el nivel de evidencia con su referencia).
2. Ejecuta `python build.py` (o `python build.py --xlsx` para regenerar también el Excel; requiere `openpyxl`).
3. Haz commit: el historial de Git deja trazable cada cambio de la base.

## Estructura del repositorio

```
index.html            página del océano (generada por build.py)
build.py              genera index.html, datos/ e inventos/index.json
src/                  plantilla de la página, base de datos (data.py) y generador del Excel
datos/                base en JSON y Excel
inventos/             fichas de invención y su desarrollo (firmware, análisis, profundizaciones)
capturas/             imágenes de referencia
```

## Marco conceptual

El modelo sigue dos ideas:

- **Evolución combinatoria de la tecnología.** Las tecnologías nuevas surgen de combinaciones de tecnologías previas, como un arrecife que se construye a sí mismo (Arthur, 2009). Las medusas representan los linajes y los pulpos, las combinaciones.
- **Descubrimiento basado en la literatura.** Se generan hipótesis nuevas uniendo conocimientos que no se habían conectado entre sí (modelo ABC de Swanson, 1986). Cada tentáculo del pulpo autómata une nodos de áreas distintas.

## Referencias

Arthur, W. B. (2009). *The nature of technology: What it is and how it evolves*. Free Press.

Dindorf, C., Bartaguiz, E., Gassmann, F., & Fröhlich, M. (2023). Conceptual structure and current trends in artificial intelligence, machine learning, and deep learning research in sports: A bibliometric review. *International Journal of Environmental Research and Public Health, 20*(1), 173. https://doi.org/10.3390/ijerph20010173

Swanson, D. R. (1986). Fish oil, Raynaud's syndrome, and undiscovered public knowledge. *Perspectives in Biology and Medicine, 30*(1), 7-18. https://doi.org/10.1353/pbm.1986.0087

Las referencias de cada tecnología están en `src/data.py` y en el Excel.

## Cómo citar

Bravo Cucci, S. D. (2026). *Océano de tecnologías del deporte* (versión 5.0.0) [Software y base de datos]. GitHub. https://github.com/sbravoc2000/oceano-tecnologias-deporte

Ver también `CITATION.cff`.

## Autoría y licencia

Sergio David Bravo Cucci, Laboratorio de Ciencias del Movimiento (LCM), Universidad Peruana de Ciencias Aplicadas. ORCID: [0000-0001-6357-0308](https://orcid.org/0000-0001-6357-0308). Desarrollado con asistencia de Claude (Anthropic).

Código bajo licencia MIT (ver `LICENSE`). Base de datos y fichas de invención bajo [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.es).
