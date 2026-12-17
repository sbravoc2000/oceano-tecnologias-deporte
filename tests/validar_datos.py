"""Integridad estructural y trazabilidad. No evalúa la validez clínica."""
from pathlib import Path
from urllib.parse import urlparse
from collections import Counter
import argparse, csv, hashlib, json, re, sys
from datetime import date

root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'src'))
from data import build
from data_v7 import N10, BIB, EVID7, PATENTES
from data_v8 import N11

def digest(n):
    return hashlib.sha256(json.dumps(n,sort_keys=True,ensure_ascii=False).encode()).hexdigest()

def exigir(ok,msg):
    if not ok: raise ValueError(msg)

def verificar(area=None):
    d=json.loads((root/'datos/oceano_datos.json').read_text(encoding='utf-8'))
    exigir(d==build(),'El JSON no coincide con las fuentes. Regenera con build.py')
    base=json.loads((root/'tests/base_613.json').read_text(encoding='utf-8'))
    clases=('nodes','pulpos','evid')
    elementos={n['id']:n for clase in clases for n in d[clase]}
    exigir(len(elementos)==sum(len(d[k]) for k in clases),'Ids repetidos')
    for k in clases:
        actuales={n['id']:digest(n) for n in d[k]}
        for i,huella in base[k].items():
            exigir(i in actuales,'Se perdió '+i)
            exigir(huella==actuales[i],'Registro 6.13 modificado '+i)
    nodos={n['id']:n for n in d['nodes']}
    areas={a['id']:a for a in d['areas']}
    otros=set(n['id']for n in d['pulpos'])
    for n in elementos.values():
        i=n['id']
        exigir(type(n['year'])==int and -10000<=n['year']<=2026 and n['year']!=0 and n['ev']in 'ABC',i)
        if i in nodos:
            exigir(n['type']in ('pr','pt','p','h','n') and n['area'] in areas and n['ai'] in (0,1) and 0<=n['strand']<len(areas[n['area']]['strands']),i)
        if n['link']:
            u=urlparse(n['link'])
            exigir(u.scheme in ('http','https') and u.hostname and not re.search(r'\s',n['link']),i)
            if u.hostname=='doi.org':exigir(re.fullmatch(r'/10\.\d{4,9}/[^\s]+',u.path),i)
        for t in n.get('techs',[])+n.get('links',[]):exigir(t in nodos or t in otros,(i,t))
    for e in d['edges']:
        for k in ['src','dst']:exigir(e[k] in nodos or e[k] in otros,e)
        exigir(e['src']!=e['dst'] and e['note'].strip() and e['ev']in 'ABC',e)
    nuevos=set(nodos)-set(base['nodes'])
    ids8={n[0]for n in N11}
    exigir(nuevos=={n[0]for n in N10}|ids8 and not ids8&{n[0]for n in N10},'Ids nuevos no trazados')
    with (root/'datos/verificacion_v7.csv').open(encoding='utf-8-sig',newline='') as f:
        rows=list(csv.DictReader(f))
    with (root/'datos/verificacion_v8.csv').open(encoding='utf-8-sig',newline='') as f:
        rows8=list(csv.DictReader(f))
    exigir(len(rows)==len(nuevos-ids8) and {r['id'] for r in rows}==nuevos-ids8,'Faltan verificaciones o están duplicadas')
    exigir(len(rows8)==len(ids8) and {r['id'] for r in rows8}==ids8,'Faltan verificaciones 8.1.2 o están duplicadas')
    idsDoi={n[0] for n in BIB}
    exigir(len(idsDoi)==len(BIB)==len(set(n[1].casefold() for n in BIB)),'DOI duplicado')
    exigir(idsDoi=={i for i in nuevos-ids8 if nodos[i]['type']=='p'}|{e[0]for e in EVID7},'Cobertura incompleta de DOI')
    for i,doi,titulo,anio,_,url in BIB:
        exigir(elementos[i]['year']==anio and elementos[i]['link'].lower()=='https://doi.org/'+doi.lower() and titulo and url.startswith('https://pubmed.ncbi.nlm.nih.gov/'),i)
    previos={elementos[i]['link'].lower()for k in clases for i in base[k]}
    nombres=set()
    # 8.1.2: sin PubMed disponible, los artículos se trazan por DOI y los productos por la página del fabricante.
    dois7={n[1].casefold() for n in BIB}
    for r in rows8:
        i=r['id'];n=nodos[i]
        exigir(r['tipo']==n['type'] and r['nombre']==n['name'] and int(r['anio'])==n['year'] and r['fuente_url']==n['link'] and n['link'].startswith('https://') and r['como_se_verifico'] and date.fromisoformat(r['verificado_el']) and n['desc'].strip(),i)
        exigir(n['type'] in ('p','pr'),i)
        if n['type']=='p':
            doi=r['doi_o_patente']
            exigir(n['ev']=='B' and n['link'].lower()=='https://doi.org/'+doi.lower() and doi.casefold() not in dois7 and n['link'].lower() not in previos,i)
        else:
            exigir(n['ev']=='A' and not r['doi_o_patente'],i)
    for r in rows+rows8:
        i=r['id'];n=nodos[i]
        if area and n['area']!=area:continue
        exigir(n['name'].casefold() not in nombres and n['desc'].strip(),i)
        nombres.add(n['name'].casefold())
        exigir(r['tipo']==n['type'] and r['nombre']==n['name'] and int(r['anio'])==n['year'] and r['fuente_url']==n['link'] and n['link'].startswith('https://') and r['como_se_verifico'] and date.fromisoformat(r['verificado_el']),i)
        if n['type']=='pt':
            pt=PATENTES[i];doc=r['doi_o_patente']
            exigir(re.fullmatch(r'EP\d{7}B1',doc) and doc==pt['numero'] and pt['titular'] and int(pt['prioridad'][:4])==n['year'] and pt['concesion']>=pt['prioridad'] and n['link'].endswith(doc[:-2]+'NWB1/document.xml'),i)
        if n['type']=='p':
            exigir(n['link'].lower() not in previos and n['link'].lower().endswith(r['doi_o_patente'].lower()) and n['ev']=='B',i)
    if area:print(area,len(nombres),'nodos verificados')
    else:
        print(f"OK · {len(nodos)} tecnologías, {len(otros)} convergencias, {len(d['edges'])} conexiones con nota y {len(d['evid'])} documentos")
        print('6.13 ·',sum(len(base[k]) for k in clases),'registros conservados sin cambios')
        print('7.0 ·',len(rows),'registros verificados,',len(PATENTES),'patentes y',len(idsDoi),'DOI únicos')
        print('8.1.2 ·',len(rows8),'registros verificados por DOI o fuente del fabricante')
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--area')
    verificar(p.parse_args().area)
