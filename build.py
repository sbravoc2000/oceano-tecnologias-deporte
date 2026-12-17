"""Regenera el Océano de tecnologías del deporte a partir de la fuente única (src/data.py).

Uso (desde la raíz del repositorio):
    python build.py          # datos/oceano_datos.json, inventos/index.json e index.html
    python build.py --xlsx   # además, datos/Oceano_tecnologias_deporte_base.xlsx (requiere openpyxl)
"""
import glob
import json
import os
import runpy
import sys

RAIZ = os.path.dirname(os.path.abspath(__file__))
os.chdir(RAIZ)
sys.path.insert(0, os.path.join(RAIZ, 'src'))

from data import build  # noqa: E402

datos = build()
with open('datos/oceano_datos.json', 'w', encoding='utf-8') as f:
    json.dump(datos, f, ensure_ascii=False, indent=1)

# Registros exportados desde la página (botón «Exportar registro»): se separan en una ficha por invención.
for ruta in sorted(glob.glob('inventos/*registro*.json')):
    with open(ruta, encoding='utf-8') as f:
        reg = json.load(f)
    for inv in reg.get('inventos', []):
        cod = inv.get('codigo')
        if not cod or not (cod.startswith('PUL-') or cod.startswith('AUT-')):
            continue
        destino = os.path.join('inventos', cod + '.json')
        previo = {}
        if os.path.exists(destino):
            with open(destino, encoding='utf-8') as f:
                previo = json.load(f)
        if str(inv.get('actualizado') or inv.get('creado') or '') >= str(previo.get('actualizado') or previo.get('creado') or ''):
            with open(destino, 'w', encoding='utf-8') as f:
                json.dump(inv, f, ensure_ascii=False, indent=1)

# Invenciones registradas: cada ficha es inventos/PUL-AAAA-NNN.json (consigna) o AUT-AAAA-NNNN.json (autómata).
inventos = []
for ruta in sorted(glob.glob('inventos/PUL-*.json') + glob.glob('inventos/AUT-*.json')):
    with open(ruta, encoding='utf-8') as f:
        inv = json.load(f)
    for p in inv.get('profundizaciones', []):
        if 'archivo' in p and 'texto' not in p:
            with open(os.path.join('inventos', p['archivo']), encoding='utf-8') as g:
                p['texto'] = g.read()
    inventos.append(inv)
inventos.sort(key=lambda i: i.get('creado', ''), reverse=True)
with open('inventos/index.json', 'w', encoding='utf-8') as f:
    json.dump(inventos, f, ensure_ascii=False, indent=1)

# Clasificaciones alternativas para revisión humana
from data_v7 import VERIFICACION
import csv as _csv
with open('datos/verificacion_v7.csv','w',encoding='utf-8-sig',newline='') as reg:
    writer = _csv.writer(reg)
    writer.writerow(['id','tipo','nombre','anio','fuente_url','doi_o_patente','verificado_el','como_se_verifico'])
    writer.writerows(VERIFICACION)
from data_v8 import VERIFICACION8
with open('datos/verificacion_v8.csv','w',encoding='utf-8-sig',newline='') as reg:
    writer = _csv.writer(reg)
    writer.writerow(['id','tipo','nombre','anio','fuente_url','doi_o_patente','verificado_el','como_se_verifico'])
    writer.writerows(VERIFICACION8)
  # noqa: E402
_G = {k: {g['id']: g['name'] for g in v} for k, v in datos['grupos'].items()}
_AN = {a['id']: a['name'] for a in datos['areas']}
with open('datos/clasificaciones.csv', 'w', newline='', encoding='utf-8') as f:
    w = _csv.writer(f)
    w.writerow(['id', 'tecnologia', 'anio', 'area', 'que_mide', 'para_que_sirve', 'donde_se_usa'])
    for n in sorted((n for n in datos['nodes'] if 'mide' in n), key=lambda n: (n['area'], n['year'])):
        w.writerow([n['id'], n['name'], n['year'], _AN[n['area']], _G['mide'][n['mide']], _G['prop'][n['prop']], _G['ctx'][n['ctx']]])

# Conexiones «Habilita» para revisión humana
import csv  # noqa: E402
_N = {n['id']: n for n in datos['nodes']}
with open('datos/conexiones_habilitantes.csv', 'w', newline='', encoding='utf-8') as f:
    w = csv.writer(f)
    w.writerow(['habilitante_id', 'habilitante', 'anio_habilitante', 'tecnologia_id', 'tecnologia', 'anio', 'nota'])
    for e in sorted((e for e in datos['edges'] if e['kind'] == 'Habilita'), key=lambda e: (_N[e['dst']]['area'], _N[e['dst']]['year'])):
        a, b = _N[e['src']], _N[e['dst']]
        w.writerow([a['id'], a['name'], a['year'], b['id'], b['name'], b['year'], e['note']])

compacto = json.dumps(datos, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
with open('src/index_tpl.html', encoding='utf-8') as f:
    plantilla = f.read()
# Ensamblaje local. No se resuelven importaciones ni recursos por red.
import base64
import re
from pathlib import Path

def insertar(m):
    nombre = m.group(1)
    ruta = Path(nombre) if nombre.startswith('vendor/') else Path('src') / nombre
    return ruta.read_text(encoding='utf-8')

def fuente(m):
    base = base64.b64encode(Path(m.group(1)).read_bytes()).decode('ascii')
    return 'url(data:font/woff2;base64,' + base + ')'

plantilla = plantilla.replace('/*@inicio.html*/',Path('src/inicio.html').read_text(encoding='utf-8'))
plantilla = re.sub(r'/\*@([\w./-]+)\*/', insertar, plantilla)
plantilla = re.sub(r'url\((vendor/fonts/[^)]+)\)', fuente, plantilla)
# Arte original de la portada. Se incorpora para conservar la distribución sin red.
# Se integran copias WebP (unos 0,7 MB en lugar de 5,3 MB). Los PNG originales, con sus metadatos de procedencia, siguen en el repositorio.
imagen = base64.b64encode(Path('src/arte/brazada.webp').read_bytes()).decode('ascii')
plantilla = plantilla.replace('GRABADO_INTEGRADO', 'data:image/webp;base64,' + imagen)
lamina = base64.b64encode(Path('src/arte/fauna-panoramica.webp').read_bytes()).decode('ascii')
plantilla = plantilla.replace('LAMINA_FAUNA', 'data:image/webp;base64,' + lamina)
agua = base64.b64encode(Path('src/arte/agua.jpg').read_bytes()).decode('ascii')
plantilla = plantilla.replace('AGUA_INTEGRADA', 'data:image/jpeg;base64,' + agua)
ejemplos = [('pm34021091', 'Sensor en la cabeza'), ('pm34320904', 'Ángulos de la brazada'), ('doc7_1', 'Reloj de natación')]
plantilla = plantilla.replace('NATACION_INTEGRADA', json.dumps([{'id': clave, 'year': _N[clave]['year'], 'nombre': titulo, 'ficha':_N[clave]['name']} for clave,titulo in ejemplos],ensure_ascii=False))
plantilla = plantilla.replace('CIFRAS_INTEGRADAS',json.dumps({k:len(datos[k]) for k in ['nodes','edges','evid']}))
plantilla = plantilla.replace('INVENTOS_INTEGRADOS',json.dumps(inventos,ensure_ascii=False).replace('<','\\u003c'))

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(plantilla.replace('/*__DATA__*/', compacto))

if '--xlsx' in sys.argv:
    runpy.run_path('src/make_xlsx.py')

print(f"Listo: {len(datos['nodes'])} nodos, {len(datos['pulpos'])} pulpos, "
      f"{len(datos['edges'])} conexiones, {len(datos['evid'])} documentos. Invenciones integradas: {len(inventos)}.")
