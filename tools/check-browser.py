"""Cross-engine smoke tests. These exercise the public API, not pixel fidelity."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv("PULPKIT_BASE", "http://127.0.0.1:8000/").rstrip("/") + "/"
engine = os.getenv("BROWSER", "chromium")
ids = ["toggle", "stepper", "button", "matrix"]
with sync_playwright() as pw:
    browser = getattr(pw, engine).launch()
    try:
        page = browser.new_page(viewport={"width": 390, "height": 900})
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        for route in ["gallery/"] + [i + suffix for i in ids for suffix in ["/", "/?embed=1"]]:
            response = page.goto(base + route, wait_until="load")
            assert response and response.ok, route
            expected = ids if route == "gallery/" else [route.split("/")[0]]
            for name in expected:
                tag = "pulpkit-" + name
                page.wait_for_function("(tag) => !!customElements.get(tag) && !!document.querySelector(tag)?.shadowRoot", arg=tag)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), route
        page.goto(base + "gallery/", wait_until="load")
        result = page.evaluate("""() => {
          const t=document.querySelector('pulpkit-toggle'), s=document.querySelector('pulpkit-stepper'),
            b=document.querySelector('pulpkit-button'), m=document.querySelector('pulpkit-matrix');
          t.checked=true; s.value=3; b.confirmed=true; m.selected=['bloodOrange','fig'];
          const f=document.createElement('form'); f.innerHTML='<pulpkit-toggle name="t" checked></pulpkit-toggle><pulpkit-stepper name="s" value="3"></pulpkit-stepper><pulpkit-matrix name="m" value="bloodOrange,fig"></pulpkit-matrix>';
          document.body.append(f); const data=Object.fromEntries(new FormData(f)); f.remove();
          return {toggle:t.checked,stepper:s.value,button:b.confirmed,matrix:m.value,form:data};
        }""")
        assert result == {"toggle": True, "stepper": 3, "button": True, "matrix": "bloodOrange,fig", "form": {"t": "on", "s": "3", "m": "bloodOrange,fig"}}, result
        assert not errors, errors
        print(engine, "nine gallery/demo/embed routes, component API and form smoke tests passed")
    finally:
        browser.close()
