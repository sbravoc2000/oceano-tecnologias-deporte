"""Probar el archivo final sin servidor y sin red."""
from base import abrir, ROOT
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys,json
args=[v for v in sys.argv[1:] if v!='--memoria']
destino=Path(args[0]).resolve() if args else ROOT/'index.html'
with sync_playwright() as pw:
 b=abrir(pw)
 p=b.new_page(viewport={'width':1400,'height':905},reduced_motion="reduce")
 p.set_default_timeout(50000)
 err=[]
 p.on('pageerror',lambda e:err.append(str(e)))
 p.on('request',lambda r:err.append(r.url[:77]) if r.url.startswith(('https:','http:')) else None)
 p.context.set_offline(True)
 origen='archivo local'
 if '--memoria' in sys.argv:
  origen='HTML en memoria'
  p.set_content(destino.read_text())
 else:
  p.goto(destino.as_uri())
 p.evaluate("document.fonts.ready")
 p.screenshot(path=ROOT/'capturas'/'81-portada.png',full_page=True)
 assert '8.1.0' in p.inner_text('#inicio')
 p.click('#directo81')
 p.click('#l-brief .primary')
 p.click('[data-etapa81="2"]')
 assert 'Nordic Angle' in p.inner_text('#contenido81')
 with p.expect_download() as dl:p.click('[data-file="json"]')
 assert json.loads(Path(dl.value.path()).read_text())['version']=='8.1'
 p.click('#l-back')
 p.click('#entrar')
 p.locator('[data-ser="6"]').click()
 p.click('#card [data-lab="1"]')
 p.click('#medir81 summary')
 p.click('#muestra81')
 p.wait_for_selector('#luz81')
 assert not err,err
 print('OK · '+origen+', red desactivada, portada, proyecto, descarga, océano, pulpo y figura de práctica.')
 b.close()

