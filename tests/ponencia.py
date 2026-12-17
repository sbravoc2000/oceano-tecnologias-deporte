"""Comprueba los seis avances del temporizador con reloj controlado y una ventana de 1920 × 1080."""
from humo import caso, url, ok, activar, texto
from base import abrir
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b=abrir(p)
    pg=caso(b,1920,1080)
    pg.goto(url+'#explorar')
    pg.wait_for_selector('#tank canvas')
    pg.evaluate("""()=>{
      const programar=window.setInterval, cancelar=window.clearInterval;
      window.setInterval=(fn,ms,...args)=>{
        if(ms!==30000)return programar(fn,ms,...args);
        window.paso=fn;return -7
      };
      window.clearInterval=id=>{if(id===-7)window.paso=null;else cancelar(id)}
    }""")
    pg.locator('#tareas [data-abrir=presentar]').click()
    pg.locator('#tresMin').click()
    for i in range(1,7):
        texto(pg,'#card',f'Escena {i} de 6')
        pg.evaluate('paso()')
    assert pg.evaluate("!window.paso && !__OC.TOUR.on && !document.body.classList.contains('pres')")
    ok('Temporizador de 30 s, seis avances y salida automática con reloj controlado')
    b.close()
