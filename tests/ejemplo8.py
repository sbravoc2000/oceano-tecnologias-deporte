"""Produce un caso reproducible con el mismo formulario de la aplicación."""
from base import ROOT, abrir, pagina, URL
from playwright.sync_api import sync_playwright
import json
destino = ROOT / "docs" / "ejemplo-salto"
destino.mkdir(exist_ok=True)
errores = []
with sync_playwright() as pw:
    b=abrir(pw,["--disable-webgl"])
    pg=pagina(b,errores,1440,900)
    pg.set_default_timeout(45000)
    pg.goto(URL+'#lab=conversar')
    def pulsar(css):
        pg.locator(css).last.evaluate('n=>n.click()')
    def bajar(css,nombre):
        with pg.expect_download() as dl:
            pulsar(css)
        dl.value.save_as(destino / nombre)
    pg.fill('#l-chattext','Tengo un teléfono y un tope de 100 USD. ¿Cómo puedo medir el salto vertical en deportistas adultos?')
    pg.press('#l-chattext','Enter')
    pulsar('[data-sug="0"]')
    pulsar('[data-sug="4"]')
    pulsar('[data-sug="5"]')
    bajar('[data-chatfile]', 'conversacion.txt')
    pulsar('[data-follow]')
    pg.wait_for_selector('#l-nota')
    pg.fill('#l-nota','Ejemplo didáctico. No hay datos reales ni cotizaciones. Antes de medir, acordar un margen útil en ms con el equipo técnico y registrar el criterio de despegue y aterrizaje. Si no hay plataforma disponible, limitar el piloto al acuerdo entre observadores.')
    pg.fill('[data-cost="0"]','0')
    pg.fill('[data-cost="1"]','0')
    pulsar('#l-nav [data-step="4"]')
    pg.fill('[data-answer="0"]','Pendiente de revisión documental. Comparar la pregunta con el estudio de Pueo y colaboradores (2020) y registrar qué diferencia concreta se pretende estudiar.')
    pg.fill('[data-answer="1"]','Conservar los números de fotograma y las marcas de tiempo. Comprobar la tasa real de grabación y anotar los fotogramas duplicados u omitidos.')
    pg.fill('[data-answer="2"]','Supuesto del ejemplo. El teléfono y Kinovea ya están disponibles sin gasto adicional. Faltan el coste del personal y el acceso a la plataforma. El tope de 100 USD no basta para confirmar viabilidad.')
    pg.fill('[data-answer="3"]','Diseño pendiente de revisión. Preparar un sistema de códigos de sesión, evitar rostros, restringir el acceso a los vídeos y fijar una fecha de borrado.')
    for ext in ['json','html','md']:
        bajar('[data-file="'+ext+'"]','proyecto.'+ext)
    ejemplo=json.loads((destino/'proyecto.json').read_text())
    assert ejemplo['proyecto']['tope']=='100'
    assert 'ep2785424' in json.dumps(ejemplo) and 'ep3179876' not in json.dumps(ejemplo)
    assert 'samozino2016' not in json.dumps(ejemplo)
    assert 'Pueo' in (destino/'proyecto.html').read_text()
    assert '100 USD' in (destino/'conversacion.txt').read_text()
    pulsar('[data-validation="2"]')
    bajar('[data-protocol]','protocolo-tres-grupos.md')
    assert not errores,errores
    print("OK · Caso de salto, conversación, tres expedientes, protocolo y rúbrica")
    b.close()
