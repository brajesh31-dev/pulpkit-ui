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
  const tag = 'pulpkit-preserve-palette';
  if (customElements.get(tag)) return;

  const shelf = new Map([
    ['orchard', { label:'Orchard jam', colors:['#cf4b40','#efb540','#824963'], amounts:[46,34,20] }],
    ['citrus', { label:'Citrus marmalade', colors:['#eacc56','#da7032','#ef9e39'], amounts:[38,37,25] }],
    ['garden', { label:'Garden conserve', colors:['#7d9544','#da5366','#623e61'], amounts:[41,33,26] }],
  ]);
  const make=(type,cls,value)=>{
    const node=document.createElement(type);
    if(cls) node.className=cls;
    if(value!=null) node.textContent=value;
    return node;
  };
  const css=`
:host{display:block;color:#412c25;font:1rem/1.45 system-ui,sans-serif}
*{box-sizing:border-box}
.board{display:grid;gap:.62rem;padding:.75rem;border:1px solid #c4aa94;border-radius:1rem;background:radial-gradient(ellipse at 24% 0,#fffaf0,#efe3d6);box-shadow:0 .58rem 1rem #67432e22,inset 0 1px #fff}
label{display:block;font:700 1.1rem/1.2 Georgia,serif}
.controls{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.45rem}
select,button{max-inline-size:100%;min-block-size:2.75rem;border:1px solid #aa7d63;border-radius:.63rem;background:#fffbf3;color:#482c23;padding:.32rem .56rem;font:600 .82rem system-ui}
button{background:linear-gradient(#f9e6d2,#ecc4aa);cursor:pointer}
:focus-visible{outline:3px solid #254957;outline-offset:2px}
.wells{display:grid;gap:.25rem;grid-template-columns:repeat(3,minmax(0,1fr));margin:0;padding:0;list-style:none}
.well{display:grid;place-items:center;min-width:0;gap:.25rem;padding:.35rem;border:1px solid #bea18a;border-radius:.72rem;background:radial-gradient(ellipse at 43% 0,#fff9ed,#e7d4be);box-shadow:inset 0 1px #fff;font-size:.77rem;font-weight:640;text-align:center}
.glaze{position:relative;isolation:isolate;overflow:hidden;width:100%;height:clamp(1.35rem,6vw,2.4rem);border-radius:.42rem;border:1px solid #855b4a66;background:radial-gradient(ellipse at 30% 18%,#fff9eea0,transparent 42%),linear-gradient(112deg,#43160048,transparent 40%,#43160024),var(--glaze);box-shadow:inset 0 2px 3px #50281566,inset 0 -1px #ffffff65}
.glaze::after{content:"";position:absolute;inset:0;background:linear-gradient(125deg,transparent 5%,#fffce089 48%,transparent 75%);opacity:0}
.ink{overflow-wrap:anywhere}
.status{margin:0;color:#694d40;font-size:.79rem}
@media(prefers-reduced-motion:no-preference){.board[data-batch] .glaze{animation:batch .66s cubic-bezier(.2,.78,.32,1) both;animation-delay:calc(var(--well-index,0) * 50ms)}.board[data-batch] .glaze::after{animation:shine .84s ease-out both}}
@keyframes batch{0%{transform:scale(.93,.42);filter:saturate(.62)}40%{transform:scale(1.03,.88)}68%{transform:scale(.99,1.055)}100%{transform:none}}
@keyframes shine{0%{opacity:0;transform:translateX(-95%)}34%{opacity:.85}100%{opacity:0;transform:translateX(80%)}}
@media(forced-colors:active){.well,.glaze{border-color:CanvasText}.glaze::after{display:none}}
`;
  class PreservePalette extends HTMLElement {
    static formAssociated=true;
    static observedAttributes=['value','disabled','label'];
    #form=this.attachInternals();
    #board;
    #label;
    #select;
    #seal;
    #wells;
    #status;
    #value='orchard';
    #draft='orchard';
    #disabled=false;
    constructor(){
      super();
      this.#board=make('div','board');
      this.#label=make('label');
      this.#label.htmlFor='recipe';
      const actions=make('div','controls');
      this.#select=make('select');
      this.#select.id='recipe';
      for(const [key,recipe] of shelf) {
        const option=make('option','',recipe.label);
        option.value=key;
        this.#select.append(option);
      }
      this.#seal=make('button','','Seal palette');
      this.#seal.type='button';
      actions.append(this.#select,this.#seal);
      this.#wells=make('ul','wells');
      this.#wells.setAttribute('aria-label','Committed glaze colors and ratios');
      this.#status=make('p','status');
      this.#status.setAttribute('role','status');
      this.#board.append(this.#label,actions,this.#wells,this.#status);
      this.attachShadow({mode:'open'}).append(make('style','',css),this.#board);
      this.#select.addEventListener('input',event=>event.stopPropagation());
      this.#select.addEventListener('change',event=>{
        event.stopPropagation();
        this.#draft=this.#select.value;
        this.#sync(false);
      });
      this.#seal.addEventListener('click',()=>this.#commit());
    }
    connectedCallback(){
      if(Object.hasOwn(this,'value')){
        const queued=this.value;
        delete this.value;
        this.value=queued;
      }
      this.#sync(true);
    }
    attributeChangedCallback(name,old,next){
      if(old===next) return;
      if(name==='value') this.value=next;
      else this.#sync(false);
    }
    get value(){return this.#value;}
    set value(value){
      this.#value=shelf.has(value)?value:'orchard';
      this.#draft=this.#value;
      this.#board.removeAttribute('data-batch');
      this.#sync(true);
    }
    get palette(){
      const {label,colors,amounts}=shelf.get(this.#value);
      return {label,colors:[...colors],amounts:[...amounts]};
    }
    formDisabledCallback(disabled){this.#disabled=disabled;this.#sync(false);}
    formResetCallback(){this.value=this.getAttribute('value');}
    formStateRestoreCallback(value){this.value=value;}
    #sync(paint){
      const disabled=this.#disabled||this.hasAttribute('disabled');
      const current=shelf.get(this.#value), draft=shelf.get(this.#draft);
      this.#label.textContent=this.getAttribute('label')?.trim()||'Preserve recipe';
      this.#select.value=this.#draft;
      this.#select.disabled=disabled;
      this.#seal.disabled=disabled;
      if(paint){
        this.#wells.replaceChildren(...current.colors.map((color,index)=>{
          const well=make('li','well');
          const glaze=make('span','glaze');
          glaze.style.setProperty('--glaze',color);
          glaze.style.setProperty('--well-index',String(index));
          glaze.setAttribute('aria-hidden','true');
          well.append(glaze,make('span','ink',color.toUpperCase()+' · '+current.amounts[index]+'%'));
          return well;
        }));
      }
      this.#status.textContent=this.#draft===this.#value?current.label+' sealed':draft.label+' ready to seal';
      this.#form.setFormValue(disabled?null:this.#value);
    }
    #commit(){
      if(this.#seal.disabled) return;
      const previousValue=this.#value;
      this.#value=this.#draft;
      this.#board.removeAttribute('data-batch');
      this.#sync(true);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches) this.#board.setAttribute('data-batch','');
      const sound=window.PulpKit?.Sound;
      if(sound&&sound.on!==false) try {
        sound.unlock?.();sound.playWetKiss?.(0,.36);sound.playCeramicSettle?.();
      } catch { /* The recipe is committed even when optional audio is unavailable. */ }
      const detail={value:this.#value,previousValue,...this.palette};
      if(previousValue!==this.#value) for(const type of ['input','change']) this.dispatchEvent(new CustomEvent(type,{detail,bubbles:true,composed:true}));
      this.dispatchEvent(new CustomEvent('pulpkit-seal',{detail,bubbles:true,composed:true}));
    }
  }
  customElements.define(tag,PreservePalette);
})();
