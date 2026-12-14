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
  const tag = 'pulpkit-pectin-chips';
  if (customElements.get(tag)) return;
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const fruits = [
    {value:'yuzu',label:'Golden Yuzu',tone:'#d49724'},
    {value:'orange',label:'Blood Orange',tone:'#bc4e35'},
    {value:'fig',label:'Black Mission Fig',tone:'#72516f'},
    {value:'kiwi',label:'Fuzzy Kiwi',tone:'#647837'},
    {value:'berry',label:'Strawberry',tone:'#a33846'},
    {value:'melon',label:'Watermelon',tone:'#ae4d62'},
  ];
  const styles = `
:host{display:block;max-width:42rem;color:#37271e;font:1rem/1.4 system-ui,sans-serif}
*{box-sizing:border-box}
fieldset{min-inline-size:0;position:relative;padding:.7rem .75rem .82rem;border:1px solid #bba088;border-radius:1.08rem;background:radial-gradient(ellipse at 25% 2%,#fffaf0,#eddfce);box-shadow:0 .65rem 1.3rem #5e392422,inset 0 1px #fff}
legend{padding:0 .4rem;color:#4f3024;font:700 1.1rem/1.2 Georgia,serif}
.list{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center}
.chip{position:relative;isolation:isolate;display:inline-flex;align-items:center;gap:.36rem;max-width:100%;min-height:2.75rem;padding:.32rem .54rem;border:1px solid #a98a73;border-radius:1.4rem;color:#402920;background:linear-gradient(#fffaf2,#f1e2d3);box-shadow:0 3px 5px #8d66432b,inset 0 1px #fff;cursor:pointer}
.chip:has(input:checked){border-color:#82442f;background:linear-gradient(#fff8e8,#e7cab4);box-shadow:inset 0 0 0 1px #82442f}
.chip:has(input:focus-visible){outline:3px solid #254957;outline-offset:2px}
.chip:has(input:disabled){opacity:.58;cursor:not-allowed}
input{inline-size:1rem;block-size:1rem;margin:0;accent-color:#7b3d2b;flex:none}
.name{font-size:.86rem;overflow-wrap:anywhere}
.glaze{display:block;position:relative;isolation:isolate;inline-size:.86rem;block-size:.86rem;flex:none;border-radius:52% 49% 46% 48%;background:radial-gradient(circle at 28% 24%,#fffcdf 0 9%,transparent 32%),radial-gradient(circle at 56% 61%,var(--tone,#b66a41) 35%,#73432d);box-shadow:inset 0 1px 2px #fffb,0 2px 3px #62342358}
.glaze::before,.glaze::after{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;pointer-events:none}
.glaze::before{background:repeating-conic-gradient(from 20deg,#fff6dcbb 0 10deg,transparent 13deg 50deg);transform:scale(.62)}
.glaze::after{background:var(--tone,#b66a41);z-index:-1;filter:blur(1px)}
.summary{margin:.65rem .16rem 0;color:#5c4235;font-size:.82rem}
@media(prefers-reduced-motion:no-preference){
  .chip[data-beat=seat] .glaze{animation:seat 510ms cubic-bezier(.19,.7,.35,1) both}
  .chip[data-beat=seat] .glaze::after{animation:wick 520ms ease-out both}
  .chip[data-beat=lift] .glaze{animation:lift 350ms ease-out both}
  .chip[data-beat] .glaze::before{animation:shine 450ms ease-out both}
}
@keyframes seat{0%{transform:scale(1.15) translateY(-4px)}34%{transform:translateY(1px) scale(1.37,.67)}60%{transform:scale(.84,1.14)}100%{transform:scale(1)}}
@keyframes lift{0%{transform:scale(1.23,.74)}43%{transform:translateY(-4px) rotate(-16deg)}100%{transform:none}}
@keyframes wick{0%{opacity:0;transform:scale(.4)}43%{opacity:.32}100%{opacity:0;transform:scale(1.95)}}
@keyframes shine{0%,100%{opacity:0}28%{opacity:.78}}
@media(forced-colors:active){fieldset,.chip{border:1px solid CanvasText}.chip:has(input:checked){outline:1px solid Highlight}.glaze{display:none}}
`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  class PectinChipList extends HTMLElement {
    static formAssociated = true;
    static observedAttributes = ['label','value','required','disabled','name'];
    #internals = this.attachInternals();
    #fieldset;
    #legend;
    #list;
    #summary;
    #rows = [];
    #selected = new Set();
    #options = fruits;
    #formDisabled = false;
    #explicit = false;

    constructor(){
      super();
      const root = this.attachShadow({mode:'open'});
      this.#fieldset = make('fieldset');
      this.#legend = make('legend');
      this.#list = make('div','list');
      this.#summary = make('p','summary');
      this.#summary.setAttribute('role','status');
      this.#fieldset.append(this.#legend,this.#list,this.#summary);
      root.append(make('style','',styles),this.#fieldset);
    }
    connectedCallback(){
      for (const prop of ['options','selected']) if (Object.hasOwn(this,prop)) {
        const queued=this[prop]; delete this[prop]; this[prop]=queued;
      }
      if (!this.#explicit) this.#selected = this.#resolve((this.getAttribute('value') ?? '').split(','));
      if (!this.#rows.length) this.#render();
      this.#sync();
    }
    attributeChangedCallback(name,previous,current){
      if (previous===current) return;
      if (name==='value') {
        this.#explicit=false;
        this.#selected=this.#resolve((current ?? '').split(','));
      }
      this.#sync();
    }
    get options(){return this.#options.map(option=>({...option}));}
    set options(picks){
      if (!Array.isArray(picks)) throw new TypeError('Pectin options must be an array.');
      const seen = new Set();
      this.#options = picks.map(option => {
        if (!option || typeof option.value!=='string' || !option.value || option.value.includes(',') ||
          seen.has(option.value) || typeof option.label!=='string' || !option.label.trim()) {
          throw new TypeError('Each Pectin option needs a unique value without commas and a label.');
        }
        seen.add(option.value);
        const tone = /^#[0-9a-f]{6}$/i.test(option.tone) ? option.tone : '#b66a41';
        return {value:option.value,label:option.label,tone,disabled:option.disabled===true};
      });
      this.#selected=this.#resolve(this.#explicit ? this.#selected : (this.getAttribute('value') ?? '').split(','));
      this.#render();
    }
    get selected(){
      return this.#options.filter(option => this.#selected.has(option.value)).map(option=>option.value);
    }
    set selected(values){
      if (!Array.isArray(values)) throw new TypeError('Pectin selected values must be an array.');
      this.#explicit=true;
      this.#selected=this.#resolve(values);
      this.#sync();
    }
    formDisabledCallback(disabled){this.#formDisabled=disabled;this.#sync();}
    formResetCallback(){this.#explicit=false;this.#selected=this.#resolve((this.getAttribute('value') ?? '').split(','));this.#sync();}
    formStateRestoreCallback(state){
      if (typeof state === 'string') this.selected=state ? state.split(',') : [];
    }
    checkValidity(){return this.#internals.checkValidity();}
    reportValidity(){return this.#internals.reportValidity();}
    #resolve(values){
      const requested=new Set(values);
      return new Set(this.#options.filter(option=>!option.disabled && requested.has(option.value)).map(option=>option.value));
    }
    #render(){
      this.#rows=this.#options.map(option => {
        const label=make('label','chip');
        const input=make('input');
        input.type='checkbox';
        const glaze=make('span','glaze');
        glaze.setAttribute('aria-hidden','true');
        glaze.style.setProperty('--tone',option.tone);
        label.append(input,glaze,make('span','name',option.label));
        input.addEventListener('change',event=>{
          event.stopPropagation();
          const previous=this.selected;
          if (input.checked) this.#selected.add(option.value);
          else this.#selected.delete(option.value);
          this.#explicit=true;
          this.#sync();
          if (!reduced.matches) {
            delete label.dataset.beat;
            void label.offsetWidth;
            label.dataset.beat=input.checked?'seat':'lift';
          }
          const sound=window.PulpKit?.Sound;
          if (sound && sound.on!==false) try {
            sound.unlock?.(); sound.playBezelTick?.(input.checked);
            if (input.checked) sound.playWetKiss?.(.06,.31);
          } catch { /* Audio must not interrupt native form selection. */ }
          for (const type of ['input','change']) this.dispatchEvent(new CustomEvent(type,{
            detail:{selected:this.selected,previousSelected:[...previous],value:option.value,checked:input.checked},
            bubbles:true,composed:true,
          }));
        });
        input.addEventListener('input',event=>event.stopPropagation());
        return {input,label,option};
      });
      this.#list.replaceChildren(...this.#rows.map(row=>row.label));
      this.#sync();
    }
    #sync(){
      const disabled=this.#formDisabled||this.hasAttribute('disabled');
      this.#fieldset.disabled=disabled;
      this.#legend.textContent=this.getAttribute('label')?.trim()||'Choose pectin chips';
      for (const {input,option} of this.#rows) {
        input.checked=this.#selected.has(option.value);
        input.disabled=disabled||Boolean(option.disabled);
      }
      const selected=this.selected;
      const total=this.#options.filter(option=>!option.disabled).length;
      this.#summary.textContent=selected.length+' of '+total+' selected';
      const payload=new FormData(), name=this.getAttribute('name');
      if (name) for (const value of selected) payload.append(name,value);
      this.#internals.setFormValue(disabled||!name||!selected.length?null:payload,selected.join(','));
      const required=!disabled && this.hasAttribute('required') && !selected.length;
      if (required) {
        const first=this.#rows.find(row=>!row.input.disabled)?.input;
        this.#internals.setValidity({valueMissing:true},'Choose at least one fruit.',first);
      } else this.#internals.setValidity({});
    }
  }
  customElements.define(tag,PectinChipList);
})();
