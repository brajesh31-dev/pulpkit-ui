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
  if (customElements.get('pulpkit-harvest')) return;
  const n = (v, fallback) => v === null || v === '' || !Number.isFinite(Number(v)) ? fallback : Math.round(Number(v));
  class HarvestWindow extends HTMLElement {
    static formAssociated = true;
    static observedAttributes = ['min','max','start','end','label','disabled'];
    #form = this.attachInternals();
    #a;
    #b;
    #out;
    #title;
    #v = [25,75];
    #formDisabled = false;
    constructor() {
      super();
      const root = this.attachShadow({mode:'open'});
      root.innerHTML = `<style>
      :host{display:block;max-width:36rem;color:#372314;font:1rem/1.5 system-ui}
      section{padding:1rem 1.25rem;background:#fff5e6;border-radius:1.25rem;border:1px solid #bf9c74;box-shadow:0 8px 20px #42250e18}
      h2{font-size:1.13rem;margin:0}
      output{display:block;font-weight:700;color:#79311a;margin:.25rem 0}
      label{display:block;padding:.25rem 0;font-weight:650}
      input{display:block;width:100%;margin:0;min-height:44px;accent-color:#8c3820}
      input:focus-visible{outline:2px solid currentColor;outline-offset:2px}
      @media(prefers-reduced-motion:no-preference){output{transition:color .15s ease}}
      </style><section aria-labelledby="harvest-title"><h2 id="harvest-title"></h2><output aria-hidden="true"></output><label>Start<input type="range" step="1"></label><label>End<input type="range" step="1"></label></section>`;
      [this.#a,this.#b] = root.querySelectorAll('input');
      this.#out = root.querySelector('output');
      this.#title = root.querySelector('h2');
      for (const [i,input] of [this.#a,this.#b].entries()) {
        for (const type of ['input','change']) input.addEventListener(type,e => {
          e.stopPropagation();
          if (this.#a.disabled) return;
          const v = [...this.#v];
          v[i] = Number(input.value);
          if (i === 0) v[0] = Math.min(v[0],v[1]); else v[1] = Math.max(v[0],v[1]);
          this.value = v;
          this.dispatchEvent(new CustomEvent(type,{detail:{value:this.value},bubbles:true,composed:true}));
        });
      }
    }
    connectedCallback() { if (Object.hasOwn(this,'value')) { const pending=this.value; delete this.value; this.#defaults(); this.value=pending; } else this.#defaults(); }
    #bounds() {const lo=n(this.getAttribute('min'),0);return [lo,Math.max(lo,n(this.getAttribute('max'),100))];}
    #defaults() { const [lo,hi]=this.#bounds(); this.value=[n(this.getAttribute('start'),lo+Math.round((hi-lo)*.25)),n(this.getAttribute('end'),lo+Math.round((hi-lo)*.75))]; }
    attributeChangedCallback(name) { if (name === 'label' || name === 'disabled') this.#sync(); else this.#defaults(); }
    formDisabledCallback(v) {this.#formDisabled=v;this.#sync();}
    formResetCallback() {this.#defaults();}
    formStateRestoreCallback(value) {if (typeof value==='string') this.value=value.split(',');}
    get value() { return [...this.#v]; }
    set value(pair) {
      if (!Array.isArray(pair) || pair.length!==2) return;
      const [lo,hi]=this.#bounds();
      this.#v=pair.map((v,i)=>Math.max(lo,Math.min(hi,n(v,i?hi:lo)))).sort((a,b)=>a-b);
      this.#sync();
    }
    #sync() {
      const [lo,hi]=this.#bounds(), [a,b]=this.#v;
      const label=this.getAttribute('label')?.trim() || 'Harvest window';
      const disabled=this.#formDisabled || this.hasAttribute('disabled');
      this.#title.textContent=label;
      this.#out.textContent=a+' – '+b;
      for (const [input,value,part] of [[this.#a,a,'Start'],[this.#b,b,'End']]) {
        input.min=lo;input.max=hi;input.value=value;input.disabled=disabled;
        input.setAttribute('aria-label',label+': '+part);
      }
      const serialized=this.#v.join(',');
      this.#form.setFormValue(disabled?null:serialized,serialized);
    }
  }
  customElements.define('pulpkit-harvest',HarvestWindow);
})();
