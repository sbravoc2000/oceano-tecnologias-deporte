"""Ensayo de marcado en una figura sintética, una imagen PNG y vídeo local cuando hay ffmpeg."""
import tempfile, shutil, subprocess, csv
from pathlib import Path
from base import abrir,pagina,URL,ROOT
from playwright.sync_api import sync_playwright
with sync_playwright() as pw, tempfile.TemporaryDirectory() as td:
 b=abrir(pw,['--disable-webgl'])
 errors=[]
 for w,h in [(1440,920),(390,800)]:
  p=pagina(b,errors,w,h,reduced_motion='reduce',has_touch=w<500,is_mobile=w<500)
  p.on('pageerror',lambda e:print(e.stack))
  p.goto(URL+'#lab=comprender&id=kinovea')
  p.click('#medir81 summary')
  p.click('#muestra81')
  p.wait_for_selector('#luz81')
  c=p.locator('#luz81')
  def marcar():
   for a,d in [(135,216),(135,80),(279,190),(320,136)]:
    r=c.bounding_box()
    coord={'x':a*r['width']/560,'y':d*r['height']/342}
    (c.tap if w<500 else c.click)(position=coord)
   assert 'Inclinación' in p.inner_text('#aviso81')
  def read():
   with p.expect_download() as dl:p.click('#csv81')
   return next(csv.DictReader(open(dl.value.path())))
  img=c.screenshot()
  marcar()
  row=read()
  assert row['origen']=='ejemplo' and abs(float(row['angulo_grados'])-37)<2,row
  p.evaluate("document.querySelector('#toma81').scrollIntoView({block:'start'})")
  p.screenshot(path=ROOT/'capturas'/('81-medicion-'+str(w)+'.png'))
  p.click('#deshacer81')
  assert p.is_disabled('#csv81')
  p.click('#borrar81')
  assert 'Marca 1' in p.inner_text('#aviso81')
  p.set_input_files('#medio81',{'name':'prueba.png','mimeType':'image/png','buffer':img})
  p.wait_for_selector('#luz81')
  marcar()
  r=read()
  assert r['origen']=='imagen' and abs(float(r['angulo_grados'])-37)<2,r
  print(w,'· Ejemplo',row['angulo_grados'],'· PNG',r['angulo_grados'])
  p.click('#soltar81')
  assert p.is_hidden('#luz81')
  if shutil.which('ffmpeg') and w>500:
   file=Path(td)/'banco.webm'
   subprocess.run(['ffmpeg','-v','error','-f','lavfi','-i','color=blue:size=560x342:duration=1','-threads','1','-c:v','libvpx',str(file)],check=True)
   p.set_input_files('#medio81',file)
   p.wait_for_function("document.querySelector('#medir81 video').readyState>=2")
   p.click('#foto81')
   marcar()
   r=read()
   assert r['origen']=='video' and r['tiempo_s'],r
   print('WebM',r['angulo_grados'],'· Exportación de tiempo y ángulo')
  assert not errors,errors
  p.click('#l-nav [data-step="0"]')
  assert not p.locator('#luz81').count()
  p.close()
 b.close()
 print('OK · archivo local, ángulo, exportación, retirada y cambio de ficha.')

