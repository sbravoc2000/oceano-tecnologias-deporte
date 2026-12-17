"""Genera capturas PNG del HTML listo para distribuir, sin cargar recursos de la red."""
import sys
from base import ROOT, URL, abrir, pagina
from playwright.sync_api import sync_playwright

plan=[
 ('portada','',1440,900),
 ('celular-portada','',390,800),
 ('portada-laptop','',1366,768),
 ('vista-general','explorar',1440,900),
 ('constelacion','mascara=constelacion',1440,900),
 ('rio','mascara=rio',1440,900),
 ('arbol','mascara=arbol',1440,900),
 ('matriz','mascara=matriz',1440,900),
 ('cima-2024-2026','cima',1440,900),
 ('modo-ponencia','escena=2',1920,1080),
 ('celular','explorar',390,800),
 ('celular-menu','mascara=rio',390,800),
 ('comparacion','nodo=villarreal',1440,900),
 ('catalogo-sin-3d','catalogo',1440,900),
]
with sync_playwright() as p:
    b=abrir(p)
    for nombre,frag,w,h in plan:
        if sys.argv[1:] and nombre not in sys.argv[1:]:continue
        if nombre=='catalogo-sin-3d':
            b.close()
            b=abrir(p,['--disable-webgl'])
        err=[]
        pg=pagina(b,err,w,h,reduced_motion='reduce',is_mobile=w==390,has_touch=w==390)
        pg.set_default_timeout(90000)
        pg.goto(URL+('#'+frag if frag else ''))
        pg.evaluate('document.fonts.ready')
        if nombre=='catalogo-sin-3d':
            pg.wait_for_selector('#filtroCat')
            pg.locator('#cat [data-tab="e"]').click()
        if nombre=='celular-menu':
            pg.wait_for_selector('#grafica .punto',state='attached')
            pg.locator('#menubtn').tap()
        if nombre=='comparacion':
            pg.wait_for_selector('#compararFicha')
            pg.evaluate("document.querySelector('#compararFicha').click()")
            pg.select_option('#par1','pm20647944')
        if nombre=='modo-ponencia':
            pg.wait_for_selector('#tnext')
        pg.wait_for_timeout(1000)
        pg.screenshot(path=ROOT/'capturas'/(nombre+'.png'),animations='disabled')
        assert not err,err
        print(nombre,pg.evaluate("[innerWidth,innerHeight,document.documentElement.scrollWidth]"),flush=True)
        pg.close()
    b.close()
