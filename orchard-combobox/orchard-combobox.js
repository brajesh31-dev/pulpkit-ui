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
:host{display:block;max-width:36rem;color:#38251e;font:1rem/1.45 system-ui,sans-serif;--ink:#3e2c24;--rind:#8d3c2b}
*{box-sizing:border-box}[hidden]{display:none!important}
.cradle{position:relative;padding:.72rem;border:1px solid #ba9b85;border-radius:1rem;background:radial-gradient(ellipse at top left,#fff9ed,transparent 68%),#efe3d4;box-shadow:0 .6rem 1.35rem #5f372c20,inset 0 1px #fff}
label{display:block;margin:0 0 .38rem .18rem;color:#563629;font:700 1.06rem/1.2 Georgia,serif}
.field{display:flex;min-width:0;align-items:center;border:1px solid #98745f;border-radius:.67rem;background:#fffdf9;box-shadow:inset 0 .08rem .27rem #59332220}
.field:focus-within{outline:3px solid #254957;outline-offset:2px}
input{box-sizing:border-box;width:0;min-width:0;flex:1 1 0;min-height:2.65rem;padding:.48rem .53rem;border:0;border-radius:.55rem;background:transparent;color:var(--ink);font:inherit}
input:focus-visible{outline:none}
button{min-inline-size:2.65rem;align-self:stretch;border:0;border-inline-start:1px solid #d6bead;background:#fff5e8;color:var(--ink);font:700 .88rem system-ui;cursor:pointer}
button:focus-visible{outline:2px solid #254957;outline-offset:-2px}
button:last-child{border-start-end-radius:.65rem;border-end-end-radius:.65rem}
button:disabled{opacity:.54;cursor:not-allowed}
.well{height:1.1rem;width:1.1rem;flex:none;margin-inline-start:.55rem;border-radius:50%;background:radial-gradient(circle at 31% 21%,#fff7d9 0 9%,transparent 26%),repeating-conic-gradient(from 5deg,#fff7ad60 0 4deg,transparent 6deg 40deg),radial-gradient(circle,#ffe596 0 27%,#ec8c33 62%,#9b4b1c 89%);box-shadow:0 .12rem .25rem #59352566}
.popup{position:relative;margin-top:.52rem;padding:.35rem;border:1px solid #b69378;border-radius:.7rem;background:#fff9ee;box-shadow:0 .45rem 1rem #53352724}
ul{margin:0;padding:0;list-style:none;max-block-size:12rem;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.4rem;align-items:center;min-height:2.65rem;border:1px solid transparent;border-radius:.42rem;padding:.31rem .48rem;overflow-wrap:anywhere;cursor:pointer}
li + li{margin-top:.15rem}
li[aria-disabled=true]{color:#74655e;cursor:not-allowed}
li[data-active]{border-color:#8d3c2b;background:linear-gradient(108deg,#f1d3aa,#fff8ea 85%);box-shadow:inset 3px 0 #8d3c2b}
li[aria-selected=true]::after{content:"✓";font-weight:800;color:#642b22}
.option-label{display:block;font-weight:700}
.option-note{display:block;font-size:.78rem;color:#624e45}
.status{font-size:.82rem;margin:.18rem .15rem 0;color:#5c483f}
.sr{position:absolute;inline-size:1px;block-size:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(prefers-reduced-motion:no-preference){
  .popup:not([hidden]){animation:lift .22s cubic-bezier(.15,.6,.35,1) both}
  .cradle[data-flash] .well{animation:squeeze .58s cubic-bezier(.19,.65,.3,1) both}
}
@keyframes lift{from{opacity:.55;transform:translateY(-.22rem)}to{opacity:1;transform:translateY(0)}}
@keyframes squeeze{0%{transform:scale(1)}25%{transform:scale(.84,1.18);box-shadow:0 .12rem .25rem #59352566,0 0 0 0 #e19844b0}55%{transform:scale(1.16,.92);box-shadow:0 .12rem .25rem #59352566,0 0 0 .48rem #e1984460}100%{transform:scale(1);box-shadow:0 .12rem .25rem #59352566,0 0 0 .7rem #e1984400}}
@media(forced-colors:active){.field,.popup{border-color:CanvasText}.field:focus-within,li[data-active]{outline:2px solid Highlight}.well{visibility:hidden}}
`;
  const tag = 'pulpkit-orchard-combobox';
  if (customElements.get(tag)) return;

  const make = (name, cls, text) => {
    const node = document.createElement(name);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const simplify = value => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const defaults = [
    {value:'orange',label:'Blood Orange',note:'Ruby citrus',aliases:['sanguinelli']},
    {value:'yuzu',label:'Golden Yuzu',note:'Fragrant yellow peel',aliases:['citrus']},
    {value:'kiwi',label:'Fuzzy Kiwi',note:'Tart green fruit',aliases:['green']},
    {value:'berry',label:'Strawberry',note:'Bright red berries',aliases:['berries']},
    {value:'fig',label:'Black Mission Fig',note:'Dark purple with seeds',aliases:['mission']},
    {value:'melon',label:'Watermelon',note:'Crisp pink flesh',aliases:['melon']},
    {value:'lime',label:'Finger Lime',note:'Juicy green pearls',aliases:['green','citrus']},
  ];

  class OrchardCombobox extends HTMLElement {
    static formAssociated = true;
    static observedAttributes = ['value','label','required','disabled','placeholder'];

    #form = this.attachInternals();
    #root;
    #cradle;
    #label;
    #input;
    #openButton;
    #clearButton;
    #popup;
    #list;
    #status;
    #statusText;
    #options = defaults;
    #matches = [];
    #index = -1;
    #value = '';
    #open = false;
    #edited = false;
    #formDisabled = false;
    #initialized = false;
    #explicitValue = false;

    constructor(){
      super();
      this.#root = this.attachShadow({mode:'open'});
      this.#cradle = make('div','cradle');
      this.#label = make('label','', 'Search the orchard');
      this.#label.htmlFor = 'orchard-query';
      const field = make('div','field');
      const well = make('span','well');
      well.setAttribute('aria-hidden','true');
      this.#input = make('input');
      this.#input.id = 'orchard-query';
      this.#input.type = 'text';
      this.#input.autocomplete = 'off';
      this.#input.spellcheck = false;
      this.#input.setAttribute('role','combobox');
      this.#input.setAttribute('aria-controls','orchard-list');
      this.#input.setAttribute('aria-autocomplete','list');
      this.#input.setAttribute('aria-expanded','false');
      this.#clearButton = make('button','','×');
      this.#clearButton.type = 'button';
      this.#clearButton.setAttribute('aria-label','Clear selected fruit');
      this.#openButton = make('button','','▾');
      this.#openButton.type = 'button';
      this.#openButton.setAttribute('aria-label','Show fruit options');
      this.#openButton.tabIndex = -1;
      field.append(well,this.#input,this.#clearButton,this.#openButton);
      this.#popup = make('section','popup');
      this.#popup.hidden = true;
      this.#list = make('ul');
      this.#list.id = 'orchard-list';
      this.#list.setAttribute('role','listbox');
      this.#list.setAttribute('aria-label','Fruit options');
      this.#status = make('p','status');
      this.#status.setAttribute('aria-hidden','true');
      this.#popup.append(this.#list,this.#status);
      this.#statusText = make('p','sr');
      this.#statusText.setAttribute('role','status');
      this.#statusText.setAttribute('aria-live','polite');
      this.#cradle.append(this.#label,field,this.#popup,this.#statusText);
      this.#root.append(make('style','',CSS),this.#cradle);
      this.#input.addEventListener('input',e=>{
        e.stopPropagation();
        if (!e.isComposing) this.#search();
      });
      this.#input.addEventListener('compositionend',()=>this.#search());
      this.#input.addEventListener('change',e=>e.stopPropagation());
      this.#input.addEventListener('keydown',e=>this.#key(e));
      this.#openButton.addEventListener('pointerdown',e=>e.preventDefault());
      this.#openButton.addEventListener('click',()=>{
        if (this.#open) this.#close();
        else { this.#input.focus(); this.#show(''); }
      });
      this.#clearButton.addEventListener('click',()=>{
        this.#set('',true);
        this.#input.focus();
      });
      this.#root.addEventListener('focusout',e=>{
        if (!this.#root.contains(e.relatedTarget)) this.#close();
      });
    }

    connectedCallback(){
      if (!this.#initialized) {
        this.#initialized=true;
        for (const key of ['options','value']) if (Object.hasOwn(this,key)) {
          const prior=this[key]; delete this[key]; this[key]=prior;
        }
        if (!this.#explicitValue) this.#value=this.#resolve(this.getAttribute('value'));
      }
      this.#restore();
    }

    attributeChangedCallback(name,prior,current) {
      if (name==='value' && prior!==current) {
        this.#explicitValue=false;
        this.#value=this.#resolve(current);
      }
      if (name==='disabled' || name==='value') this.#close();
      this.#sync();
    }

    get #disabled(){return this.#formDisabled || this.hasAttribute('disabled');}
    get value(){ return this.#value; }
    set value(value){this.#explicitValue=true;this.#set(this.#resolve(value),false);}
    get options(){return this.#options.map(option=>({...option,aliases:[...option.aliases]}));}
    set options(options){
      if (!Array.isArray(options)) throw new TypeError('Orchard options must be an array');
      const seen = new Set();
      this.#options = options.map(option=>{
        if (!option || typeof option.value!=='string' || !option.value.trim() || seen.has(option.value)
          || typeof option.label!=='string' || !option.label.trim()) throw new TypeError('Orchard options need unique values and labels');
        seen.add(option.value);
        return {value:option.value,label:option.label,note:typeof option.note==='string'?option.note:'',
          aliases:Array.isArray(option.aliases)?option.aliases.filter(x=>typeof x==='string'):[],disabled:option.disabled===true};
      });
      this.#value=this.#resolve(this.#explicitValue?this.#value:this.getAttribute('value'));
      this.#close();
    }
    formDisabledCallback(disabled){this.#formDisabled=disabled;this.#close();}
    formResetCallback(){this.#explicitValue=false;this.#value=this.#resolve(this.getAttribute('value'));this.#close();}
    formStateRestoreCallback(value){this.value=typeof value==='string'?value:'';}
    checkValidity(){return this.#form.checkValidity();}
    reportValidity(){return this.#form.reportValidity();}

    #resolve(value){return this.#options.some(match=>match.value===value&&!match.disabled)?value:'';}
    #restore(){
      this.#edited=false;
      this.#input.value=this.#options.find(option=>option.value===this.#value)?.label||'';
      this.#sync();
    }
    #search(){
      if (this.#disabled) return;
      this.#edited=true;
      this.#show(this.#input.value);
      this.#sync();
    }
    #show(query){
      if (this.#disabled) return;
      this.#open=true;
      const terms=simplify(query).trim().split(/\s+/).filter(Boolean);
      this.#matches=this.#options.filter(option=>{
        const searchable=simplify([option.label,option.note,...option.aliases].join(' '));
        return terms.every(term=>searchable.includes(term));
      });
      const selected=this.#matches.findIndex(option=>option.value===this.#value&&!option.disabled);
      this.#index=selected>=0?selected:this.#matches.findIndex(option=>!option.disabled);
      this.#draw();
    }
    #draw(){
      this.#popup.hidden=!this.#open;
      this.#input.setAttribute('aria-expanded',String(this.#open));
      this.#openButton.setAttribute('aria-label',this.#open?'Hide fruit options':'Show fruit options');
      if (!this.#open) {
        this.#input.removeAttribute('aria-activedescendant');
        this.#list.replaceChildren();
        this.#statusText.textContent='';
        return;
      }
      this.#list.replaceChildren(...this.#matches.map((option,i)=>{
        const row=make('li');
        row.id='orchard-option-'+i;
        row.setAttribute('role','option');
        row.setAttribute('aria-selected',String(option.value===this.#value));
        row.setAttribute('aria-disabled',String(option.disabled===true));
        const copy=make('span');
        copy.append(make('span','option-label',option.label));
        if (option.note) copy.append(make('span','option-note',option.note));
        row.append(copy);
        row.addEventListener('pointerdown',e=>e.preventDefault());
        row.addEventListener('click',()=>{if (!option.disabled) this.#set(option.value,true);});
        return row;
      }));
      const count=this.#matches.filter(option=>!option.disabled).length;
      const message=count?count+(count===1?' choice':' choices'):'No available fruit matches';
      this.#status.textContent=message;
      this.#statusText.textContent=message;
      this.#highlight(false);
    }
    #highlight(scroll){
      const active=this.#list.children[this.#index];
      for (const row of this.#list.children) row.toggleAttribute('data-active',row===active);
      if (active) {
        this.#input.setAttribute('aria-activedescendant',active.id);
        if (scroll) active.scrollIntoView({block:'nearest'});
      } else this.#input.removeAttribute('aria-activedescendant');
    }
    #key(event){
      if (this.#disabled || event.isComposing) return;
      if (event.key==='Escape' && this.#open) {
        event.preventDefault();event.stopPropagation();this.#close();return;
      }
      if (event.key==='Enter' && this.#open) {
        event.preventDefault();
        const active=this.#matches[this.#index];
        if (active && !active.disabled) this.#set(active.value,true);
        return;
      }
      if (event.key!=='ArrowDown' && event.key!=='ArrowUp') return;
      event.preventDefault();
      const firstOpen=!this.#open;
      if (firstOpen) this.#show(this.#edited?this.#input.value:'');
      const enabled=this.#matches.map((x,i)=>x.disabled?-1:i).filter(i=>i>=0);
      if (!enabled.length) return;
      const i=enabled.indexOf(this.#index);
      this.#index=firstOpen
        ? (event.key==='ArrowUp'?enabled.at(-1):enabled[i]??enabled[0])
        : enabled[(i+(event.key==='ArrowDown'?1:-1)+enabled.length)%enabled.length];
      this.#highlight(true);
    }
    #close(){
      this.#open=false;
      this.#index=-1;
      this.#draw();
      this.#restore();
    }
    #set(value,user){
      const previousValue=this.#value;
      this.#value=value;
      if (user) this.#explicitValue=true;
      this.#close();
      if (!user || previousValue===value) return;
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.#cradle.removeAttribute('data-flash');
        void this.#cradle.offsetWidth;
        this.#cradle.setAttribute('data-flash','');
      }
      const sound=window.PulpKit?.Sound;
      if (sound && sound.on!==false) {
        try {
          sound.unlock?.();
          sound.playBezelTick?.(Boolean(value));
          if (value) {
            sound.playWetKiss?.(.08,.29);
            sound.playCeramicSettle?.(.08);
          }
        } catch { /* Do not interrupt selection for foley. */ }
      }
      for (const type of ['input','change']) this.dispatchEvent(new CustomEvent(type,{
        detail:{value,previousValue},bubbles:true,composed:true,
      }));
    }
    #sync(){
      this.#label.textContent=this.getAttribute('label')?.trim()||'Search the orchard';
      this.#input.placeholder=this.getAttribute('placeholder')||'Try citrus, green, or fig';
      this.#input.disabled=this.#disabled;
      this.#openButton.disabled=this.#disabled;
      this.#clearButton.disabled=this.#disabled||!this.#value;
      const required=this.hasAttribute('required');
      this.#input.setAttribute('aria-required',String(required));
      const selection=this.#options.find(option=>option.value===this.#value);
      const dirty=this.#edited && this.#input.value!==selection?.label;
      const value=this.#disabled||dirty||!selection?null:this.#value;
      this.#form.setFormValue(value,this.#value);
      if (!this.#disabled && required && !value) this.#form.setValidity({valueMissing:true},'Choose an orchard fruit.',this.#input);
      else this.#form.setValidity({});
    }
  }

  customElements.define(tag,OrchardCombobox);
})();
