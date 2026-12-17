"""Medir densidad, movimiento y acceso a cada organismo desde el océano."""
from base import *
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=abrir(pw)
 err=[]
 for w,h in [(1366,768),(390,800),(320,660)]:
  p=pagina(b,err,w,h,reduced_motion='no-preference',has_touch=w<500,is_mobile=w<500)
  p.set_default_timeout(50000)
  p.on('pageerror',lambda e:print(e.stack))
  p.add_init_script("localStorage.setItem('oceano.nivel','4')")
  p.goto(URL+'&calidad=baja#explorar')
  p.wait_for_selector('#densidad81')
  def estado():
   return p.evaluate("""async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    const o=__OC,vis=el=>el.getBoundingClientRect().width>0,ok=el=>{let r=el.getBoundingClientRect();return el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))};
    return {n:o.N.filter(n=>n.shown).length,p:o.P.filter(p=>p.shown).length,e:o.EVD.filter(d=>d.shown).length,t:o.renderer.info.render.triangles,c:o.renderer.info.render.calls,ocultos:[...document.querySelectorAll('#vida81 button,#accion81 button,#nadar81 button')].filter(vis).filter(e=>!ok(e)).map(el=>el.innerText)} }""")
  p.wait_for_timeout(1000)
  print('Cámara inicial',p.evaluate("()=>[__OC.getCam().dist,__OC.N.filter(n=>n.pulse>0).length, __OC.N.filter(n=>n.shown).length, __OC.sel?.id]"))
  a=estado()
  p.screenshot(path=ROOT/'capturas'/('81-capa4-'+str(w)+'.png'))
  p.click('#densidad81')
  d=estado()
  print(w,a,d,flush=True)
  assert d['n']>a['n'] and a['t']<d['t'] and not a['ocultos'],(a,d)
  p.click('#densidad81')
  p.click('#bucear81')
  p.wait_for_selector('#nadar81')
  cam=lambda:p.evaluate("()=>{let {x,y,z}=__OC.getCam().tgt;return [x,y,z]}")
  antes=cam()
  p.keyboard.down('w')
  p.wait_for_function("p=>Math.abs(__OC.getCam().tgt.x-p[0])+Math.abs(__OC.getCam().tgt.z-p[2])>1",arg=antes)
  p.keyboard.up('w')
  p.click('#superficie81')
  if w==1366:
   for k in [0,1,2,5,6,7]:
    p.click('[data-ser="'+str(k)+'"]')
    if k==6:
     p.wait_for_selector('#card')
     p.wait_for_function('__OC.getCam().dist<35')
     p.keyboard.press('Escape')
    else:
     p.wait_for_selector('#lab8')
     print('guía',k,p.inner_text('#l-tit')[:60])
     p.click('#l-back')
  if w==390:
   for j in range(3):p.tap('#pag81')
   for k in [3,8]:
    p.tap('[data-ser="'+str(k)+'"]')
    p.wait_for_selector('#lab8')
    print('guía',k,p.inner_text('#l-tit')[:60])
    p.tap('#l-back')
  p.close()
  assert not err,err
 b.close()
 print('OK · detalle, restauración, nado, vuelo y ocho acciones de fauna.')

