"""Conexiones «Habilita»: la tecnología base (sensor, electrónica, señal o IA) que hace posible cada tecnología.

Se generan por reglas de componente a partir del nombre y la descripción de cada nodo, solo si la tecnología
habilitante es anterior o del mismo año, y como máximo 4 por nodo. Además hay vínculos explícitos revisados a mano.
El resultado se lista en datos/conexiones_habilitantes.csv para su revisión.
"""
import re
import unicodedata


def _n(t):
    return ''.join(c for c in unicodedata.normalize('NFD', str(t).lower()) if unicodedata.category(c) != 'Mn')


# (patrón en nombre + descripción, [(id habilitante, nota)])
REGLAS = [
    (r'\bimu\b|inercial|acelerometr|sensor de movimiento|mems', [('adxl', 'Acelerómetro MEMS', 'pr')]),
    (r'\bimu\b|inercial|giroscop|orientacion', [('memsgyro', 'Giroscopio MEMS', 'pr'), ('madgwick', 'Fusión de sensores para la orientación', 'pr'), ('kalman', 'Fusión y filtrado de sensores', 'pr')]),
    (r'\b\d{3,4} hz\b|muestre', [('nyquist', 'Frecuencia de muestreo')]),
    (r'\bgps\b|gnss|satelit', [('gps', 'Posicionamiento satelital'), ('kalman', 'Filtrado de la posición', 'pr')]),
    (r'\buwb\b|\blps\b|posicionamiento local', [('lps', 'Posicionamiento local por radio')]),
    (r'bluetooth|inalambric|smartphone|\bapp\b|reloj|anillo|pulsera|auricular|banda de pecho', [('ble', 'Conexión inalámbrica de bajo consumo', 'pr'), ('liion', 'Batería recargable', 'pr')]),
    (r'\bant\+', [('ant', 'Protocolo ANT+')]),
    (r'frecuencia cardiaca|pulsometro|\becg\b|electrocardiogra|banda de pecho', [('einthoven', 'Registro eléctrico del corazón')]),
    (r'variabilidad de la frecuencia|\bvfc\b|\bhrv\b', [('fft', 'Análisis espectral'), ('welch', 'Espectro de potencia')]),
    (r'electromiograf|\bemg\b', [('butterworth', 'Filtrado de la señal')]),
    (r'plataforma de fuerza|plataforma con galgas|galgas? extensiom|dinamometr|celda de carga', [('galga', 'Galga extensométrica', 'pr'), ('wheatstone', 'Puente de Wheatstone', 'pr')]),
    (r'piezoelectric|kistler', [('curie', 'Efecto piezoeléctrico')]),
    (r'presion plantar|plantilla|baropodom|pedobarograf', [('fsr', 'Sensor resistivo de fuerza'), ('piezores', 'Piezorresistividad')]),
    (r'video|camara|cinematograf|tracking optico|captura optica', [('IMAGEN', 'Sensor de imagen')]),
    (r'vision por computador|vision artificial|sin marcadores|estimacion de (la )?pose|deteccion de (jugadores|objetos|la pose)|avatares 3d|fuera de juego semiautomat', [('cnn89', 'Redes convolucionales'), ('yolo', 'Detección en tiempo real'), ('resnet', 'Redes profundas para visión')]),
    (r'generativ|\bgpt|lenguaje|chat|asistente|resumen|coach virtual|agente', [('transformer', 'Arquitectura Transformer')]),
    (r'aprendizaje automatico|machine learning|modelo predictiv|prediccion|riesgo de lesion', [('samuel', 'Aprendizaje automático')]),
    (r'fotocelula|barras? optica|\bled\b', [('led', 'Emisores LED', 'pr')]),
    (r'laser', [('laser', 'Haz láser', 'pr')]),
    (r'rfid|chip de cronometraje|transpondedor', [('rfid', 'Identificación por radiofrecuencia')]),
    (r'radar|doppler', [('radargun', 'Radar Doppler')]),
    (r'\bnube\b|plataforma web|en linea|dashboard|streaming', [('aws', 'Computación en la nube'), ('www', 'World Wide Web')]),
    (r'validez|confiabilidad|reproducibilidad|concordancia', [('shroutfleiss', 'Correlación intraclase'), ('blandaltman', 'Límites de acuerdo')]),
    (r'tiempo real|en vivo|al instante', [('micro', 'Microprocesador', 'pr')]),
]

# Vínculos revisados a mano (src habilita o se conecta con dst)
EXPLICITOS = [
    ('adxl', 'trionda', 'Habilita', 'Sensor de movimiento MEMS dentro del balón'),
    ('nyquist', 'trionda', 'Habilita', 'Muestreo a 500 Hz de cada toque'),
    ('var', 'trionda', 'Habilita', 'Sistema VAR que recibe cada toque del balón en tiempo real'),
    ('trionda', 'avatars', 'Convergencia', 'Balón conectado y fuera de juego semiautomático en el Mundial 2026'),
    ('var', 'alrihla', 'Habilita', 'Sistema VAR que recibió los datos del balón (Qatar 2022)'),
]


DEPORTE = {'eq', 'im', 'ci', 'fi', 'wb', 'tr', 'da'}
VISION = {'cnn89', 'yolo', 'resnet'}
# Combinaciones revisadas y descartadas (la tecnología no usa ese componente)
EXCLUIR = {('cnn89', 'kinect'), ('yolo', 'kinect'), ('resnet', 'kinect'), ('adxl', 'csa7164'), ('adxl', 'caltrac'),
           ('cmos', 'wii'), ('ccd', 'dlt'), ('butterworth', 'basmajian'), ('einthoven', 'trimp'), ('cmos', 'smpl')}
NEGATIVO = r'sin camaras?|sin video'
OMITIR = r'camaras? de aire|aire encapsulado'  # calzado con cámara de aire: no es una cámara de video


def generar(nodes, edges, ids):
    by = {n['id']: n for n in nodes}
    par = {(e['src'], e['dst']) for e in edges} | {(e['dst'], e['src']) for e in edges}
    out = []
    for (s, d, k, note) in EXPLICITOS:
        if s in ids and d in ids and (s, d) not in par:
            out.append(dict(src=s, dst=d, kind=k, note=note)); par |= {(s, d), (d, s)}
    habs = {h[0] for _, hs in REGLAS for h in hs}
    for n in nodes:
        if n['area'] not in DEPORTE or n['id'] in habs:
            continue
        txt = _n(n['name'] + ' ' + n['desc'])
        if re.search(OMITIR, txt):
            continue
        cuenta = sum(1 for e in out if e['dst'] == n['id'] and e['kind'] == 'Habilita')
        for pat, hab in REGLAS:
            if cuenta >= 4:
                break
            if not re.search(pat, txt):
                continue
            for item in hab:
                hid, nota = item[0], item[1]
                if len(item) > 2 and n['type'] != item[2]:
                    continue
                if hid == 'IMAGEN':
                    hid = 'cmos' if n['year'] >= 2000 else 'ccd'
                    nota = 'Sensor de imagen ' + ('CMOS' if hid == 'cmos' else 'CCD')
                if hid in VISION and n['area'] not in ('im', 'tr', 'da'):
                    continue
                if hid in ('cmos', 'ccd') and re.search(NEGATIVO, txt):
                    continue
                if (hid, n['id']) in EXCLUIR:
                    continue
                h = by.get(hid)
                if not h or hid == n['id'] or h['year'] > n['year'] or (hid, n['id']) in par:
                    continue
                if h['area'] == n['area'] and h['strand'] == n['strand']:
                    continue
                out.append(dict(src=hid, dst=n['id'], kind='Habilita', note='Tecnología habilitante: ' + nota))
                par |= {(hid, n['id']), (n['id'], hid)}
                cuenta += 1
                if cuenta >= 4:
                    break
    return out
