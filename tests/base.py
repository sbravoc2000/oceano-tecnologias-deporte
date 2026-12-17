"""Cargar el HTML desde memoria, sin depender de un servidor ni de la red."""
import os, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
URL = "https://oceano.test/index.html?debug"
FLAGS = ['--enable-unsafe-swiftshader','--use-angle=swiftshader']
def abrir(p, flags=FLAGS):
    exe=os.getenv("CHROMIUM") or shutil.which("chromium")
    return p.chromium.launch(executable_path=exe, args=flags)
def pagina(b, errores, w=1366, h=768, **kwargs):
    page=b.new_page(viewport={'width':w,'height':h}, **kwargs)
    page.on("pageerror",lambda e:errores.append(str(e)))
    page.on("console",lambda m:errores.append(m.text) if m.type=='error' else None)
    def interceptar(r):
        if r.request.resource_type=='document':
            r.fulfill(path=ROOT/'index.html')
        else:
            errores.append('Petición externa '+r.request.url)
            r.abort()
    page.route('**/*',interceptar)
    page.set_default_timeout(18000)
    return page
