"""Pruebas mediante clic y toque reales en la interfaz y descargas sin red."""
from base import ROOT, URL, abrir, pagina
from playwright.sync_api import sync_playwright
import sys,json
out=ROOT/'docs'/'ejemplo-isquiotibiales'
out.mkdir(exist_ok=True)
def snap(tag):
 p.wait_for_timeout(380)
 p.screenshot(path=ROOT/'capturas'/('81-'+tag+'.png'))
def check():
 assert not errs,errs
 assert not p.locator('#lab8[open]').count() or p.evaluate("document.querySelector('#lab8').scrollWidth<=document.querySelector('#lab8').clientWidth+1")
def descarga(fmt):
 with p.expect_download() as d:p.locator('[data-file="'+fmt+'"]').click()
 d.value.save_as(out/('isquiotibiales-8.1.'+fmt))
with sync_playwright() as pw:
 errs=[]
 if 'mapa' not in sys.argv:
  b=abrir(pw)
  p=pagina(b,errs,1440,920,reduced_motion='reduce')
  p.on('pageerror',lambda e:print(e.stack))
  p.goto(URL)
  p.click('#directo81')
  assert 'isquiotibiales' in p.input_value('#l-m') and p.input_value('#l-budget')=='100'
  snap('reto')
  p.click('#l-brief button.primary')
  p.wait_for_selector('.graf81')
  snap('pulpo')
  for i in range(8):
   p.click('[data-etapa81="'+str(i)+'"]')
   s=p.inner_text('#contenido81')
   print(i,s[:52])
   assert 'undefined' not in s and 'NaN' not in s
   if i==2:assert '37547835' in s
   if i==5:snap('prototipo')
   if i==7:assert 'TRL 2' in s
   check()
  for j in [1,2,0]:
   p.click('[data-design="'+str(j)+'"]')
   p.click('[data-etapa81="5"]')
   assert ['Marcado manual','Puntos automáticos','Sensor inercial'][j] in p.text_content('#contenido81')
  p.click('[data-etapa81="4"]');p.click('[data-cotizar81]')
  for v in p.locator('[data-cost]').all():v.fill('0')
  p.fill('[data-cost="0"]','100')
  assert 'Excede' in p.inner_text('#l-total')
  p.fill('[data-cost="0"]','99.99')
  assert 'Dentro' in p.inner_text('#l-total')
  p.fill('[data-cost="0"]','0')
  for j in [2,3]:p.fill('[data-cost="'+str(j)+'"]','')
  p.fill('#l-nota','Ejemplo de planificación. Suponemos que el móvil y el ordenador ya están disponibles. Falta cotizar el acceso a la referencia, soporte, personal y materiales. Definir el error máximo tolerable antes de iniciar el estudio.')
  p.click('#l-nav [data-step="4"]')
  assert 'Nordic Angle' in p.inner_text('#l-review') and 'asentimiento' in p.inner_text('#l-review')
  snap('tiburon')
  for fmt in ['json','md','html']:descarga(fmt)
  caso=json.loads((out/'isquiotibiales-8.1.json').read_text())
  assert caso['version']=='8.1' and 'TRL 2' in str(caso) and '37547835' in str(caso)
  assert '<svg' in (out/'isquiotibiales-8.1.html').read_text()
  print('OK · expediente, límite estricto, 8 etapas, referencias, tres configuraciones y crítica.')
  p.click('#l-nav [data-step="0"]')
  p.click('[data-atajo81="kistler"]')
  assert p.locator('.sim81 input').count()==3
  p.locator('.sim81 input').last.press('End')
  assert '+90 %' in p.text_content('.sim81')
  p.locator('.sim81 input').last.press('Home')
  assert '-90 %' in p.text_content('.sim81')
  p.locator('.sim81 input').last.press('ArrowRight')
  p.locator('.sim81 input').last.press('End')
  p.evaluate("document.querySelector('.sim81').scrollIntoView({block:'start'});document.querySelector('#lab8').scrollTop-=175")
  snap('plataforma')
  check()
  b.close()
 if 'lab' not in sys.argv:
  b=abrir(pw)
  for w,h in [(1440,900),(390,800)]:
   m=w<500
   p=pagina(b,errs,w,h,has_touch=m,is_mobile=m,reduced_motion='reduce')
   p.on('pageerror',lambda e:print(e.stack))
   p.set_default_timeout(40000)
   p.goto(URL+'&calidad=baja#explorar')
   p.wait_for_selector('[data-ser="6"]')
   suf='-movil' if m else ''
   tap=p.tap if m else p.click
   snap('oceano'+suf)
   tap('[data-ser="6"]')
   p.wait_for_selector('#card')
   assert 'Kinovea' in p.inner_text('#card')
   assert p.evaluate("__OC.byId.kinovea.g.children[0].material.wireframe===false")
   snap('kinovea'+suf)
   tap('#card [data-lab="1"]')
   p.wait_for_selector('[data-sim81="video"]')
   p.locator('.sim81 input').press('End')
   assert '83°' in p.text_content('.sim81')
   assert '32822710' in p.inner_text('#l-content')
   snap('angulo'+suf)
   check()
   tap('#l-back')
   p.keyboard.press('Escape')
   p.wait_for_selector('#card',state='hidden')
   p.wait_for_selector('[data-pulpo="kinovea"]')
   tap('[data-pulpo="kinovea"]')
   assert 'Kinovea' in p.inner_text('#card')
   p.keyboard.press('Escape')
   p.wait_for_selector('#card',state='hidden')
   p.wait_for_timeout(1800)
   xy=p.evaluate("__OC.scr(__OC.byId.kinovea.pos)")
   print(w,'cuerpo',xy)
   x,y=xy[:2]
   assert p.evaluate('([x,y])=>document.elementFromPoint(x,y).tagName',[x,y])=='CANVAS'
   (p.touchscreen.tap if m else p.mouse.click)(x,y)
   p.wait_for_selector('#card')
   p.wait_for_timeout(250)
   assert p.evaluate("__OC.sel.id==='kinovea' && !document.querySelector('#lab8').open")
   p.keyboard.press('Escape')
   tap('#sonda81')
   p.wait_for_selector('[data-zona81="1"]')
   p.wait_for_timeout(2500)
   snap('oportunidades'+suf)
   for i in (range(6) if not m else [5]):
    tap('[data-zona81="'+str(i)+'"]')
    p.wait_for_selector('#detalleZona81')
    assert 'Pista 0'+str(i+1) in p.text_content('#detalleZona81')
    if i==5:
     tap('[data-investigar81]')
     assert 'latinoamericanos' in p.input_value('#l-m')
    check()
    tap('#l-back')
   tap('#sonda81')
   tap('#bucear81')
   p.wait_for_selector('[data-nado=w]')
   tap('#superficie81')
   tap('[data-ser="7"]')
   p.wait_for_selector('#l-review')
   check()
   print('OK ·',w,'Kinovea, etiqueta, cuerpo, ángulo, mapa, transferencia de pregunta, nadar y tiburón')
   p.close()
  b.close()

