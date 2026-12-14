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
  const tag='pulpkit-zest-choice';
  if (customElements.get(tag)) return;
  const make=(tag,cls,text)=>{
    const node=document.createElement(tag);
    if(cls) node.className=cls;
    if(text != null) node.textContent=text;
    return node;
  };
  const styles=`
:host{display:block;color:#3b281d;font:1rem/1.4 system-ui,sans-serif}
*{box-sizing:border-box}
fieldset{margin:0;min-inline-size:0;border:1px solid #c1a78f;border-radius:1rem;padding:.62rem .65rem .76rem;background:radial-gradient(ellipse at 15% 0,#fffaf0,#eee0d0);box-shadow:0 .55rem 1.15rem #79543121,inset 0 1px #fff}
legend{padding:0 .3rem;font:700 1.08rem/1.2 Georgia,serif}
.rail{position:relative;isolation:isolate;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px;border-radius:.87rem;padding:.2rem;border:1px solid #c3a286;background:linear-gradient(#dfcab6,#f5ebdf);box-shadow:inset 0 2px 4px #67412537}
.shuttle{position:absolute;z-index:-1;inset-block:.2rem;inset-inline-start:.2rem;width:calc((100% - .4rem)/3);transform:translateX(calc(var(--seat,0) * var(--travel,100%)));border-radius:.7rem;border:1px solid #99543b;background:radial-gradient(ellipse at 45% 0%,#fff7bb,transparent 75%),linear-gradient(#f7e7ce,#ead09e);box-shadow:0 2px 4px #82503469,inset 0 1px #fff;pointer-events:none}
.rail:dir(rtl){--travel:-100%}
.rail[data-empty] .shuttle{visibility:hidden}
label{display:grid;grid-template-columns:auto 1fr;align-content:center;align-items:center;gap:4px;min-height:2.75rem;cursor:pointer;padding:.28rem .3rem;border-radius:.63rem;font-size:clamp(.72rem,2.4vw,.88rem);font-weight:620}
label:has(input:focus-visible){outline:3px solid #254957;outline-offset:1px}
label:has(input:checked){color:#653322;font-weight:770}
label:has(input:disabled){opacity:.57;cursor:not-allowed}
input{inline-size:.85rem;block-size:.85rem;margin:0;accent-color:#8b4b2b;flex:none}
.status{margin:.54rem .14rem 0;color:#654636;font-size:.8rem}
@media(prefers-reduced-motion:no-preference){.rail[data-armed] .shuttle{transition:transform .52s linear(0,.18 7%,.61 17%,.9 27%,1.04 41%,1.06 49%,1 70%,.998 82%,1)}}
@media(forced-colors:active){fieldset,.rail{border:1px solid CanvasText}.shuttle{display:none}label:has(input:checked){outline:1px solid Highlight}}
`;
  const choices=[
    ['soft','Soft','Fine zest aroma'],
    ['bright','Bright','Balanced press'],
    ['intense','Intense','Full rind oils'],
  ];
  let groupCount=0;
  class ZestChoice extends HTMLElement {
    static formAssociated=true;
    static observedAttributes=['value','label','disabled','required'];
    #form=this.attachInternals();
    #fieldset;
    #legend;
    #rail;
    #status;
    #controls=[];
    #value='';
    #disabled=false;
    constructor(){
      super();
      const shadow=this.attachShadow({mode:'open'});
      const group='pulpkit-zest-choice-'+(++groupCount);
      this.#fieldset=make('fieldset');
      this.#legend=make('legend');
      this.#rail=make('div','rail');
      const shuttle=make('span','shuttle');
      shuttle.setAttribute('aria-hidden','true');
      this.#rail.append(shuttle);
      this.#controls=choices.map(([value,label])=>{
        const plate=make('label');
        const input=make('input');
        input.type='radio'; input.name=group; input.value=value;
        plate.append(input,make('span','',label));
        this.#rail.append(plate);
        input.addEventListener('input',event=>event.stopPropagation());
        input.addEventListener('change',event=>{
          event.stopPropagation();
          if (!input.checked||this.#fieldset.disabled||this.#value===value) return;
          const previousValue=this.#value;
          this.#rail.setAttribute('data-armed','');
          this.value=value;
          const sound=window.PulpKit?.Sound;
          if(sound&&sound.on!==false) try {
            sound.unlock?.(); sound.playBezelTick?.(true,(choices.findIndex(choice=>choice[0]===value)-1)*.22);
            sound.playCeramicSettle?.();
          } catch { /* Core audio is optional. */ }
          for(const type of ['input','change']) this.dispatchEvent(new CustomEvent(type,{
            bubbles:true,composed:true,detail:{value,previousValue},
          }));
        });
        return input;
      });
      this.#status=make('p','status');
      this.#status.setAttribute('role','status');
      this.#fieldset.append(this.#legend,this.#rail,this.#status);
      shadow.append(make('style','',styles),this.#fieldset);
    }
    connectedCallback(){
      if(Object.hasOwn(this,'value')){
        const value=this.value; delete this.value; this.value=value;
      }
      this.#sync();
    }
    attributeChangedCallback(name,old,next){
      if(old===next) return;
      if(name==='value'){
        this.#rail.removeAttribute('data-armed');
        this.value=next;
      } else this.#sync();
    }
    get value(){return this.#value;}
    set value(value){
      this.#value=choices.some(choice=>choice[0]===value)?value:'';
      this.#sync();
    }
    formResetCallback(){this.#rail.removeAttribute('data-armed');this.value=this.getAttribute('value');}
    formDisabledCallback(disabled){this.#disabled=disabled;this.#sync();}
    formStateRestoreCallback(value){this.value=value;}
    checkValidity(){return this.#form.checkValidity();}
    reportValidity(){return this.#form.reportValidity();}
    #sync(){
      const disabled=this.#disabled||this.hasAttribute('disabled');
      this.#fieldset.disabled=disabled;
      this.#legend.textContent=this.getAttribute('label')?.trim()||'Choose a zest intensity';
      const index=choices.findIndex(choice=>choice[0]===this.#value);
      for (const [i,input] of this.#controls.entries()) input.checked=i===index;
      this.#rail.toggleAttribute('data-empty',index<0);
      this.#rail.style.setProperty('--seat',String(Math.max(0,index)));
      this.#status.textContent=index<0?'No setting chosen':choices[index][2];
      this.#form.setFormValue(disabled||index<0?null:this.#value,this.#value);
      if(index<0&&!disabled&&this.hasAttribute('required')) this.#form.setValidity({valueMissing:true},'Choose a zest intensity.',this.#controls[0]);
      else this.#form.setValidity({});
    }
  }
  customElements.define(tag,ZestChoice);
})();
