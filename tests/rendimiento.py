"""Medición con ?fps y ventana externa requestAnimationFrame de 6,5 segundos.
Se puede indicar la raíz de otra versión. Se sirve desde la memoria del navegador.
"""
from base import abrir, ROOT
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
from pathlib import Path
import argparse
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('raiz',nargs='?',type=Path,default=ROOT)
parser.add_argument('--capa',choices=[1,2,3,4],type=int,default=1)
args=parser.parse_args()
raiz=args.raiz.resolve()
def servir(r):
    u=urlparse(r.request.url)
    f=(raiz/u.path.lstrip('/')).resolve()
    if u.hostname=='oceano.test' and raiz in f.parents and f.is_file():r.fulfill(path=f)
    else:r.abort()

with sync_playwright() as p:
    b=abrir(p)
    print('Chromium',b.version,'· SwiftShader · capa',args.capa,'· HTML', (raiz/'index.html').stat().st_size,'bytes')
    for w,h in [(1366,768),(390,800)]:
        pg=b.new_page(viewport={'width':w,'height':h})
        pg.set_default_timeout(90000)
        pg.route('**/*',servir)
        pg.add_init_script("localStorage.setItem('oceano.tour.visto','true');localStorage.setItem('oceano.nivel','"+str(args.capa)+"')")
        pg.goto('https://oceano.test/index.html?fps&debug#explorar',wait_until='domcontentloaded')
        t=pg.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd")
        res=pg.evaluate("""()=>new Promise(r=>{
          let s,frames=0;
          function f(t){if(!frames)s=t;frames++;
            if(t-s>6500)r([(frames-1)*1000/(t-s),document.getElementById('fps').textContent]);
            else requestAnimationFrame(f)
          }
          requestAnimationFrame(f)
        })""")
        print(f'{w} × {h} · DOM {t:.0f} ms · {res[0]:.1f} fps · indicador {res[1]}',flush=True)
        pg.close()
    b.close()
