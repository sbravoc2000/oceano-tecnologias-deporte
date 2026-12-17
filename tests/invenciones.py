"""Verifica la operación local en un perfil aislado que se descarta al terminar."""
from humo import caso, url, ok, activar, texto, cerrar
from base import abrir
from playwright.sync_api import sync_playwright
import json

with sync_playwright() as p:
    b=abrir(p)
    pg=caso(b)
    pg.goto(url+'#explorar')
    pg.wait_for_selector('#tank canvas')
    activar(pg,'#agentbtn')
    activar(pg,'#agdef')
    activar(pg,'#aggo')
    pg.wait_for_selector('#fdl')
    texto(pg,'#card','Hipótesis de diseño')
    nuevo=pg.evaluate("JSON.parse(localStorage.getItem('oceano.inventos.v1'))[0]")
    assert nuevo['codigo'].startswith('PUL-') and nuevo['codigo']!='PUL-2026-001'
    assert 3<=len(nuevo['nodos'])<=12
    assert {'ia','evidencia','sistema'}<={n['rol']for n in nuevo['nodos']}
    assert nuevo['motor']=='local'
    for opcion,selector,sufijo in [(None,'#fdl','.md'),('#regbtn','#regexp','.json'),('#recbtn','#reccsv','.csv')]:
        if opcion: activar(pg,opcion)
        with pg.expect_download() as esperando: activar(pg,selector)
        d=esperando.value
        assert d.suggested_filename.endswith(sufijo)
        contenido=d.path().read_text('utf-8-sig')
        assert nuevo['codigo'] in contenido
        if sufijo=='.json':assert len(json.loads(contenido)['inventos'])==2
    cerrar(pg)
    pg.reload()
    pg.wait_for_selector('#tank canvas')
    activar(pg,'#regbtn')
    texto(pg,'#reglist',nuevo['codigo'])
    texto(pg,'#reglist','PUL-2026-001')
    ok('Misión local con tres roles, exportación Markdown, JSON y CSV, persistencia tras recarga')
    b.close()
