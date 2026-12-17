"""Comprueba que la animación de la galería avanza y respeta la pausa."""
from base import abrir, pagina, URL
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b=abrir(p)
    errores=[]
    pg=pagina(b,errores,970,650,reduced_motion="no-preference")
    pg.set_default_timeout(90000)
    pg.goto(URL+'#fauna=delfin')
    pg.wait_for_selector('#giro')
    pg.evaluate("""()=>{
      const motor=__OC.renderer,dibujar=motor.render.bind(motor);
      window.tomas=[];
      motor.render=(escena,camara)=>{
        const figura=escena.children.find(m=>m.material?.uniforms?.tiempo);
        if(figura)tomas.push([figura.name,figura.material.uniforms.tiempo.value]);
        dibujar(escena,camara)
      }
    }""")
    for nombre in ['delfin','calamar','frontera']:
        pg.wait_for_function("nombre=>tomas.filter(t=>t[0]===nombre).length>=3",arg=nombre)
        tiempos=pg.evaluate("n=>tomas.filter(t=>t[0]===n).map(t=>t[1])",nombre)
        assert tiempos[-1]>tiempos[0]
        pg.locator('#pausaFauna').click()
        pg.evaluate("document.querySelector('#masFauna').click()")
        pg.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))")
        ultimo=pg.evaluate("tomas.at(-1)[1]")
        pg.evaluate("document.querySelector('#menosFauna').click()")
        pg.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r())))")
        assert pg.evaluate("tomas.at(-1)[1]")==ultimo
        print("OK · Movimiento, pausa y cambio de escala",nombre,flush=True)
        pg.locator('#pausaFauna').click()
        pg.keyboard.press('ArrowRight')
    assert not errores,errores
    b.close()
