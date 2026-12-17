"""Pruebas funcionales del laboratorio y conversación sin conexión. Chromium y Playwright."""
from base import abrir, pagina, URL
from playwright.sync_api import sync_playwright
from collections import Counter
from pathlib import Path
import sys, json, csv
errors=[]
capturas='--capturas' in sys.argv
def check(t):
    assert not errors,errors
    print('OK ·',t,flush=True)
def iniciar(b,w,h,hash):
    p=pagina(b,errors,w,h,reduced_motion='reduce')
    p.set_default_timeout(24000)
    p.on('pageerror',lambda e:print(e.stack,flush=True))
    p.goto(URL+hash)
    p.evaluate("document.fonts.ready")
    return p
def click(q):
    p.locator(q).first.click()
def texto(q):
    return p.locator(q).last.inner_text()
def go(i):
    click('#l-nav [data-step="'+str(i)+'"]')
def pregunta(q):
    p.fill('#l-chattext',q)
    p.press('#l-chattext','Enter')
    return texto('.l-reply')
def descargar(q,guardar=None):
    with p.expect_download() as d:click(q)
    if guardar:d.value.save_as(guardar)
    return Path(d.value.path()).read_text('utf-8-sig')
def toma(n):
    if capturas:p.screenshot(path=str(Path(__file__).resolve().parents[1]/'capturas'/(n+'.png')),animations='disabled')
with sync_playwright() as pw:
    b=abrir(pw,['--disable-webgl'])
    p=iniciar(b,1440,900,'#lab=conversar')
    assert p.is_visible('#l-chattext')
    rep=p.evaluate('window.__labChecks()')
    _d=json.loads((Path(__file__).resolve().parents[1]/'datos/oceano_datos.json').read_text(encoding='utf-8'))
    assert rep==dict(total=len(_d['nodes'])+len(_d['pulpos']),fallos=[]),rep
    check('Renderizado de 1 592 fichas del laboratorio')
    assert 'No encontré' in pregunta('zzxyzzxq')
    click('[data-newchat]')
    click('[data-prompt="0"]')
    assert 'Kinovea' in texto('.l-reply') and '100' in texto('.l-reply')
    resp=pregunta('¿Qué evidencia hay?').lower()
    assert 'pliometr' in resp and 'análisis del salto con celular y kinovea' in resp,resp
    assert 'recursos mínimos' in pregunta('¿Y algo más barato?')
    assert 'Kinovea' in pregunta('Compara las dos primeras')
    p.locator('[data-follow]').last.click()
    assert p.is_visible('[data-combine]')
    go(5)
    assert 'Kinovea' in pregunta('Explícame la segunda')
    assert 'milisegundos' in pregunta('Ahora tengo 80 dólares')
    assert 'Hipótesis' in pregunta('Diseña una propuesta')
    p.locator('[data-follow]').last.click()
    assert p.input_value('#l-budget')=='80'
    assert p.locator('[data-design]').count()==3
    go(5)
    assert 'Kinovea' in descargar('[data-chatfile]')
    click('[data-newchat]')
    click('[data-prompt="3"]')
    print('Patentes de natación',texto('.l-reply')[:370],flush=True)
    assert p.locator('.l-cite').count()>=1
    assert '100 USD' not in texto('.l-reply')
    assert 'EP3429704B1' in texto('.l-reply')
    assert 'acuática' in pregunta('Cuéntame de la primera')
    assert 'No encontré' in pregunta('¿Qué patentes hay sobre zzxxxyy?')
    assert 'No encontré' in pregunta('EP9999999999')
    click('[data-newchat]')
    click('[data-prompt="2"]')
    s=pregunta('¿Qué podría fallar?')
    assert 'lesiones' in s and 'asentimiento' in s,s
    check('Sin WebGL · diálogo, contexto, presupuesto, respaldo, referencias, comparación y límites clínicos')
    go(0)
    for i in range(5):click('[data-animal="'+str(i)+'"]')
    for i in range(4):click('[data-metric="'+str(i)+'"]')
    assert p.locator('[data-cell]').count()==60
    click('[data-cell="4,4"]')
    go(1)
    p.fill('[data-find="ficha"]','velostat')
    click('[data-select="velostat"]')
    assert 'Velostat' in texto('#l-content')
    click('[data-seed]')
    assert 'Velostat' in p.input_value('#l-m')
    go(2)
    for i in range(4):
        p.locator('[data-pair]').nth(i).click()
        assert 'undefined' not in texto('#l-content')
    click('[data-combine]')
    assert '+' in p.input_value('#l-m')
    check('Búsqueda, 5 guías de exploración, 60 celdas, 4 recorridos y traspaso de dos fichas')
    for i in range(7):
        click('[data-demo="'+str(i)+'"]')
        click('#l-brief .primary')
        for k in range(3):
            click('[data-design="'+str(k)+'"]')
            s=texto('#l-result')
            assert not any(x in s for x in ('undefined','null','NaN')),s[:300]
    check('7 escenarios × 3 alternativas')
    click('[data-demo="1"]')
    p.fill('#l-m','Evaluar riesgo de lesión de isquiotibiales en futbolistas juveniles con 75 USD.')
    go(2);go(3)
    assert p.input_value('#l-budget')=='75' and 'lesión' in p.input_value('#l-m')
    click('#l-brief .primary')
    for k in p.locator('[data-cost]').all():k.fill('0')
    p.fill('[data-cost="0"]','74,5')
    assert 'Dentro' in texto('#l-total')
    p.fill('[data-cost="1"]','1')
    assert 'Excede' in texto('#l-total')
    p.fill('[data-cost="1"]','0')
    p.fill('#l-nota','Prueba de <script>injection</script> y margen')
    go(4)
    assert 'asentimiento' in texto('#l-content') and 'Riesgo clínico' in texto('#l-content')
    p.fill('[data-answer="0"]','Comité de ética pendiente de consulta.')
    click('[data-save]')
    assert '1' in texto('#l-projects')
    assert '<script>injection' not in descargar('[data-file="html"]')
    assert 'Comité de ética' in descargar('[data-file="md"]')
    a=descargar('[data-file="json"]')
    assert json.loads(a)['proyecto']['tope']=='75'
    p.reload();click('#l-projects')
    click('[data-recover="0"]')
    assert 'lesión' in p.input_value('#l-m')
    click('#l-projects')
    p.set_input_files('#l-upload',dict(name='prueba.json',mimeType='application/json',buffer=a.encode()))
    p.wait_for_selector('#l-m')
    assert p.input_value('[data-cost="0"]')=='74,5'
    assert 'injection' in p.input_value('#l-nota')
    assert not p.locator('#lab8 script').count()
    click('#l-projects')
    p.set_input_files('#l-upload',dict(name='invalido.json',mimeType='application/json',buffer=b'{}'))
    p.wait_for_selector('#l-status')
    assert 'inválido' in texto('#l-status')
    check('Borrador, coste, objeciones, persistencia, HTML seguro, Markdown, importación JSON y rechazo de formato inválido')
    go(4);click('[data-validation="1"]')
    p.fill('#l-raw','10 11\n12 12\n15 14')
    click('[data-calc8]')
    t=texto('#l-ba').replace(',','.')
    assert '0.6667' in t and '-1.96' in t and '1.96' in t,t
    assert len(descargar('[data-ba]').splitlines())==4
    p.fill('#l-raw','1;2\n3;4\n5;X');click('[data-calc8]')
    assert not p.locator('[data-ba]').count()
    click('[data-validation="2"]')
    p.fill('#l-n','19');click('[data-random]')
    assert not p.locator('[data-csv]').count()
    p.fill('#l-n','18');click('[data-random]')
    coord=list(csv.DictReader(descargar('[data-csv="coord"]').splitlines()))
    juez=list(csv.DictReader(descargar('[data-csv="juez"]').splitlines()))
    assert Counter(x['grupo'] for x in coord)==dict(A=6,B=6,C=6)
    assert 'grupo' not in juez[0] and {x['id_ciego'] for x in coord}=={x['id_ciego'] for x in juez}
    assert 'Originalidad' in descargar('[data-protocol]')
    check('Cálculo de concordancia, CSV, datos inválidos, grupos equilibrados, plantilla ciega y rúbrica')
    p.close()
    p=iniciar(b,390,830,'#lab=conversar')
    for lg in ('en','pt','es'):
        p.select_option('#l-language',lg)
        click('[data-prompt="0"]')
        assert 'Kinovea' in texto('.l-reply')
        assert p.locator('#l-chattext').bounding_box()['y']<790
        click('[data-newchat]')
    check('Idioma ES/EN/PT y conversación móvil')
    p.close();b.close()
    b=abrir(pw)
    p=iniciar(b,1440,900,'#explorar')
    click('#guiaMar')
    assert p.locator('[data-mar]').count()==9
    click('#sonar8')
    assert p.get_attribute('#sonar8','aria-pressed')=='true'
    click('#sonar8');toma('guias-marinas')
    click('[data-mar="3"]')
    assert p.is_visible('#l-zona')
    click('#l-back')
    p.keyboard.press('w');p.keyboard.press('a')
    click('#charla')
    assert p.is_visible('#l-chattext')
    assert 'captura de movimiento' in pregunta('¿Qué hace el calamar?')
    click('[data-vida]')
    p.wait_for_function("location.hash==='#fauna=calamar'&&!document.querySelector('#fauna').hidden")
    check('Nueve guías marinas, Web Audio voluntario, teclado, regreso y acceso desde el mapa')
    b.close()
