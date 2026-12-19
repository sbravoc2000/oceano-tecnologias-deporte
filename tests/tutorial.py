"""Probar la portada y el ciclo de vida del reproductor sin consultar YouTube."""
from playwright.sync_api import sync_playwright
from base import URL, abrir, pagina

VIDEO = "wPsc6LhhKyI"


def probar(browser, w, h):
    errores, peticiones = [], []
    page = pagina(browser, errores, w, h, reduced_motion="reduce", has_touch=w < 900)

    def reproductor(route):
        peticiones.append(route.request.url)
        route.fulfill(content_type="text/html", body="<p>Reproductor de prueba</p>")

    page.route("https://www.youtube-nocookie.com/**", reproductor)
    page.goto(URL)
    page.evaluate("document.fonts.ready")
    boton = page.get_by_role("button", name="Descubre Océano en 87 segundos")
    dialogo = page.locator("#tutorial")
    frame = dialogo.locator("iframe")
    figura = page.locator("#detalleFigura").inner_text()
    assert not peticiones and not frame.count()
    assert boton.evaluate("""b => {
        const r = b.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth;
    }""")
    if w < 900:
        boton.tap()
    else:
        boton.press("Enter")
    frame.wait_for()
    page.frame_locator("#tutorial iframe").get_by_text("Reproductor de prueba").wait_for()
    assert len(peticiones) == 1 and peticiones[0].startswith("https://www.youtube-nocookie.com/embed/" + VIDEO + "?")
    assert dialogo.locator("a").get_attribute("href") == "https://www.youtube.com/watch?v=" + VIDEO
    assert dialogo.evaluate("d => d.scrollWidth <= d.clientWidth && d.scrollHeight <= d.clientHeight + 1"), w
    page.keyboard.press("ArrowRight")
    page.keyboard.press("/")
    assert page.locator("#detalleFigura").inner_text() == figura and page.locator("#inicio").is_visible()
    dialogo.locator("summary").click()
    assert dialogo.locator("details p").first.is_visible()
    page.keyboard.press("Escape")
    frame.wait_for(state="detached")
    assert boton.evaluate("b => b === document.activeElement")
    boton.click()
    page.frame_locator("#tutorial iframe").get_by_text("Reproductor de prueba").wait_for()
    assert dialogo.locator("details p").first.is_hidden()
    dialogo.get_by_role("button", name="Cerrar tutorial").click()
    frame.wait_for(state="detached")
    page.context.set_offline(True)
    boton.click()
    assert dialogo.locator("details p").first.is_visible()
    assert not frame.count() and len(peticiones) == 2
    assert not errores, errores
    page.close()
    print("OK · Tutorial", w, h)


with sync_playwright() as p:
    browser = abrir(p)
    for ancho, alto in [(1366, 768), (1120, 730), (390, 844), (320, 568), (844, 390), (568, 320)]:
        probar(browser, ancho, alto)
    browser.close()
