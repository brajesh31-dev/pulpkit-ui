/*
MIT License

Copyright (c) 2026 Brajesh Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(() => {
  'use strict';
  const CSS = `
:host{display:block;color:#3b251d;font:1rem/1.5 system-ui,sans-serif;max-inline-size:46rem;--cream:#f1eae0;--edge:#9b7662;--ink:#422a20}
*{box-sizing:border-box}
.case{min-inline-size:0;padding:clamp(.65rem,3vw,1.2rem);border:1px solid var(--edge);border-radius:1.3rem;background:radial-gradient(ellipse at 16% 0%,#fffaf1,transparent 76%),var(--cream);box-shadow:0 14px 33px #653a261b,inset 0 1px #fff}
.rail{display:flex;gap:.35rem;overflow-x:auto;overscroll-behavior-inline:contain;padding:.35rem .28rem .58rem;scrollbar-width:thin}
.tab{position:relative;isolation:isolate;flex:1 0 auto;display:inline-flex;align-items:center;gap:.45rem;min-height:2.75rem;min-width:4.3rem;padding:.46rem .68rem;border:1px solid #ae8b76;border-radius:.74rem;background:linear-gradient(#fffaf3,#eddbcc);font:650 .9rem/1.2 system-ui,sans-serif;color:var(--ink);cursor:pointer}
.tab[aria-selected=true]{border-color:#7e3627;box-shadow:inset 0 0 0 1px #7e3627;background:linear-gradient(#fffbf2,#f0cbb1)}
.tab[aria-selected=true]::after{content:"";position:absolute;inset:auto .48rem .24rem;height:.12rem;background:#8f3f28;border-radius:.4rem}
.tab:focus-visible,.pane:focus-visible{outline:3px solid #274553;outline-offset:2px}
.tab:disabled{opacity:.55;cursor:not-allowed}
.segment{inline-size:1.37rem;block-size:1.35rem;position:relative;border-radius:.27rem .25rem .68rem .71rem;overflow:hidden;background:#bf632a;clip-path:polygon(0 12%,100% 0,85% 79%,57% 100%,26% 86%)}
.segment::before{content:"";position:absolute;inset:2px;background:repeating-conic-gradient(from 39deg at 50% 0%,#ffffb599 0 13deg,transparent 19deg 41deg),radial-gradient(ellipse at top,#ffdf8e,#e98131 74%);border-radius:.1rem .15rem .48rem .53rem;box-shadow:inset 0 0 .2rem #86432588}
.pane{position:relative;isolation:isolate;min-inline-size:0;padding:clamp(.72rem,3vw,1.4rem);border:1px solid #c49c81;border-radius:.85rem;background:#fff8ec;overflow:hidden}
.pane[hidden]{display:none}
.nectar-surface{position:absolute;inset:0;z-index:-1;pointer-events:none;mix-blend-mode:multiply;opacity:.86;overflow:hidden}
.nectar-surface canvas{width:100%!important;height:100%!important;display:block}
@media(prefers-reduced-motion:reduce),(forced-colors:active){.nectar-surface{display:none}}
.pane::before,.pane::after{content:"";position:absolute;pointer-events:none;z-index:-1;inset:0;opacity:0;transform-origin:20% 0}
.pane::before{background:radial-gradient(ellipse at 12% 1%,#f8b565ad,transparent 47%),linear-gradient(106deg,#e98e431f,transparent 58%)}
.pane::after{width:77%;height:84%;background:linear-gradient(108deg,transparent 15%,#fffbeacc 41%,#fff4bf99 66%,transparent 84%)}
.pane:not([hidden])::before{opacity:.48}
@media(prefers-reduced-motion:no-preference){
  .pane[data-transition=forward]::before,.pane[data-transition=back]::before{animation:nectar-trace .65s cubic-bezier(.17,.59,.29,1) both}
  .pane[data-transition=back]::before{transform-origin:88% 0}
  .pane[data-transition=forward]::after{animation:peel-light .57s cubic-bezier(.22,.56,.34,1) both}
  .pane[data-transition=back]::after{animation:peel-light .57s cubic-bezier(.22,.56,.34,1) reverse both}
  .tab[data-press] .segment{animation:segment-tilt .37s cubic-bezier(.18,.5,.34,1.3) both}
}
@keyframes nectar-trace{0%{opacity:0;transform:scale(.13,.45)}52%{opacity:.75;transform:scale(1.02,.99)}100%{opacity:.48;transform:scale(1)}}
@keyframes peel-light{0%{opacity:0;transform:translateX(-65%) skewX(-12deg)}36%{opacity:.75}100%{opacity:0;transform:translateX(92%) skewX(-12deg)}}
@keyframes segment-tilt{0%{transform:rotate(0)}46%{transform:translateY(-.13rem) rotate(-14deg)}100%{transform:rotate(0)}}
@media(forced-colors:active){.case,.tab,.pane{border-color:CanvasText}.tab[aria-selected=true]{outline:2px solid Highlight;outline-offset:-3px}.tab::after,.segment,.pane::before,.pane::after{display:none}}
`;
  const tag = 'pulpkit-citrus-tabs';
  if (customElements.get(tag)) return;

  const make = (tagName, className, text) => {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const fruitByPanel = { rind:'yuzu', press:'bloodOrange', finish:'kiwi' };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = window.matchMedia('(forced-colors: active)');
  let activeNectar = null;

  function playFoley(cue, pan) {
    const sound = window.PulpKit?.Sound;
    if (!sound || sound.on === false) return;
    try {
      if (cue === 'cut') {
        sound.unlock?.();
        sound.playSliceAir?.(.42,pan);
        sound.playMacroChop?.(pan,false,.37,.42);
      } else if (cue === 'contact') sound.playWetKiss?.(pan,.38);
      else sound.playCeramicSettle?.(pan);
    } catch { /* Optional audio must not interrupt selection. */ }
  }

  class CitrusSegmentTabs extends HTMLElement {
    static observedAttributes = ['active', 'label'];
    #root;
    #nav;
    #panes;
    #entries = [];
    #selected = '';
    #requested = null;
    #observer;
    #initialized = false;
    #stopNectar = null;

    constructor() {
      super();
      this.#root = this.attachShadow({ mode: 'open' });
      this.#nav = make('div','rail');
      this.#nav.setAttribute('role','tablist');
      this.#nav.setAttribute('aria-orientation','horizontal');
      this.#panes = make('div','panes');
      const tray = make('div','case');
      tray.append(this.#nav,this.#panes);
      this.#root.append(make('style','',CSS),tray);
      this.#nav.addEventListener('keydown', event => this.#key(event));
      this.#observer = new MutationObserver(records => {
        if (records.some(record => record.target === this || record.target.parentElement === this)) this.#build();
      });
    }

    connectedCallback() {
      if (!this.#initialized) {
        this.#initialized = true;
        if (Object.hasOwn(this,'value')) {
          const pending = this.value;
          delete this.value;
          this.value = pending;
        }
      }
      this.#nav.setAttribute('aria-label',this.getAttribute('label')?.trim() || 'Citrus sections');
      this.#build();
      this.#observer.observe(this,{ childList:true,subtree:true,attributes:true,attributeFilter:['data-tab','data-label','data-disabled'] });
    }

    disconnectedCallback() {
      this.#observer.disconnect();
      this.#stopNectar?.();
    }
    attributeChangedCallback(name,oldValue,value) {
      if (name === 'label') this.#nav.setAttribute('aria-label',value?.trim() || 'Citrus sections');
      if (name === 'active' && oldValue !== value) {
        this.#requested = value;
        const entry = this.#entries.find(item => !item.tab.disabled && item.key === value);
        if (entry) this.#apply(entry.key,false);
      }
    }

    get value() { return this.#selected; }
    set value(value) {
      if (typeof value !== 'string' || !value) return;
      const entry = this.#entries.find(item => !item.tab.disabled && item.key === value);
      if (!entry && this.#entries.length) return;
      this.#requested = value;
      if (entry) this.#apply(value,false);
    }

    #build() {
      const focusKey = this.#entries.find(entry => entry.tab === this.#root.activeElement)?.key;
      const seen = new Set();
      const entries = [];
      const usedSlots = new Set();
      [...this.children].forEach(child => {
        const key = child.getAttribute('data-tab')?.trim();
        if (!key || seen.has(key)) return;
        seen.add(key);
        const i = entries.length + 1;
        const slotName = 'pulpkit-citrus-slot-' + i;
        child.slot = slotName;
        usedSlots.add(child);
        const title = child.getAttribute('data-label')?.trim() || key;
        const tab = make('button','tab');
        tab.type = 'button';
        tab.id = 'pulpkit-citrus-tab-' + i;
        tab.disabled = child.hasAttribute('data-disabled');
        tab.setAttribute('role','tab');
        tab.setAttribute('aria-controls','pulpkit-citrus-panel-' + i);
        const segment = make('span','segment');
        segment.setAttribute('aria-hidden','true');
        tab.append(segment,make('span','title',title));
        const panel = make('section','pane');
        panel.id = 'pulpkit-citrus-panel-' + i;
        panel.setAttribute('role','tabpanel');
        panel.setAttribute('aria-labelledby',tab.id);
        panel.tabIndex = 0;
        const slot = make('slot');
        slot.name = slotName;
        panel.append(slot);
        tab.addEventListener('click',() => {
          if (tab.disabled) return;
          tab.focus({preventScroll:true});
          this.#requested = key;
          this.#apply(key,true);
        });
        entries.push({key,tab,panel});
      });
      for (const child of this.children) if (!usedSlots.has(child) && child.slot.startsWith('pulpkit-citrus-slot-')) {
        child.removeAttribute('slot');
      }
      this.#entries = entries;
      this.#nav.replaceChildren(...entries.map(entry => entry.tab));
      this.#panes.replaceChildren(...entries.map(entry => entry.panel));
      const enabled = entries.filter(entry => !entry.tab.disabled);
      const requested = this.#requested ?? this.#selected;
      const picked = enabled.find(entry => entry.key === requested)
        || enabled.find(entry => entry.key === this.getAttribute('active'))
        || enabled[0];
      this.#apply(picked?.key || '',false);
      if (focusKey) {
        const focusEntry = enabled.find(entry => entry.key === focusKey) || picked;
        if (focusEntry) this.#focus(focusEntry);
      }
    }

    #focus(entry) {
      this.#entries.forEach(({tab}) => { tab.tabIndex = tab === entry.tab ? 0 : -1; });
      entry.tab.focus({preventScroll:true});
      entry.tab.scrollIntoView({block:'nearest',inline:'nearest'});
    }

    #key(event) {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      const enabled = this.#entries.filter(entry => !entry.tab.disabled);
      const current = enabled.findIndex(entry => entry.tab === event.target);
      if (current < 0) return;
      event.preventDefault();
      const rtl = getComputedStyle(this).direction === 'rtl';
      const logicalNext = event.key === (rtl ? 'ArrowLeft' : 'ArrowRight') ? 1 : -1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1 : (current + logicalNext + enabled.length) % enabled.length;
      // Manual activation keeps keyboard exploration from loading several panels.
      this.#focus(enabled[next]);
    }

    #reveal(entry, direction) {
      const pan = direction * .23;
      playFoley('cut',pan);
      const kit = window.PulpKit;
      const fruit = kit?.FRUITS?.[Object.hasOwn(fruitByPanel,entry.key) ? fruitByPanel[entry.key] : 'yuzu'];
      if (this.hasAttribute('data-gallery-lightweight') || !fruit || !kit.PulpKitLiquidEngine || reducedMotion.matches || forcedColors.matches) {
        playFoley('settle',pan);
        return;
      }

      // Reuse the same renderer as the pedestal, only during this transition.
      activeNectar?.();
      const panel = entry.panel;
      const surface = make('div','nectar-surface');
      surface.setAttribute('aria-hidden','true');
      panel.prepend(surface);
      let frame = 0, engine, start, last, contact = false, settled = false;
      const stop = () => {
        cancelAnimationFrame(frame);
        try { engine?.glEngine?.dispose?.(); } finally {
          surface.remove();
          if (activeNectar === stop) activeNectar = null;
          if (this.#stopNectar === stop) this.#stopNectar = null;
        }
      };
      activeNectar = stop;
      this.#stopNectar = stop;
      const width = 440;
      const height = Math.max(105,Math.min(230,Math.round(width * panel.clientHeight / Math.max(1,panel.clientWidth))));
      // Keep the impact near the decorative art, away from the panel copy.
      const x = getComputedStyle(this).direction === 'rtl' ? width * .20 : width * .80;
      const y = height * .43;
      const render = now => {
        if (!surface.isConnected || reducedMotion.matches || forcedColors.matches) { stop(); return; }
        start ??= now;
        const age = now - start;
        if (age >= 950) { stop(); return; }
        if (!contact && age >= 137) {
          contact = true;
          engine.spawnContactKiss(x + direction * 15,y + 17,25,fruit,.52);
          playFoley('contact',pan);
        }
        if (!settled && age >= 340) { settled = true; playFoley('settle',pan); }
        try {
          engine.step(last == null ? 1/60 : Math.min((now - last)/1000,.032));
          engine.beginRender();
          engine.endRender();
        } catch { stop(); return; }
        last = now;
        surface.style.opacity = String(.86 * (1 - Math.max(0,age - 570)/380));
        frame = requestAnimationFrame(render);
      };
      try {
        engine = new kit.PulpKitLiquidEngine(surface,{width,height,dpr:1});
        engine.triggerMacroChop(x,y,direction,-.18,fruit,{
          speed:855,scale:.64,noSlowMo:true,shake:.10,flashLen:89,
        });
        frame = requestAnimationFrame(render);
      } catch {
        stop(); // CSS reveal remains usable on machines without WebGL2.
        playFoley('settle',pan);
      }
    }

    #apply(key, user) {
      this.#stopNectar?.();
      const old = this.#selected;
      const from = this.#entries.findIndex(entry => entry.key === old);
      const to = this.#entries.findIndex(entry => entry.key === key);
      this.#selected = key;
      const reduce = reducedMotion.matches;
      for (const entry of this.#entries) {
        const selected = entry.key === key;
        entry.tab.tabIndex = selected ? 0 : -1;
        entry.tab.setAttribute('aria-selected',String(selected));
        entry.panel.hidden = !selected;
        delete entry.panel.dataset.transition;
        entry.tab.removeAttribute('data-press');
        if (user && selected && old !== key && !reduce) {
          entry.panel.dataset.transition = to >= from ? 'forward' : 'back';
          entry.tab.setAttribute('data-press','');
        }
      }
      if (!user || old === key) return;
      const rtl = getComputedStyle(this).direction === 'rtl';
      this.#reveal(this.#entries[to], (to >= from ? 1 : -1) * (rtl ? -1 : 1));
      this.dispatchEvent(new CustomEvent('change',{
        detail:{value:key,previousValue:old},bubbles:true,composed:true,
      }));
    }
  }
  customElements.define(tag,CitrusSegmentTabs);
})();
