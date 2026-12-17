"""Controles de los animales y acceso desde el grabado sin conexión."""
from base import abrir, pagina, URL, ROOT
from playwright.sync_api import sync_playwright
import sys

def detalle(pg,clave):
    pg.wait_for_function("k=>location.hash==='#fauna='+k&&!document.querySelector('#fauna').hidden",arg=clave)
    pg.evaluate("()=>new Promise(fin=>requestAnimationFrame(()=>requestAnimationFrame(()=>fin())))")
    assert pg.evaluate("__OC.renderer.info.render.triangles>3800")
    assert pg.evaluate("document.querySelector('#especies [aria-pressed=true]').ariaLabel===document.querySelector('#nombreAnimal').textContent")
    assert pg.evaluate("document.querySelector('#fichaAnimal').getBoundingClientRect().top>document.querySelector('.frente').getBoundingClientRect().bottom")
    if '--capturas' in sys.argv:
        pg.screenshot(path=ROOT/'capturas'/('fauna-'+clave+('-movil' if pg.viewport_size['width']<500 else '')+'.png'))

def pulsar(pg,selector):
    pg.locator(selector).first.evaluate("b=>b.click()")

with sync_playwright() as p:
    b=abrir(p)
    err=[]
    pg=pagina(b,err,1440,900,reduced_motion='reduce')
    pg.set_default_timeout(90000)
    pg.goto(URL)
    pg.evaluate("document.fonts.ready")
    assert pg.locator('#anotaciones button').count()==3
    pg.locator('[data-ir=fauna]').click()
    items=['delfin','calamar','frontera','consigna','automata','recolector','dorado']
    for i,k in enumerate(items):
        if i: pg.keyboard.press('ArrowRight')
        detalle(pg,k)
        assert not err,err
        print('OK · Modelo 3D',k,pg.evaluate('__OC.renderer.info.render.triangles'),'triángulos',flush=True)
    pg.keyboard.press('ArrowRight')
    assert pg.evaluate("location.hash==='#fauna=delfin'")
    pg.mouse.move(799,342)
    pg.mouse.down()
    pg.mouse.move(915,301,steps=3)
    pg.mouse.up()
    for x in ['masFauna','menosFauna','reponer','pausaFauna','pausaFauna']:
        pulsar(pg,'#'+x)
    pg.keyboard.press('Escape')
    pg.wait_for_selector('#inicio')
    assert not pg.evaluate("document.querySelector('#inicio').inert")
    for i,clave in enumerate(['pm34021091','pm34320904','doc7_1']):
        pg.locator('#anotaciones button').nth(i).click()
        pg.wait_for_function("clave=>__OC.sel?.id===clave",arg=clave)
        pulsar(pg,'#volver')
    print('OK · Controles, retorno y tres fichas desde la brazada',flush=True)
    pg.close()
    pg=pagina(b,err,390,800,reduced_motion='reduce',has_touch=True,is_mobile=True)
    pg.set_default_timeout(90000)
    pg.goto(URL+'#fauna=consigna')
    pg.evaluate("document.fonts.ready")
    detalle(pg,'consigna')
    pg.locator('#sigAnimal').tap()
    assert pg.evaluate("location.hash==='#fauna=automata'")
    pg.locator('#prevAnimal').tap()
    for k in items:
        pg.evaluate("k=>location.hash='fauna='+k",k)
        pg.wait_for_function("k=>document.querySelector('#especies [aria-pressed=true]').ariaLabel===k",arg=['Delfín guía','Calamar','Pulpo de la frontera','Pulpo con consigna','Pulpo autómata','Pulpo recolector','Pulpo dorado'][items.index(k)])
        if k in ['delfin','calamar']: detalle(pg,k)
        pulsar(pg,'#irAnimal')
        pg.wait_for_selector('#card [data-fauna="'+k+'"]',state='attached')
        assert pg.evaluate("!document.querySelector('#card').hidden&&!document.querySelector('#app').inert")
        pulsar(pg,'[data-fauna="'+k+'"]')
        pg.wait_for_selector('#fauna')
        pulsar(pg,'#finFauna')
        assert pg.evaluate("document.querySelector('#fauna').hidden")
        print('OK · Acceso a la función y vuelta al primer plano en móvil',k,flush=True)
        assert not err,err
    pg.close()
    b.close()
    print('OK · Galería sin peticiones externas ni errores de consola')
