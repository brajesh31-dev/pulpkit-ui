"""Cross-engine smoke tests. These exercise the public API, not pixel fidelity."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv("PULPKIT_BASE", "http://127.0.0.1:8000/").rstrip("/") + "/"
engine = os.getenv("BROWSER", "chromium")
ids = ["toggle", "stepper", "button", "matrix"]
with sync_playwright() as pw:
    executable = os.getenv("PULPKIT_CHROMIUM_EXECUTABLE") if engine == "chromium" else None
    browser = getattr(pw, engine).launch(**({"executable_path": executable} if executable else {}))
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
                if route == "gallery/":
                    page.locator(f'.piece[data-c="{name}"]').scroll_into_view_if_needed()
                page.wait_for_function("(tag) => !!customElements.get(tag) && !!document.querySelector(tag)?.shadowRoot", arg=tag)
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), route
        page.goto(base + "gallery/", wait_until="load")
        for name in ids:
            page.locator(f'.piece[data-c="{name}"]').scroll_into_view_if_needed()
            page.wait_for_function("(tag) => !!document.querySelector(tag)?.shadowRoot", arg="pulpkit-"+name)
        result = page.evaluate("""() => {
          const t=document.querySelector('pulpkit-toggle'), s=document.querySelector('pulpkit-stepper'),
            b=document.querySelector('pulpkit-button'), m=document.querySelector('pulpkit-matrix');
          t.checked=true; s.value=3; b.confirmed=true; m.selected=['bloodOrange','fig'];
          const f=document.createElement('form'); f.innerHTML='<pulpkit-toggle name="t" checked></pulpkit-toggle><pulpkit-stepper name="s" value="3"></pulpkit-stepper><pulpkit-matrix name="m" value="bloodOrange,fig"></pulpkit-matrix>';
          document.body.append(f); const data=Object.fromEntries(new FormData(f)); f.remove();
          return {toggle:t.checked,stepper:s.value,button:b.confirmed,matrix:m.value,form:data};
        }""")
        assert result == {"toggle": True, "stepper": 3, "button": True, "matrix": "bloodOrange,fig", "form": {"t": "on", "s": "3", "m": "bloodOrange,fig"}}, result
        regression = page.evaluate("""() => {
          const f=document.createElement('form');
          f.innerHTML='<fieldset><pulpkit-toggle name="t" checked></pulpkit-toggle><pulpkit-stepper name="s" value="2"></pulpkit-stepper><pulpkit-matrix name="m" value="fig"></pulpkit-matrix></fieldset>';
          document.body.append(f);
          const t=f.querySelector('pulpkit-toggle'), s=f.querySelector('pulpkit-stepper'), m=f.querySelector('pulpkit-matrix');
          t.toggle(); s.value=4; m.selected=['kiwi']; const changed=[t.checked,s.value,m.value]; f.reset();
          const reset=[t.checked,s.value,m.value];
          const fieldset=f.querySelector('fieldset'); fieldset.disabled=true;
          const disabled=[t,s,m].every(e=>e.getAttribute('aria-disabled')==='true');
          const before=s.value; s.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));
          const blocked=s.value===before && new FormData(f).entries().next().done;
          fieldset.disabled=false;
          const enabled=[t,s,m].every(e=>e.getAttribute('aria-disabled')==='false');
          f.remove();
          const preS=document.createElement('pulpkit-stepper'), preM=document.createElement('pulpkit-matrix');
          preS.value=4; preM.selected=['fig','kiwi'];
          document.body.append(preS,preM);
          const pre=[preS.value,preM.value]; preS.remove(); preM.remove();
          return {changed,reset,disabled,blocked,enabled,pre};
        }""")
        assert regression == {"changed":[False,4,"kiwi"],"reset":[True,2,"fig"],"disabled":True,"blocked":True,"enabled":True,"pre":[4,"kiwi,fig"]}, regression
        cancelled = page.evaluate("""() => {
          const pick = name => document.querySelector('pulpkit-' + name);
          const t = pick('toggle'), s = pick('stepper'), b = pick('button'), m = pick('matrix');
          const send = (el, type, x, y, pointerId = 41) => {
            const d = el._demo, r = d.wrap.getBoundingClientRect();
            d.wrap.dispatchEvent(new PointerEvent(type, {
              bubbles: true, composed: true, pointerType: 'touch', isPrimary: true, pointerId,
              clientX: r.left + x * r.width / d.width, clientY: r.top + y * r.height / d.height
            }));
          };
          const cancel = (el, x, y) => {
            send(el, 'pointerdown', x, y);
            send(el, 'pointerup', x, y, 42); // Ignore release from another contact.
            send(el, 'pointercancel', x, y);
            send(el, 'pointerup', x, y); // A late release must not commit the canceled tap.
          };
          t.checked = false; s.value = 0; m.selected = ['fig'];
          b.burst(); // Make the confirmed fig and its tap target immediately ready.
          const observed = [];
          for (const [el, type] of [[t,'change'],[s,'input'],[s,'change'],[m,'input'],[m,'change'],[b,'reset']]) {
            el.addEventListener(type, () => observed.push(type));
          }
          const free = m._demo.cells.find(cell => !cell.selected);
          const selected = m._demo.cells.find(cell => cell.selected);
          cancel(t, t._demo.cx, t._demo.cy);
          cancel(s, s._demo.slots[0].x, s._demo.slots[0].y);
          cancel(m, free.x, free.y);
          cancel(m, selected.x, selected.y);
          cancel(b, b._demo.cx, b._demo.cy);
          const retained = {toggle:t.checked, stepper:s.value, matrix:m.value, button:b.confirmed, events:[...observed]};
          send(b, 'pointerdown', b._demo.cx, b._demo.cy);
          send(b, 'pointerup', b._demo.cx, b._demo.cy);
          const committed = !b.confirmed && observed.includes('reset');
          b._demo.entryProg = 1; b._demo.entryDelay = 0;
          send(b, 'pointerdown', b._demo.cx, b._demo.cy);
          const wasHolding = b._demo.holding;
          b.setAttribute('disabled', '');
          const holdCancelled = wasHolding && !b._demo.holding;
          b.removeAttribute('disabled');
          return {retained, committed, holdCancelled};
        }""")
        assert cancelled == {"retained":{"toggle":False,"stepper":0,"matrix":"fig","button":True,"events":[]},
                             "committed":True,"holdCancelled":True}, cancelled
        harvest = browser.new_page(viewport={"width": 390, "height": 800}, has_touch=True, reduced_motion="reduce")
        harvest.on("pageerror", lambda exc: errors.append(str(exc)))
        response = harvest.goto(base + "harvest/", wait_until="load")
        assert response and response.ok
        start = harvest.get_by_role("slider", name="Ripeness range: Start")
        end = harvest.get_by_role("slider", name="Ripeness range: End")
        start.press("ArrowRight")
        assert harvest.evaluate("document.querySelector('pulpkit-harvest').value") == [26,75]
        bounds = end.bounding_box()
        harvest.touchscreen.tap(bounds["x"] + bounds["width"] * .88, bounds["y"] + bounds["height"]/2)
        values = harvest.evaluate("document.querySelector('pulpkit-harvest').value")
        assert values[0] == 26 and values[1] > 75, values
        result = harvest.evaluate("""() => {
          const f = document.querySelector('form'), el = f.firstElementChild;
          const payload = new FormData(f).get('ripeness');
          el.setAttribute('disabled','');
          const disabled = !new FormData(f).has('ripeness');
          el.removeAttribute('disabled');
          f.reset();
          return {payload, disabled, reset:el.value, runtime:typeof PulpKit,
            animation:getComputedStyle(el.shadowRoot.querySelector('output')).transitionDuration};
        }""")
        assert result == {"payload":",".join(map(str,values)),"disabled":True,"reset":[25,75],"runtime":"undefined","animation":"0s"}, result
        harvest.close()
        peel = browser.new_page(viewport={"width": 390, "height": 800}, has_touch=True, reduced_motion="reduce")
        peel.on("pageerror", lambda exc: errors.append(str(exc)))
        response = peel.goto(base + "peel-radio/", wait_until="load")
        assert response and response.ok
        tag = "pulpkit-peel-radio"
        peel.wait_for_function("(tag) => !!customElements.get(tag)", arg=tag)
        rail = peel.locator(tag)
        default = rail.get_by_role("radio", name="Golden Yuzu")
        orange = rail.get_by_role("radio", name="Blood Orange")
        assert default.is_checked()
        peel.evaluate("""() => {
          window.peelEvents = [];
          const rail = document.querySelector('pulpkit-peel-radio');
          for (const type of ['input','change']) rail.addEventListener(type, e => {
            peelEvents.push([type, e.detail.value, e.detail.previousValue]);
          });
        }""")
        default.focus()
        default.press("ArrowRight")
        assert orange.is_checked()
        assert peel.evaluate("peelEvents") == [["input","orange","yuzu"],["change","orange","yuzu"]]
        assert peel.eval_on_selector("#tasting", "f => new FormData(f).get('citrus')") == "orange"
        orange.press("End")
        assert rail.get_by_role("radio", name="Finger Lime").is_checked()
        peel.locator("pulpkit-peel-radio .face").first.tap()
        assert default.is_checked()
        assert rail.locator("[data-pulse]").count() == 0
        result = rail.evaluate("""el => {
          const f = el.closest('form');
          el.setAttribute('disabled','');
          const omitted = !new FormData(f).has('citrus');
          el.removeAttribute('disabled');
          el.value = '';
          const required = !el.checkValidity();
          f.reset();
          return { omitted, required, reset: el.value, payload: new FormData(f).get('citrus') };
        }""")
        assert result == {"omitted":True,"required":True,"reset":"yuzu","payload":"yuzu"}, result
        assert peel.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        peel.close()
        tabs = browser.new_page(viewport={"width": 390, "height": 800}, has_touch=True, reduced_motion="reduce")
        tabs.on("pageerror", lambda exc: errors.append(str(exc)))
        response = tabs.goto(base + "citrus-tabs/", wait_until="load")
        assert response and response.ok
        tabs.wait_for_function("Boolean(customElements.get('pulpkit-citrus-tabs'))")
        rail = tabs.get_by_role("tablist", name="Citrus press stages")
        rind = rail.get_by_role("tab", name="Rind")
        press = rail.get_by_role("tab", name="Press")
        assert rind.get_attribute("aria-selected") == "true"
        rind.focus()
        rind.press("ArrowRight")
        assert press.evaluate("tab => tab.getRootNode().activeElement === tab")
        assert rind.get_attribute("aria-selected") == "true"
        press.press("Enter")
        assert press.get_attribute("aria-selected") == "true"
        panel = tabs.get_by_role("tabpanel", name="Press")
        assert panel.is_visible() and tabs.get_by_role("heading", name="Slow press").is_visible()
        assert tabs.get_by_role("tabpanel").count() == 1
        rail.get_by_role("tab", name="Finish").tap()
        assert tabs.get_by_role("tabpanel", name="Finish").is_visible()
        assert tabs.locator("pulpkit-citrus-tabs [data-transition]").count() == 0
        assert tabs.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        tabs.close()
        orchard = browser.new_page(viewport={"width": 390, "height": 820}, has_touch=True, reduced_motion="reduce")
        orchard.on("pageerror", lambda exc: errors.append(str(exc)))
        response = orchard.goto(base + "gallery/#orchard-combobox", wait_until="load")
        assert response and response.ok
        card = orchard.locator("#orchard-combobox")
        query = card.get_by_role("combobox", name="Find an orchard fruit")
        query.fill("green")
        assert card.get_by_role("option").count() == 1
        query.press("ArrowDown")
        query.press("Enter")
        assert card.locator("output").inner_text() == "Fuzzy Kiwi selected"
        assert card.locator(".fruit-cut").get_attribute("src").endswith("/art/kiwi-cut.webp")
        assert card.locator(".orchard-nectar").count() == 0
        card.get_by_role("button", name="Reset").tap()
        assert card.locator("output").inner_text() == "No fruit selected"
        assert orchard.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        card.get_by_role("link", name="Docs", exact=True).click()
        orchard.wait_for_url("**/orchard-combobox/")
        query = orchard.get_by_role("combobox", name="Choose an orchard fruit")
        query.fill("fig")
        query.press("ArrowDown")
        query.press("Enter")
        orchard.get_by_role("button", name="Confirm fruit").click()
        assert orchard.locator("#result").inner_text() == "Black Mission Fig confirmed."
        orchard.close()
        pectin = browser.new_page(viewport={"width": 390, "height": 820}, has_touch=True, reduced_motion="reduce")
        pectin.on("pageerror", lambda exc: errors.append(str(exc)))
        response = pectin.goto(base + "gallery/#pectin-chips", wait_until="load")
        assert response and response.ok
        card = pectin.locator("#pectin-chips")
        assert card.locator("output").inner_text() == "1 of 6 selected"
        fig = card.get_by_role("checkbox", name="Black Mission Fig")
        fig.focus()
        fig.press("Space")
        assert fig.is_checked()
        assert card.locator("output").inner_text() == "2 of 6 selected"
        assert card.locator(".preview-raised-fruit[data-selected]").count() == 2
        assert card.locator(".orchard-nectar").count() == 0
        card.get_by_role("button", name="Reset").tap()
        assert not fig.is_checked()
        assert card.locator("output").inner_text() == "1 of 6 selected"
        assert pectin.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        pectin.close()
        zest = browser.new_page(viewport={"width": 390, "height": 820}, has_touch=True, reduced_motion="reduce")
        zest.on("pageerror", lambda exc: errors.append(str(exc)))
        response = zest.goto(base + "gallery/#zest-choice", wait_until="load")
        assert response and response.ok
        card = zest.locator("#zest-choice")
        bright = card.get_by_role("radio", name="Bright")
        assert bright.is_checked()
        bright.focus()
        bright.press("ArrowRight")
        assert card.get_by_role("radio", name="Intense").is_checked()
        assert card.locator("output").inner_text() == "Intense setting"
        assert card.locator(".orchard-nectar").count() == 0
        card.get_by_role("button", name="Reset").tap()
        assert bright.is_checked()
        assert zest.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        zest.close()
        preserve = browser.new_page(viewport={"width": 390, "height": 820}, has_touch=True, reduced_motion="reduce")
        preserve.on("pageerror", lambda exc: errors.append(str(exc)))
        response = preserve.goto(base + "gallery/#preserve-palette", wait_until="load")
        assert response and response.ok
        card = preserve.locator("#preserve-palette")
        card.get_by_role("combobox").select_option("garden")
        assert card.locator("output").inner_text() == "Orchard jam sealed"
        card.get_by_role("button", name="Seal palette").tap()
        assert card.locator("output").inner_text() == "Garden conserve sealed"
        assert card.locator(".orchard-nectar").count() == 0
        card.get_by_role("button", name="Reset").tap()
        assert card.locator("output").inner_text() == "Orchard jam sealed"
        assert preserve.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
        preserve.close()
        lightweight = browser.new_page(viewport={"width": 390, "height": 820}, reduced_motion="no-preference")
        lightweight.on("pageerror", lambda exc: errors.append(str(exc)))
        response = lightweight.goto(base + "gallery/#zest-choice", wait_until="load")
        assert response and response.ok
        card = lightweight.locator("#zest-choice")
        card.get_by_role("radio", name="Intense").scroll_into_view_if_needed()
        lightweight.evaluate("""() => {
          window.galleryContexts=0;
          const original=HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext=function(kind,...args){
            if(kind==='webgl2') window.galleryContexts++;
            return original.call(this,kind,...args);
          };
        }""")
        card.get_by_role("radio", name="Intense").click()
        assert card.locator("output").inner_text() == "Intense setting"
        assert lightweight.evaluate("window.galleryContexts") == 0
        assert lightweight.locator("pulpkit-toggle,pulpkit-stepper,pulpkit-button,pulpkit-matrix").count() == 0
        original = lightweight.locator('.piece[data-c="toggle"]')
        original.scroll_into_view_if_needed()
        lightweight.wait_for_function("!!document.querySelector('pulpkit-toggle')?.shadowRoot")
        lightweight.wait_for_function("window.PulpKit.paused === false")
        card.scroll_into_view_if_needed()
        lightweight.wait_for_function("window.PulpKit.paused === true")
        lightweight.close()
        assert not errors, errors
        print(engine, "gallery, standalone and embed routes, component API and form smoke tests passed")
    finally:
        browser.close()
