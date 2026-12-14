"""Tres clasificaciones alternativas de cada tecnología del deporte (no del núcleo):

- mide: el constructo que mide o sobre el que actúa (marco de evaluación deportiva).
- prop: para qué sirve en el sistema deportivo.
- ctx: dónde se usa (laboratorio, campo, competición o uso masivo).

Se asignan por reglas (área, linaje y palabras clave) y se pueden corregir a mano en AJUSTES.
La tabla completa queda en datos/clasificaciones.csv para revisión.
"""
import re
import unicodedata

GRUPOS = {
    'mide': [
        ('imp', 'Implementos y materiales', '#ffb27a', 'No miden: equipan al deportista y al escenario'),
        ('mov', 'Movimiento y técnica', '#7fd3ff', 'Cómo se mueve: posiciones, ángulos y velocidades'),
        ('fue', 'Fuerza, potencia y función neuromuscular', '#ffd166', 'Qué fuerza produce y cómo se activa el músculo'),
        ('ext', 'Carga externa', '#8dffb1', 'Lo que hace: distancia, velocidad, aceleraciones, impactos'),
        ('int', 'Carga interna y fisiología', '#ff8fa3', 'Cómo responde su cuerpo: corazón, gases, lactato, esfuerzo'),
        ('res', 'Marca y resultado', '#e0e0ff', 'El resultado que se registra: tiempo, distancia, puntos'),
        ('tac', 'Juego y táctica', '#b9a2ff', 'Qué pasa en el partido: posiciones, acciones y decisiones'),
        ('sal', 'Salud y lesión', '#9fffe6', 'Riesgo, diagnóstico, prevención y retorno'),
        ('rec', 'Recuperación y bienestar', '#c8f0ff', 'Sueño, variabilidad cardíaca, fatiga y bienestar'),
        ('gob', 'Normas, ética y datos', '#d0d0d0', 'Reglas, gobierno de datos y ciencia abierta'),
    ],
    'prop': [
        ('ren', 'Rendimiento y entrenamiento', '#ffd166', 'Evaluar y mejorar al deportista'),
        ('sal', 'Salud, prevención y retorno', '#9fffe6', 'Cuidar al deportista y volver tras una lesión'),
        ('com', 'Competición y arbitraje', '#ff8fa3', 'Medir y juzgar la competición con justicia'),
        ('tal', 'Talento y scouting', '#b9a2ff', 'Detectar y reclutar talento'),
        ('esp', 'Espectáculo y medios', '#7fd3ff', 'Mostrar el deporte al público'),
        ('pob', 'Actividad física de la población', '#8dffb1', 'Que la gente se mueva más y mejor'),
        ('inv', 'Investigación y método', '#e0e0ff', 'Producir conocimiento y métodos de medición'),
    ],
    'ctx': [
        ('lab', 'Laboratorio', '#7fd3ff', 'Condiciones controladas y equipos de referencia'),
        ('cam', 'Campo y entrenamiento', '#8dffb1', 'Donde el deportista entrena todos los días'),
        ('com', 'Competición', '#ff8fa3', 'El escenario oficial, con reglas y público'),
        ('mas', 'Uso masivo', '#ffd166', 'Productos para millones de personas'),
    ],
}

# Correcciones a mano: id -> {'mide': ..., 'prop': ..., 'ctx': ...}
AJUSTES = {
    'trionda': {'mide': 'tac', 'prop': 'com', 'ctx': 'com'},
    'alrihla': {'mide': 'tac', 'prop': 'com', 'ctx': 'com'},
    'villarreal': {'mide': 'fue', 'prop': 'inv', 'ctx': 'lab'},
    'lcmupc': {'mide': 'mov', 'prop': 'inv', 'ctx': 'lab'},
    'mexico1968alt': {'mide': 'int', 'prop': 'com', 'ctx': 'com'},
    'dassler': {'ctx': 'com'},
    'wavelight': {'mide': 'res', 'prop': 'ren', 'ctx': 'com'},
    'scanovision': {'mide': 'res', 'prop': 'com', 'ctx': 'com'},
    'takeoffzone': {'mide': 'res', 'prop': 'com', 'ctx': 'com'},
    'tdkjavelin': {'mide': 'imp', 'prop': 'esp', 'ctx': 'com'},
    'wapv2025': {'mide': 'mov', 'prop': 'inv', 'ctx': 'com'},
    'bissas2026': {'mide': 'mov', 'prop': 'inv', 'ctx': 'com'},
    'cronin2024': {'mide': 'mov', 'prop': 'inv', 'ctx': 'com'},
    'russomanno2022': {'mide': 'tac', 'prop': 'ren', 'ctx': 'cam'},
    'fpvdrone': {'mide': 'mov', 'prop': 'esp', 'ctx': 'com'},
}
for _i in ('viault1889', 'vergara1890', 'barcroft1923', 'oroya1927', 'monge1928', 'hurtado1928', 'cervelli1931',
           'iba1934', 'iia1961', 'hurtado1964', 'frisancho1973', 'kiyamu2015'):
    AJUSTES[_i] = {'mide': 'int', 'prop': 'inv', 'ctx': 'cam'}


def _n(t):
    return ''.join(c for c in unicodedata.normalize('NFD', str(t).lower()) if unicodedata.category(c) != 'Mn')


def _has(txt, pat):
    return re.search(pat, txt) is not None


SAL = r'lesi|rehabilit|clinic|prevenc|retorno|conmoc|concus|diagnos|enfermedad|terapia|hospital|paciente'
REC = r'sueno|recuper|variabilidad de la frecuencia|\bvfc\b|\bhrv\b|bienestar|estres|fatiga'
COMP = r'dopaje|arbitr|\bvar\b|fuera de juego|cronometr|foto ?finish|fotocontrol|reglament|homolog|record|salida falsa|linea de gol|ojo de halcon|hawk'
ESP = r'televis|transmisi|broadcast|aficionad|espectador|repeticion instantanea|replay|\bcine\b|pelicula'
TAL = r'scout|talento|reclut|draft|moneyball'
MAS = r'smartwatch|reloj|anillo|pulsera|smartphone|\bapp\b|consumo|millones|podometr|fitbit|strava|garmin|apple|nike\+|wii|kinect|zapatill'
LAB = r'laborator|isocinet|cinta|tapiz|ergometr|camara de alta velocidad|vicon|qualisys|plataforma de fuerza|calorimetr|douglas|espirometr|biopsia|resonancia|dxa|ecograf'


def clasificar(n):
    a, s, t, txt = n['area'], n['strand'], n['type'], _n(n['name'] + ' ' + n['desc'])
    # qué mide
    mide = {'eq': 'imp', 'im': 'mov', 'ci': 'fue', 'fi': 'int', 'wb': 'ext', 'tr': 'res', 'da': 'tac'}.get(a, 'imp')
    if a == 'fi' and s == 3:
        mide = 'fue'
    if a == 'tr' and s == 1:
        mide = 'ext'
    if a == 'tr' and s == 2:
        mide = 'tac'
    if a == 'da' and s == 0:
        mide = 'ext'
    if a == 'da' and s == 3:
        mide = 'gob'
    if a == 'eq' and _has(txt, r'sensor|conectad|chip'):
        mide = 'ext'
    if a == 'wb' and _has(txt, r'frecuencia cardiaca|pulso|ecg|oxigen'):
        mide = 'int'
    if a == 'im' and _has(txt, r'tactic|jugadores|partido|estadistic'):
        mide = 'tac'
    if a == 'tr' and _has(txt, COMP):
        mide = 'res'
    if mide not in ('gob', 'imp') and _has(txt, REC):
        mide = 'rec'
    if mide not in ('gob',) and _has(txt, SAL):
        mide = 'sal'
    # para qué sirve
    prop = 'ren'
    if (t == 'p' and a in ('im', 'ci', 'fi') and not _has(txt, SAL)) or (n['year'] < 1900 and t in ('p', 'h')):
        prop = 'inv'
    if a == 'wb' and s in (0, 2):
        prop = 'pob'
    if a == 'tr' and s == 0:
        prop = 'com'
    if a == 'eq' and s == 2:
        prop = 'com'
    if a == 'da' and s == 3:
        prop = 'inv'
    if _has(txt, ESP):
        prop = 'esp'
    if _has(txt, COMP):
        prop = 'com'
    if _has(txt, TAL):
        prop = 'tal'
    if _has(txt, SAL):
        prop = 'sal'
    # dónde se usa
    ctx = 'cam'
    if a in ('im', 'ci', 'fi') or (t == 'p' and a not in ('da',)):
        ctx = 'lab'
    if a == 'im' and s == 2:
        ctx = 'cam'
    if a == 'tr' or (a == 'eq' and s in (1, 2)) or (a == 'da' and s == 1):
        ctx = 'com'
    if a == 'wb' and s in (0, 2):
        ctx = 'mas'
    if _has(txt, r'portatil|campo|inalambric|wearable|gps|encoder|app movil|smartphone|parche|holter') and ctx == 'lab':
        ctx = 'cam'
    if _has(txt, MAS) and a in ('wb', 'eq', 'da'):
        ctx = 'mas'
    if _has(txt, COMP):
        ctx = 'com'
    if _has(txt, LAB) and a not in ('tr', 'eq'):
        ctx = 'lab'
    out = {'mide': mide, 'prop': prop, 'ctx': ctx}
    out.update(AJUSTES.get(n['id'], {}))
    return out
