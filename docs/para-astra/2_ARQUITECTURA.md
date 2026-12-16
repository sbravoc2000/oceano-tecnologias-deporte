# Mapa técnico de la versión 6.13.0

## Archivos

| Archivo | Qué es |
|---|---|
| `src/data.py` | Fuente única: áreas, linajes (`strands`), nodos `N`, pulpos de convergencia, conexiones, frontera, estaciones de la IA, ruta del mocap. Función `build()` |
| `src/data_v6.py` | Ampliaciones: `N`, `N7`, `N8`, `N9` (nodos); `E`, `E7`, `E8`, `E9` (conexiones); `ANDES` (ruta andina); `EVID` (52 documentos de evidencia) |
| `src/clasificacion.py` | Clasificaciones alternativas: `GRUPOS` mide (10), prop (7), ctx (4); reglas y `AJUSTES` manuales → `datos/clasificaciones.csv` |
| `src/habilitantes.py` | Conexiones «Habilita» (máximo 4 por nodo; el habilitante no puede ser posterior) → `datos/conexiones_habilitantes.csv` |
| `src/make_xlsx.py` | Excel `datos/Oceano_tecnologias_deporte_base.xlsx` (hojas Nodos, Conexiones, IA por área, Evidencia, Clasificaciones) |
| `src/index_tpl.html` | Toda la página: CSS, HTML y JS (unas 1500 líneas). `build.py` reemplaza `/*__DATA__*/` por el JSON |
| `build.py` | Genera `datos/oceano_datos.json`, `inventos/index.json` e `index.html`; con `--xlsx` también el Excel |
| `vendor/` | `three.min.js` (r128), `qrcode.js` y fuentes Sora e IBM Plex Sans en woff2 |
| `inventos/` | Invenciones registradas (`PUL-2026-001.json` y su carpeta) e `index.json` |
| `docs/` | Auditorías anteriores (v6.2 externa y v6.3 propia) |

## Esquema de datos (`datos/oceano_datos.json`)

- **Claves de primer nivel:** `areas`, `types`, `nodes` (523), `pulpos` (22), `edges` (893), `frontier` (8), `seasons` (6), `mocap` (23), `andes` (15), `grupos`, `evid` (52).
- **Nodo:**
  - `id`, `year` (negativo = a. C.), `approx` (0/1), `area`, `strand` (linaje dentro del área);
  - `type`: `p` paper, `pt` patente, `pr` producto, `h` hito, `n` norma;
  - `peso` (1–3), `ev` (`A`, `B` o `C`), `ai` (0/1), `name`, `desc`, `ref`, `link`, `mide`, `prop`, `ctx`.
- **Tupla de nodo en el código Python:** `(id, year, approx, area, strand, type, peso, ev, ai, name, desc, ref, link)`.
- **Conexión:** `src`, `dst`, `kind` (Evolución, Convergencia, Impulso IA, Transferencia, Regulación, Habilita), `note`, `ev`.
- **Áreas:** `eq` equipamiento y calzado, `im` imagen y cinemática, `ci` cinética y fuerza, `fi` fisiología, `wb` wearables e inerciales, `tr` tracking, tiempo y arbitraje, `da` datos y analítica, y el núcleo `sm` señales y matemática, `el` electrónica y cómputo, `ia` inteligencia artificial.
- **Invención (`inventos/*.json` y colección `inventos`):**
  - `id`, `codigo` (PUL-AAAA-NNN o AUT-AAAA-NNNN), `titulo`, `consigna`, `resumen`, `problema`, `propuesta`;
  - `nodos` [{`id`, `nombre`, `aporte`, `rol`}], `arquitectura`, `variables`, `validacion`, `aplicaciones`, `riesgos`, `trl`, `proximos_pasos`, `preguntas`, `motor`, `creado`, `profundizaciones`, `origen`, `nivel`.

## Secciones de `src/index_tpl.html`

- **Interfaz:** clasificaciones alternativas y orden del anillo; enlaces directos y QR; calculadora de Villarreal; menú en celulares; catálogo textual.
- **Escena 3D:**
  - medusas y núcleo en triple hélice, con sus nodos, pulpos de convergencia y aristas;
  - estaciones de la IA;
  - pulpos de la frontera, autómata (`AO`), con consigna (`CO`, tentáculos con rol) y recolector (`RC`, repisas `RACK`);
  - perlas, calamar del mocap (`SQ`), lobo marino (`LM`), delfín guía, serpiente de la evidencia (`SER`, escamas `EVD`) y nieve marina.
- **Etiquetas:** cola de prioridad con presupuesto por capa (`LQ`, `LBUD`, `flushLabels`); se ocultan las que chocan.
- **Capas de detalle:** `LEVEL` 1 a 4; `L(k)` devuelve un booleano; `setLevel` y `ensureLevel`.
- **Ficha y paneles:** `showNode`, `showEvid`, `showFicha`, `showRec`, `showAuto`, registro.
- **Pulpo con consigna:** usa Claude por `cu('sample')`, con modo local de respaldo.
- **Registro persistente:** base de datos del artefacto (`cu('db')`, colección `inventos`), copia en `localStorage` y exportación.
- **Autómata:** `autoLoop`, que combina 8 nodos (siempre uno de IA), con `autoScore` y un límite diario.
- **Recolector:** `evalInv`, `rankAll` (matriz de Jaccard, duplicados ≥ 0,6), decisiones con capacidad (`CAP` av = 3, ma = 6), panel, CSV y radar.
- **Interacción:**
  - `pickEv`, `pickBody`, `pickPearl` y `nearest`;
  - zoom hacia el cursor (`zoomAt`, `RAYC`), `panBy` y doble clic;
  - Mayús + rueda para moverse en el tiempo;
  - tour (`TOUR`, `ESS`, `TLEV`) y escenas de ponencia (`SCENES`).
- **Animación:** `frame()`, con las perlas en órbita o en repisa, las animaciones de los pulpos y el presupuesto de etiquetas.
- **Depuración:** `?debug` expone `window.__OC` (EVD, SER, REC, RCL, PEARLS). `?fps` y `?calidad=baja` también existen.

## Funciones que deben seguir existiendo

1. Capas 1 a 4, con la capa recordada.
2. Ordenar por tipo, por lo que mide, por para qué sirve y por dónde se usa.
3. Línea de tiempo con reproducción.
4. Búsqueda.
5. Filtros por área, tipo, evidencia y modo IA.
6. Ficha de nodo con referencia, enlace, evidencia relacionada, conexiones (incluidas las de «Habilita»), enlace y QR.
7. Serpiente con 52 escamas: ficha de cada escama, cabeza con todo por tema e hilos.
8. Rutas del calamar (mocap) y del lobo marino (andina), cada una con su panel.
9. Pulpos dorados de convergencia.
10. Pulpo de la frontera (lo más nuevo).
11. Pulpo autómata: encender y apagar, crear cristales AUT y respetar el límite diario.
12. Pulpo con consigna: misión, tentáculos obligatorios (evidencia, IA y sistema) más los adicionales hasta 12; profundización; descarga en Markdown.
13. Pulpo recolector: repisas, panel, pesos, CSV, radar y evaluación en la ficha.
14. Registro con exportación.
15. Impacto IA por área.
16. Estaciones de la IA.
17. Tour del delfín, en versión esencial (9 paradas) y completa (20).
18. Modo ponencia con 6 escenas y control remoto.
19. Catálogo sin 3D.
20. Calculadora de Villarreal.
21. Vista general.
22. Pausar animación.
23. Menú en celulares.
24. Enlaces directos.
25. Funcionamiento sin internet.

## Ampliación de la versión 7.0 (lo que se espera)

- `src/data_v7.py` con `N10` (nodos nuevos), `E10` (conexiones nuevas) y `EVID7` (evidencia nueva), con el mismo formato que `data_v6.py`; `src/data.py` los suma como hace con `N9` y `E9`.
- `datos/verificacion_v7.csv` con una fila por nodo nuevo, y `datos/doi_check_v7.csv` con la comprobación de Crossref.
- Con unos 1600 nodos, las escenas deben usar instancias (`InstancedMesh`) y niveles de detalle; las etiquetas, un presupuesto por máscara.

## Comandos

```
python3 build.py --xlsx
python3 -m http.server 8000   # abrir http://localhost:8000/index.html?debug
```
