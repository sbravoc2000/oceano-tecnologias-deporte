"""Prueba de integración. Chromium sin red, con WebGL por software y con WebGL desactivado."""
from base import abrir, pagina, URL, ROOT
import json, sys
from playwright.sync_api import sync_playwright, expect

errores=[]
url=URL+"&calidad=baja"
datos=json.loads((ROOT/'datos/oceano_datos.json').read_text(encoding='utf-8'))
def caso(b,w=1366,h=768,**opt):
    pg=pagina(b,errores,w,h,reduced_motion="reduce",**opt)
    pg.set_default_timeout(60000)
    pg.on("pageerror",lambda e:print(e.stack,file=sys.stderr,flush=True))
    return pg

def ok(titulo):
    assert not errores, errores
    print("OK ·",titulo,flush=True)

def activar(pg,s):
    pg.locator(s).first.evaluate("b=>b.click()")

def ruta(pg,frag):
    pg.evaluate("k=>location.hash=k",frag)

def texto(pg,sel,t):
    expect(pg.locator(sel)).to_contain_text(t,timeout=45000)
    expect(pg.locator(sel)).to_be_visible(timeout=45000)

def cerrar(pg):
    if pg.locator("#card").is_visible():
        activar(pg,"#card .x")
    pg.wait_for_selector("#card",state="hidden")

def inicio(b):
    pg=caso(b)
    pg.goto(url)
    texto(pg,'#inicio','La profundidad es el tiempo')
    assert pg.locator('[data-elegir]').count()==5
    assert pg.evaluate("!window.__OC && !document.querySelector('#tank canvas')")
    pg.locator('#citar').click()
    texto(pg,'#cita','8.1.2')
    pg.keyboard.press('Escape')
    pg.locator('#omitir').check()
    pg.locator('[data-elegir=rio]').click()
    pg.locator('#entrar').click()
    texto(pg,'#pieMapa','Río del tiempo')
    pg.locator('#volver').click()
    activar(pg,'[data-ir=tour]')
    texto(pg,'#card','1 de 9')
    activar(pg,'#tmode')
    texto(pg,'#card','1 de 20')
    activar(pg,'#texit')
    activar(pg,'#volver')
    activar(pg,'[data-ir=presentar]')
    texto(pg,'#card','Escena 1 de 6')
    activar(pg,'#salirP')
    activar(pg,'#volver')
    activar(pg,'[data-ir=buscar]')
    pg.wait_for_selector('#q:focus')
    assert pg.evaluate("localStorage.getItem('oceano.inicio.visto')==='true'")
    pg.goto(url+'&segunda')
    pg.wait_for_selector('#tank canvas')
    assert pg.locator('#inicio').is_hidden()
    pg.close()
    ok('Portada antes del motor, cuatro accesos, cita, preferencia guardada y tours de 9 y 20 paradas')

def vistas(b):
    for k in ('oceano','rio','constelacion','arbol','matriz'):
        pg=caso(b)
        pg.goto(url+'#mascara='+k)
        pg.wait_for_function("k=>window.__OC?.mostrar()===k",arg=k)
        if k=='oceano':
            pg.wait_for_selector('#tank canvas')
        else:
            pg.wait_for_selector('#grafica [data-celda]' if k=='matriz' else '#grafica [data-n]')
            if k in ('rio','constelacion'):
                assert pg.locator('.punto').count()==len(datos['nodes'])
            if k=='matriz':
                assert pg.evaluate("Array.from(document.querySelectorAll('[data-celda]')).reduce((a,b)=>a+parseInt(b.firstChild.data),0)")==len(datos['nodes'])
                activar(pg,'#grafica [data-celda]')
                pg.wait_for_selector('#lista button')
        pg.close()
    ok('Cinco enlaces #mascara, recuentos del río, la red y la matriz, desglose de celdas')
    pg=caso(b)
    pg.goto(url+'#explorar')
    pg.wait_for_selector('#tank canvas')
    pg.keyboard.press('/')
    pg.locator('#q').fill('Villarreal')
    pg.locator('#sugerencias [data-irn=villarreal]').click()
    texto(pg,'#card','1919')
    for k in ('rio','arbol','matriz','constelacion','oceano'):
        pg.select_option('#mascara',k)
        pg.wait_for_function("k=>__OC.mostrar()===k&&__OC.sel?.id==='villarreal'&&document.querySelector('#q').value==='Villarreal'",arg=k)
        if k!='oceano': pg.wait_for_selector('#grafica .activo',state='attached')
    activar(pg,'#atras')
    pg.wait_for_function("__OC.mostrar()==='constelacion'")
    activar(pg,'#adelante')
    pg.wait_for_function("__OC.mostrar()==='oceano'")
    activar(pg,'#compararFicha')
    pg.select_option('#par1','pm20647944')
    texto(pg,'.par','Optojump')
    pg.keyboard.press('Escape')
    activar(pg,'#verRama')
    pg.wait_for_selector('#rama')
    assert pg.locator('#rama').input_value()!=''
    activar(pg,'#card [data-id]')
    assert pg.evaluate("__OC.sel.id!=='villarreal'")
    cerrar(pg)
    activar(pg,'#reset')
    pg.keyboard.press('?')
    texto(pg,'#utilidad','Controles y atajos')
    pg.keyboard.press('Escape')
    for k in ('claro','alto','proyector','oscuro'):
        pg.select_option('#tema',k)
        assert pg.evaluate("document.body.dataset.tema")==k
    pg.close()
    ok('#explorar, búsqueda compartida, historial, comparación, linaje, teclado y cuatro temas')

def enlaces(b):
    pg=caso(b,1920,1080)
    pg.goto(url+'#nodo=villarreal')
    texto(pg,'#card','1919')
    activar(pg,'#card [data-share]')
    pg.wait_for_selector('.qr svg')
    cerrar(pg)
    ruta(pg,'ev=vandyk2019')
    pg.wait_for_function("__OC.selEv?.id==='vandyk2019'")
    texto(pg,'#card','2019')
    cerrar(pg)
    for k,t in [('serpiente','Lo que hace avanzar'),('mocap','Calamar del mocap'),('andes','ruta andina'),('calc','Calculadora de Villarreal'),('recolector','PUL-2026-001')]:
        ruta(pg,k)
        texto(pg,'#card',t)
        if k=='calc':
            activar(pg,'#cex')
            texto(pg,'#cnote','Villarreal')
        if k=='serpiente': assert pg.locator('#card [data-ev]').count()==len(datos['evid'])
        if k=='recolector':
            activar(pg,'[data-inv="PUL-2026-001"]')
            texto(pg,'#card','Hipótesis de diseño')
        cerrar(pg)
    ruta(pg,'cima')
    pg.wait_for_function("__OC.getCam().tgt.y===32 && __OC.FO.shown")
    ruta(pg,'catalogo')
    texto(pg,'#cat','Catálogo')
    pg.locator('#filtroCat').fill('Villarreal')
    pg.locator('[data-cid=villarreal]').click()
    texto(pg,'#cat','1919')
    pg.keyboard.press('Escape')
    for vista in ('mide','prop','ctx','tipo'):
        ruta(pg,'vista='+vista)
        pg.wait_for_function("v=>document.querySelector('#viewsel').value===v",arg=vista)
    ruta(pg,'escena=2')
    texto(pg,'#card','Escena 2 de 6')
    pg.keyboard.press('PageUp')
    texto(pg,'#card','Escena 1 de 6')
    for i in range(2,7):
        pg.keyboard.press('ArrowRight')
        texto(pg,'#card',f'Escena {i} de 6')
    pg.keyboard.press('Escape')
    assert pg.evaluate("!document.body.classList.contains('pres')")
    pg.close()
    ok('Once familias de enlaces heredadas, QR, catálogo, calculadora y seis escenas a 1920 × 1080')

# Solo se centra la cámara mediante la interfaz de depuración. El clic o toque es real.
def seleccionar(pg,clave,movil):
    cerrar(pg)
    pos=pg.evaluate("""async k=>{
      const o=__OC,c=o.getCam();
      const obj=({nodo:o.byId.villarreal,escama:o.EVD[52],perla:o.PEARLS[0],dorado:o.P[0]})[k]||o[k];
      if(!(obj.shown||obj.g?.visible))throw Error('Oculto '+k);
      c.tgt.copy(obj.pos);c.dist=55;
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const [x,y]=o.scr(obj.pos);
      const e=document.elementFromPoint(x,y);
      if(e.tagName!=='CANVAS')throw Error(k+' interceptado por '+e.outerHTML.slice(0,110));
      return [x,y]
    }""",clave)
    if movil: pg.touchscreen.tap(*pos)
    else: pg.mouse.click(*pos)
    pg.wait_for_selector('#card')
    if clave=='dorado':
        assert pg.evaluate("__OC.sel===__OC.P[0]"),pg.inner_text('#card')[:130]
    else:
        esperado={'nodo':'Villarreal','escama':datos['evid'][52]['name'],'perla':'PUL-2026-001',
          'FO':'Lo más nuevo','CO':'Pulpo con consigna','RC':'Pulpo recolector','AO':'Pulpo autómata'}[clave]
        assert esperado in pg.inner_text('#card'),(clave,pg.inner_text('#card')[:120])

def mapa(b,movil):
    pg=caso(b,390,800,has_touch=True,is_mobile=True) if movil else caso(b)
    pg.goto(url+'#cima')
    pg.wait_for_function('window.__OC?.FO.shown && __OC.EVD[52].shown && __OC.PEARLS.length>0')
    if movil:
        pg.locator('#menubtn').tap()
        pg.locator('#movil [data-abrir=inventar]').tap()
        texto(pg,'#panel','Pulpo con consigna')
        pg.locator('#plegar').tap()
    for clave in ('nodo','escama','perla','dorado','FO','AO','CO','RC'):
        seleccionar(pg,clave,movil)
    cerrar(pg)
    if movil:
        for k in ('arbol','matriz','rio','constelacion','oceano'):
            pg.select_option('#mascara',k)
            if k!='oceano': pg.wait_for_selector('#grafica [data-celda]' if k=='matriz' else '#grafica [data-n]')
            assert pg.evaluate("document.documentElement.scrollWidth<=innerWidth")
    pg.close()
    ok(('Toques y menú a 390 × 800' if movil else 'Clics a 1366 × 768')+' · nodo, escama, perla y cinco tipos de pulpo')

def registro(b):
    pg=caso(b)
    pg.add_init_script("""()=>{
       window.servicios=[];
       window.claude={use(k){servicios.push(k);if(k==='db')return {
       collection(c){servicios.push(c);return {onSnapshot(f){f({metadata:{fromCache:false},docs:[]})}}}}}};
       localStorage.setItem('oceano.nivel','4');
       const registros=Array.from({length:14},(_,i)=>({codigo:'PRUEBA-'+i,titulo:'Solo prueba '+i,trl:i%9+1,
         nodos:[{id:i<2?'villarreal':'ep'+(1000000+i)}]}));
       localStorage.setItem('oceano.inventos.v1',JSON.stringify(registros))
    }""".replace("()=>{","(()=>{",1)+")()")
    pg.goto(url+'#recolector')
    texto(pg,'#reclist','PUL-2026-001')
    pg.wait_for_function("servicios.includes('inventos') && __OC.REC.length===15")
    data=pg.evaluate("""()=>{let o=__OC; const muestras=o.N.filter(n=>n.ev==='A');
      for(const r of o.REC){if(!r.k.startsWith('PRUEBA-'))continue;
        const i=+r.k.split('-')[1],j=i<2?0:i;
        r.inv.nodos=[{id:muestras[j].id},{id:muestras[j+17].id},{id:o.EVD[j].id}];
      }
      o.rankAll();return {d:o.RCL.cnt,dup:o.REC.filter(e=>e.dupOf).length,
        puntos:o.REC.map(e=>e.score),n:o.REC.length}
    }""")
    assert data['dup']>=1 and data['d']['av']<=3 and data['d']['ma']<=6 and data['n']==15,data
    assert all(0<=x<=100 for x in data['puntos']) and sum(data['d'].values())==15
    activar(pg,'[data-inv="PUL-2026-001"]')
    texto(pg,'#card','Hipótesis de diseño')
    pg.close()
    ok('Registro local y conexión simulada a inventos, PUL-2026-001, 15 casos con duplicado · '+str(data['d']))

def sin_webgl(p):
    b=abrir(p,['--disable-webgl'])
    pg=caso(b)
    pg.goto(url)
    texto(pg,'#cat',str(len(datos['nodes']))+' tecnologías')
    assert pg.evaluate("document.body.classList.contains('nogl')")
    pg.locator('#filtroCat').fill('Villarreal')
    pg.locator('[data-cid=villarreal]').click()
    texto(pg,'#cat','1919')
    pg.close()
    b.close()
    ok('Sin WebGL, catálogo automático con búsqueda y apertura de ficha')

if __name__=='__main__':
    with sync_playwright() as p:
        b=abrir(p)
        casos={'inicio':inicio,'vistas':vistas,'enlaces':enlaces,'mapa':lambda b:mapa(b,False),
               'movil':lambda b:mapa(b,True),'registro':registro,'catalogo':lambda b:sin_webgl(p)}
        for k in sys.argv[1:] or casos: casos[k](b)
        b.close()
        ok('Sin errores de JavaScript o consola ni peticiones externas')

