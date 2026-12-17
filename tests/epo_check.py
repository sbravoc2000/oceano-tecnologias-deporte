"""Cotejo adicional de publicaciones europeas B1. Consulta el servidor oficial salvo con --cache."""
import argparse, csv, hashlib, sys, time
from pathlib import Path
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'src'))
from data_v7 import PATENTES, N10

def revisar(datos,p):
    r=ET.fromstring(datos)
    assert r.get('kind')=='B1'
    assert p['numero']=='EP'+r.findtext('.//B110')+'B1'=='EP'+r.get('doc-number')+'B1'
    assert r.get('date-publ')==p['concesion'].replace('-','')==r.findtext('.//B140/date')
    assert min(x.text for x in r.findall('.//B320/date'))==p['prioridad'].replace('-','')
    assert ' / '.join(x.text for x in r.findall('.//B731/snm'))==p['titular']
    t=list(r.find('.//B540'))
    assert any(a.tag=='B541' and a.text=='en' and b.tag=='B542' and b.text==p['titulo'] for a,b in zip(t,t[1:]))
    return ' / '.join(x.text for x in r.findall('.//B721/snm'))

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--cache',type=Path,help='Carpeta con los XML descargados como patents_EPxxxxxxxNWB1_document.xml')
    cli.add_argument('--csv',action='store_true',help='Guardar una tabla de cotejo con las huellas de los XML')
    args=cli.parse_args()
    filas=[]
    for n in N10:
        if n[5]!='pt':continue
        i,url=n[0],n[-1]
        p=PATENTES[i]
        if args.cache:
            raw=(args.cache/('patents_'+p['numero'][:-2]+'NWB1_document.xml')).read_bytes()
        else:
            time.sleep(1.25)
            with urlopen(Request(url,headers={'User-Agent':'OceanoDeTecnologias/7.0'}),timeout=40) as r:
                raw=r.read()
        try:
            inv=revisar(raw,p)
            assert inv and p['titular'] in n[-2]
        except Exception as e:
            raise ValueError('Revisar '+i+' '+url) from e
        filas.append([i,p['numero'],p['prioridad'],p['concesion'],p['titulo'],inv,p['titular'],url,hashlib.sha256(raw).hexdigest()])
    if not filas or len(filas)!=len(PATENTES):raise ValueError('Cobertura incompleta')
    if args.csv:
        with (ROOT/'datos/patentes_v7.csv').open('w',encoding='utf-8-sig',newline='') as f:
            w=csv.writer(f)
            w.writerow(['id','numero','primera_prioridad','publicacion_B1','titulo_ingles','inventores','titular_B1','fuente_url','sha256_xml'])
            w.writerows(filas)
    print('EPO ·',len(filas),'publicaciones B1 comprobadas en XML', '(descarga conservada)' if args.cache else '(en línea)')
if __name__=='__main__':main()
