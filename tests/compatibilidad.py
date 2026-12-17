from base import *
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=abrir(p)
    errores=[]
    pg=pagina(b,errores)
    pg.goto(URL+'#nodo=villarreal')
    pg.wait_for_selector('#card [data-calc]')
    pg.locator('[data-share]').first.click()
    pg.wait_for_selector('.qr :first-child')
    pg.keyboard.press('Escape')
    pg.evaluate("location.hash='catalogo'")
    pg.wait_for_selector('#cat:not([hidden])')
    pg.keyboard.press('Escape')
    pg.evaluate("location.hash='recolector'")
    pg.wait_for_function("document.querySelector('#card').innerText.includes('PUL-2026-001')")
    assert not errores, errores
    b.close()
    print('OK · WebGL, Villarreal, QR, catálogo y recolector con PUL-2026-001 sin red')
