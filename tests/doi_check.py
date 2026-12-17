"""Contraste bibliográfico en Crossref. Sin argumentos, consulta de nuevo todos los DOI."""
import csv, json, re, sys, time, html, unicodedata, argparse
from urllib.request import urlopen, Request
from urllib.parse import urlencode
from urllib.error import HTTPError
from pathlib import Path
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[1]
CAMPOS = 'DOI,title,author,issued,published-print,published-online,container-title,volume,issue,page,article-number,type'

def clave(t):
    t = re.sub(r'<[^>]*>', '', html.unescape(t))
    return ''.join(c for c in unicodedata.normalize('NFKD',t.casefold()) if c.isalnum())

def anios(m):
    return {m[k]['date-parts'][0][0] for k in ('issued','published-print','published-online') if m.get(k,{}).get('date-parts',[[]])[0]}

def consulta(dois):
    """El filtro OR de Crossref permite cotejar un lote sin lanzar solicitudes paralelas."""
    for i in range(0,len(dois),32):
        bloque=dois[i:i+32]
        params={'filter':','.join('doi:'+d for d in bloque), 'rows':len(bloque),'select':CAMPOS}
        url='https://api.crossref.org/works?'+urlencode(params)
        for j in range(3):
            inicio=time.monotonic()
            try:
                req=Request(url,headers={'User-Agent':'OceanoDeTecnologias/7.0 (bibliographic verification)'})
                with urlopen(req,timeout=40) as r:
                    datos=json.load(r)['message']['items']
                for m in datos:
                    m['consultado']=datetime.now(timezone.utc).date().isoformat()
                    yield m
                break
            except (OSError,ValueError,KeyError) as e:
                pausa=2**(j+1)
                if isinstance(e,HTTPError) and e.code==429:
                    pausa=max(pausa,int(e.headers.get('Retry-After','30')))
                if j==2: print('Error de consulta', str(e),bloque,file=sys.stderr)
                time.sleep(pausa)
            finally:
                time.sleep(max(0,1.1-(time.monotonic()-inicio)))

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--cache',type=Path,help='Usar registros originales descargados de Crossref, sin repetir las consultas')
    p.add_argument('--area',help='Comprobar una sola tanda sin sustituir el CSV global')
    args=p.parse_args()
    sys.path.insert(0,str(ROOT/'src'))
    from data_v7 import BIB
    rows=[r for r in BIB if not args.area or r[4]==args.area]
    fuentes=json.loads(args.cache.read_text()) if args.cache else {m['DOI'].lower():m for m in consulta([r[1] for r in rows])}
    salida=[]
    for ident,doi,titulo,anio,area,pm in rows:
        m=fuentes.get(doi.lower(),{})
        nombre=m.get('title',[''])[0]
        ok=(clave(nombre)==clave(titulo) and anio in anios(m) and m.get('DOI','').lower()==doi.lower())
        salida.append([ident,doi,area,anio,titulo,nombre,'|'.join(map(str,sorted(anios(m)))),m.get('consultado',''),pm,'OK' if ok else 'REVISAR'])
    if not args.area:
        with (ROOT/'datos/doi_check_v7.csv').open('w',encoding='utf-8-sig',newline='') as f:
            w=csv.writer(f)
            w.writerow(['id','doi','area','anio','titulo_pubmed','titulo_crossref','anios_crossref','consultado_utc','url_pubmed','resultado'])
            w.writerows(salida)
    errores=[r[1] for r in salida if r[-1]!='OK']
    print('Crossref' + (' (descarga conservada)' if args.cache else ' (en línea)'),args.area or 'total','·',len(rows)-len(errores),'de',len(rows),'DOI con título y año coincidentes ·',len(errores),'incidencias')
    if errores: sys.exit(', '.join(errores))
if __name__=='__main__': main()
