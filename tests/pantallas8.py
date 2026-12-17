"""Comprobar el espacio de lectura. AXE_CORE puede indicar la ruta local a axe.min.js."""
from base import *
from playwright.sync_api import sync_playwright
import sys,os
screens="--capturas" in sys.argv
axe=os.getenv('AXE_CORE')
with sync_playwright() as p:
 b=abrir(p)
 err=[]
 for w,h in [(1440,900),(390,830),(1366,768),(320,660),(768,1024),(1024,728)]:
  pg=pagina(b,err,w,h,reduced_motion='reduce')
  pg.set_default_timeout(60000)
  pg.on("pageerror",lambda e:print("ERROR",e.stack,flush=True))
  pg.goto(URL)
  pg.evaluate("document.fonts.ready")
  if axe and w==1440:pg.add_script_tag(path=axe)
  def snap(k):
   m=pg.evaluate("""()=>{
   let p=document.querySelector('#lab8[open]')||document.querySelector('#inicio'),r=p.querySelector('#l-content')||p.querySelector('.portada');
   return [r.scrollWidth-r.clientWidth,p.scrollHeight-p.clientHeight,Math.round(p.querySelector('h2,h1')?.getBoundingClientRect().width||0),[...r.querySelectorAll('button,svg,input,textarea,select')].filter(x=>x.getBoundingClientRect().right>innerWidth+3).map(e=>e.id||e.className||e.tagName).slice(0,6)]
   }""")
   if k=='comprender':
    assert pg.locator('.lblock.l-grid').bounding_box()['x']>=w*.04
   print(w,k,m,flush=True)
   assert not m[0] and not m[3],m
   if axe and w==1440:
    out=pg.evaluate("""async()=>{const r=await axe.run({runOnly:{type:'rule',values:['color-contrast','button-name','label','aria-allowed-attr','aria-valid-attr-value','aria-required-attr','nested-interactive','scrollable-region-focusable','image-alt','link-name','duplicate-id-aria']}});return r.violations.map(v=>[v.id,v.nodes.length,v.nodes.slice(0,3).map(n=>[n.target,n.failureSummary])])}""")
    assert not out,out
   if screens and (w in [390,1440] or (w in [1366,768] and k=='inicio')):
    pg.wait_for_timeout(160);pg.screenshot(path=ROOT/'capturas'/('v8-'+str(w)+'-'+k+'.png'),animations='disabled')
  def click(sel):pg.locator(sel).first.evaluate("e=>e.click()")
  snap("inicio")
  click('#l-home');snap("explorar")
  for n,k in enumerate(['comprender','conectar','inventar','validar','conversar'],1):
   click('[data-step="'+str(n)+'"]');snap(k)
   if k=='inventar':click('#l-brief .primary');snap('propuestas')
   if k=='validar':click('[data-validation="1"]');click('[data-sample]');snap("pares")
   if k=='conversar':
    click('[data-prompt="0"]');snap("respuesta")
  pg.close()
 assert not err,err
 print('OK · 60 combinaciones de pantalla y vista. Sin desbordamiento lateral ni errores de consola.')
 b.close()
