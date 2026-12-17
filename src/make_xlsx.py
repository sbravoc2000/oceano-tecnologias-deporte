from openpyxl import Workbook
from openpyxl.styles import Font, Border, Side, Alignment, PatternFill
from openpyxl.utils import get_column_letter
from data import build

d = build()
A = {a['id']: a for a in d['areas']}
F = 'Arial'
thin = Side(style='thin', color='808080')
thick = Side(style='medium', color='000000')
hdr_font = Font(name=F, bold=True, size=10)
body = Font(name=F, size=10)
link_font = Font(name=F, size=10, color='0563C1', underline='single')
wrap = Alignment(wrap_text=True, vertical='top')


def table(ws, headers, rows, widths, link_col=None):
    ws.append(headers)
    for c in range(1, len(headers) + 1):
        cell = ws.cell(row=1, column=c)
        cell.font = hdr_font
        cell.alignment = Alignment(wrap_text=True, vertical='bottom')
        cell.border = Border(top=thick, bottom=thin)
    for r in rows:
        ws.append(r)
    last = ws.max_row
    for row in ws.iter_rows(min_row=2, max_row=last):
        for cell in row:
            cell.font = body
            cell.alignment = wrap
    for c in range(1, len(headers) + 1):
        ws.cell(row=last, column=c).border = Border(bottom=thick)
        ws.column_dimensions[get_column_letter(c)].width = widths[c - 1]
    if link_col:
        for r in range(2, last + 1):
            cell = ws.cell(row=r, column=link_col)
            if cell.value:
                cell.hyperlink = cell.value
                cell.font = link_font
    ws.freeze_panes = 'A2'
    ws.auto_filter.ref = f'A1:{get_column_letter(len(headers))}{last}'
    return last


wb = Workbook()
# ---------- Léeme
ws = wb.active
ws.title = 'Léeme'
lines = [
    ('Océano de tecnologías del deporte: base de datos de nodos y conexiones', True),
    (f"Versión 8.1.1 · diciembre de 2026 · {len(d['nodes'])} tecnologías, {len(d['pulpos'])} convergencias, {len(d['edges'])} relaciones y {len(d['evid'])} documentos.", False),
    ('', False),
    ('Verificación de la fuente · la eficacia científica se evalúa por separado', True),
    ('A · Fuente primaria o institucional consultada. Las nuevas patentes se ordenan por primera prioridad y se enlazan a su publicación europea B1.', False),
    ('B · Fuente referenciada. En los artículos nuevos se cotejaron título, DOI y año en PubMed y Crossref.', False),
    ('C · Fecha o atribución aproximada. Requiere comprobación antes de publicar.', False),
    ('', False),
    ('Tipos de conexión', True),
    ('Evolución · orden temporal dentro del mismo linaje. La relación temática por sí sola no prueba una influencia histórica.', False),
    ('Convergencia · una tecnología que integra varias áreas (pulpo).', False),
    ('Impulso IA · un avance de la IA que hace posible una tecnología de otra área.', False),
    ('Transferencia · una tecnología o idea que pasa de un área a otra.', False),
    ('Regulación · una innovación que provoca una norma o política.', False),
    ('Habilita · la tecnología base (sensor, electrónica, señal o IA) que hace posible otra; generada por reglas de componente y listada para revisión en datos/conexiones_habilitantes.csv.', False),
    ('', False),
    ('Hojas', True),
    ('Nodos · tecnologías y pulpos. El país indica el primer titular de una patente, la población estudiada o la sede de un acontecimiento cuando se conoce.', False),
    ('Conexiones · lista de aristas origen → destino.', False),
    ('IA por área · las fórmulas cuentan las filas generadas. El total incluye las convergencias, que se muestran en una fila aparte.', False),
    ('Clasificaciones · cada tecnología del deporte clasificada por qué mide, para qué sirve y dónde se usa (propuesta por reglas, para revisar).', False),
    ('Evidencia en el deporte · las escamas de la serpiente marina: posicionamientos, consensos y metaanálisis sobre lo que avanza en el deporte, con las tecnologías que lo aplican o lo miden.', False),
    ('', False),
    ('Cómo ampliar la base', True),
    ('Registra cada alta con un identificador único, una fuente y su grado de verificación. Genera la hoja desde las fuentes del repositorio.', False),
    ('Para actualizar el atlas, modifica los módulos de datos y ejecuta python3 build.py --xlsx.', False),
]
for i, (t, b) in enumerate(lines, 1):
    c = ws.cell(row=i, column=1, value=t)
    c.font = Font(name=F, size=12 if i == 1 else 10, bold=b)
    c.alignment = Alignment(wrap_text=True, vertical='top')
ws.column_dimensions['A'].width = 120

# ---------- Nodos
ws = wb.create_sheet('Nodos')
rows = []
for n in d['nodes']:
    a = A[n['area']]
    rows.append([n['id'], n['name'], n['year'], 'Sí' if n['approx'] else 'No', a['name'],
                 a['strands'][n['strand']], d['types'][n['type']], n['ev'], 'Sí' if n['ai'] else 'No',
                 n['peso'], n['desc'], n['ref'], n['link'] or None, n.get('pais'), n.get('patente',{}).get('numero'), n.get('patente',{}).get('titular'), n.get('patente',{}).get('prioridad')])
for p in d['pulpos']:
    rows.append([p['id'], p['name'], p['year'], 'Sí' if p['approx'] else 'No', 'Convergencia (pulpo)',
                 'Integra: ' + ', '.join(p['links']), 'Producto', p['ev'], 'Sí' if p['ai'] else 'No',
                 2, p['desc'], p['ref'], p['link'] or None])
rows.sort(key=lambda r: (r[2], r[0]))
hdr = ['ID', 'Nombre', 'Año (negativo = a. C.)', 'Fecha aproximada', 'Área', 'Linaje', 'Tipo',
       'Evidencia', 'Usa IA', 'Peso visual (1-3)', 'Descripción', 'Referencia', 'Enlace', 'País documentado', 'Patente', 'Titular en la concesión', 'Prioridad']
last_n = table(ws, hdr, rows, [13, 38, 11, 10, 26, 28, 14, 10, 8, 10, 60, 68, 50, 18, 19, 35, 15], link_col=13)
for r in range(2, last_n + 1):
    ws.cell(row=r, column=3).number_format = '0'
    for c in (3, 4, 8, 9, 10):
        ws.cell(row=r, column=c).alignment = Alignment(horizontal='right' if c in (3, 10) else 'center', vertical='top')

# ---------- Conexiones
ws = wb.create_sheet('Conexiones')
names = {n['id']: n['name'] for n in d['nodes']} | {p['id']: p['name'] for p in d['pulpos']}
erows = [[e['src'], names[e['src']], e['dst'], names[e['dst']], e['kind'], e['ev'], e['note']] for e in d['edges']]
kind_order = ['Evolución', 'Convergencia', 'Impulso IA', 'Transferencia', 'Regulación', 'Habilita']
erows.sort(key=lambda r: (kind_order.index(r[4]), r[0]))
table(ws, ['Origen ID', 'Origen', 'Destino ID', 'Destino', 'Tipo de conexión', 'Evidencia (la más débil)', 'Nota'],
      erows, [13, 36, 13, 36, 16, 12, 52])

# ---------- IA por área
ws = wb.create_sheet('IA por área')
area_names = [a['name'] for a in d['areas']] + ['Convergencia (pulpo)']
hdr = ['Área', 'Tecnologías', 'Desde 2010', 'Con IA (todas)', 'Con IA desde 2010', '% con IA desde 2010', 'Evidencia A']
ws.append(hdr)
N = f'Nodos!$E$2:$E${last_n}'
Y = f'Nodos!$C$2:$C${last_n}'
I = f'Nodos!$I$2:$I${last_n}'
E = f'Nodos!$H$2:$H${last_n}'
for i, nm in enumerate(area_names, start=2):
    ws.cell(row=i, column=1, value=nm)
    ws.cell(row=i, column=2, value=f'=COUNTIFS({N},A{i})')
    ws.cell(row=i, column=3, value=f'=COUNTIFS({N},A{i},{Y},">=2010")')
    ws.cell(row=i, column=4, value=f'=COUNTIFS({N},A{i},{I},"Sí")')
    ws.cell(row=i, column=5, value=f'=COUNTIFS({N},A{i},{Y},">=2010",{I},"Sí")')
    ws.cell(row=i, column=6, value=f'=IF(C{i}=0,0,E{i}/C{i})')
    ws.cell(row=i, column=7, value=f'=COUNTIFS({N},A{i},{E},"A")')
tot = len(area_names) + 2
ws.cell(row=tot, column=1, value='Total')
for c in range(2, 8):
    L = get_column_letter(c)
    ws.cell(row=tot, column=c, value=f'=SUM({L}2:{L}{tot-1})' if c != 6 else f'=IF(C{tot}=0,0,E{tot}/C{tot})')
for r in range(1, tot + 1):
    for c in range(1, 8):
        cell = ws.cell(row=r, column=c)
        cell.font = Font(name=F, size=10, bold=(r in (1, tot)))
        if c == 6 and r > 1:
            cell.number_format = '0%'
        if r == 1:
            cell.border = Border(top=thick, bottom=thin)
            cell.alignment = Alignment(wrap_text=True, vertical='bottom')
        if r == tot:
            cell.border = Border(top=thin, bottom=thick)
for c, w in enumerate([30, 12, 12, 14, 16, 16, 12], 1):
    ws.column_dimensions[get_column_letter(c)].width = w
note = tot + 2
ws.cell(row=note, column=1, value='Nota: los conteos dependen de los hitos curados en esta base, no de todo el universo de tecnologías. '
        'Para el volumen de investigación, ver Dindorf et al. 2023 (1215 documentos en Scopus, crecimiento exponencial) '
        'y un análisis bibliométrico de 2026 con 5811 publicaciones de IA en deporte entre 2014 y 2024 en Web of Science '
        '(https://scholarworks.boisestate.edu/ijpah/vol5/iss1/174/).').font = Font(name=F, size=9, italic=True)
ws.cell(row=note, column=1).alignment = Alignment(wrap_text=True, vertical='top')
ws.merge_cells(start_row=note, start_column=1, end_row=note, end_column=7)
ws.row_dimensions[note].height = 100

# ---------- Clasificaciones
ws = wb.create_sheet('Clasificaciones')
G = {k: {g['id']: g['name'] for g in v} for k, v in d['grupos'].items()}
crows = [[n['id'], n['name'], n['year'], A[n['area']]['name'], G['mide'][n['mide']], G['prop'][n['prop']], G['ctx'][n['ctx']]]
         for n in sorted((n for n in d['nodes'] if 'mide' in n), key=lambda n: (n['area'], n['year']))]
table(ws, ['ID', 'Tecnología', 'Año', 'Área (tipo de tecnología)', 'Qué mide', 'Para qué sirve', 'Dónde se usa'],
      crows, [14, 44, 8, 26, 34, 32, 22])

# ---------- Evidencia en el deporte
ws = wb.create_sheet('Evidencia en el deporte')
vrows = [[e['id'], e['tema'], e['year'], e['tipo'], e['name'], e['ev'], e['avance'],
          '; '.join(names.get(t, t) for t in e['techs']), e['ref'], e['link'] or None]
         for e in sorted(d['evid'], key=lambda e: (e['tema'], e['year']))]
table(ws, ['ID', 'Tema', 'Año', 'Tipo de evidencia', 'Documento', 'Evidencia', 'Avance para el deporte',
           'Tecnologías que lo aplican o lo miden', 'Referencia', 'Enlace'],
      vrows, [16, 22, 8, 18, 44, 10, 60, 48, 52, 44], link_col=10)

for hoja in wb.worksheets:
    for fila in hoja:
        for celda in fila:
            if celda.data_type!='f' and isinstance(celda.value,str) and len(celda.value)>12 and not (hoja.title=='IA por área' and celda.row==note):
                lineas = 1 + len(celda.value) // max(10,int(hoja.column_dimensions[celda.column_letter].width*.84))
                hoja.row_dimensions[celda.row].height = min(390,max(hoja.row_dimensions[celda.row].height or 18,16*lineas))
for hoja in wb.worksheets:
    hoja.sheet_view.showGridLines=False
    if hoja.title=='Léeme':
        for i, (rotulo, seccion) in enumerate(lines, 1):
            c=hoja.cell(i,1)
            if seccion:
                c.font=Font(name=F,bold=True,color='FFFFFF',size=13 if i==1 else 11)
                c.fill=PatternFill('solid',fgColor='06223B' if i==1 else '006A69')
                c.alignment=Alignment(vertical='center',indent=1)
                hoja.row_dimensions[i].height=32
            elif rotulo:
                c.alignment=Alignment(vertical='center',wrap_text=True,indent=1)
                hoja.row_dimensions[i].height=38
            else: hoja.row_dimensions[i].height=9
    else:
        hoja.row_dimensions[1].height=52
        hoja.freeze_panes='B2'
        for c in hoja[1]:
            c.fill=PatternFill('solid',fgColor='06223B')
            c.font=Font(name=F,bold=True,color='FFFFFF',size=10)
            c.alignment=Alignment(vertical='center',wrap_text=True)
        if hoja.title=='IA por área':
            for c in hoja[tot]:
                c.fill=PatternFill('solid',fgColor='CFF9F1')
            for i in range(2,tot+1):
                hoja.row_dimensions[i].height=30
                hoja.cell(i,1).alignment=Alignment(wrap_text=True,vertical='center')
        else:
            for fila in hoja.iter_rows(min_row=2):
                for c in fila:
                    if c.row%2==0:c.fill=PatternFill('solid',fgColor='EDF6FA')
                    if c.column==1:c.font=Font(name=F,bold=True,color='00645F',size=10)
wb.save('datos/Oceano_tecnologias_deporte_base.xlsx')
print(f"Excel · {len(wb.sheetnames)} hojas y {last_n-1} filas de datos en Nodos, incluidos los pulpos")
