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
:host{display:block;max-width:40rem;color:#35231c;font:400 1rem/1.4 system-ui,sans-serif;--paper:#f1eae0}
*{box-sizing:border-box}
fieldset{margin:0;padding:clamp(.9rem,4vw,1.5rem);min-inline-size:0;border:1px solid #ad8b73;border-radius:1.4rem;background:radial-gradient(ellipse at 20% 0%,#fffaf0,transparent 72%),var(--paper);box-shadow:0 .65rem 1.4rem #522a211c,inset 0 1px #fff}
legend{padding:.15rem .55rem;color:#512b21;background:var(--paper);font:700 1.2rem/1.3 Georgia,serif;border-radius:.4rem}
.track{display:grid;gap:.6rem}
.row{display:grid;position:relative}
.radio{position:absolute;inline-size:1px;block-size:1px;opacity:0;margin:0}
.face{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:3rem minmax(0,1fr) auto;gap:.65rem;align-items:center;min-height:3.8rem;padding:.45rem .75rem;border:1px solid #b59a89;border-radius:.85rem;background:linear-gradient(154deg,#fffdf6,#ebd8c7);cursor:pointer}
.face::before{content:"";pointer-events:none;position:absolute;z-index:-1;inset:-100% -20%;opacity:0;background:radial-gradient(ellipse at 31% 59%,var(--pool),transparent 42%);transform:scale(.25) rotate(-9deg);transform-origin:30% 59%}
.radio:checked + .face{border-color:#7b3529;box-shadow:inset 0 0 0 1px #7b3529}
.radio:checked + .face::before{opacity:.61;transform:scale(1) rotate(0)}
.radio:focus-visible + .face{outline:3px solid #263c49;outline-offset:2px}
.radio:disabled + .face{cursor:not-allowed;opacity:.65}
.emblem{position:relative;width:2.7rem;height:2.7rem;border-radius:50%;background:radial-gradient(ellipse at 42% 67%,#79564240,transparent 67%),#e7d2bd;box-shadow:inset 0 2px 7px #61412c44}
.slice{position:absolute;pointer-events:none;inset:.3rem;border-radius:50%;background:
  radial-gradient(circle at 32% 22%,#ffffffb8 0 5%,transparent 19%),
  radial-gradient(circle at 50% 52%,#fff0b6 0 7%,transparent 8%),
  repeating-conic-gradient(from 9deg,#fff0b780 0 3deg,transparent 5deg 43deg),
  radial-gradient(circle,var(--pulp) 0 59%,var(--rind) 62% 72%,#522e1b 95%);
  box-shadow:0 .2rem .35rem #472c23a0,inset 0 1px 2px #fff8}
.slice-a{clip-path:polygon(0 0,47% 0,58% 100%,0 100%)}
.slice-b{clip-path:polygon(47% 0,100% 0,100% 100%,58% 100%)}
.face[data-tone=yuzu]{--pulp:#ffa52d;--rind:#d66a1a;--pool:#f5ac4a}
.face[data-tone=orange]{--pulp:#da514d;--rind:#a23328;--pool:#f18f7e}
.face[data-tone=lime]{--pulp:#aac254;--rind:#647b35;--pool:#bdce82}
.radio:checked + .face .slice-a{transform:translate(-.11rem,.02rem) rotate(-11deg)}
.radio:checked + .face .slice-b{transform:translate(.11rem,-.03rem) rotate(11deg)}
.copy{min-width:0;overflow-wrap:anywhere}.name{display:block;font-weight:700}.note{display:block;color:#59433b;font-size:.85rem}
.flag{border-radius:999px;border:1px solid #836758;padding:.16rem .43rem;color:#61403a;background:#fff7eb;font-size:.72rem;font-weight:700}
.flag::before{content:"○"}.radio:checked + .face .flag::before{content:"✓"}
@media(prefers-reduced-motion:no-preference){
  .row[data-pulse] .face::before{animation:nectar .7s cubic-bezier(.15,.6,.28,1) both}
  .row[data-pulse] .slice-a{animation:peel-a .48s cubic-bezier(.16,.52,.3,1.3) both}
  .row[data-pulse] .slice-b{animation:peel-b .52s cubic-bezier(.16,.52,.3,1.3) both}
}
@keyframes nectar{0%{opacity:.25;transform:scaleX(.14) scaleY(.22) rotate(-9deg)}42%{opacity:.85;transform:scaleX(1.06) scaleY(.85) rotate(-5deg)}100%{opacity:.61;transform:scale(1) rotate(0)}}
@keyframes peel-a{0%{transform:translate(0) rotate(0)}55%{transform:translate(-.22rem,.09rem) rotate(-20deg)}100%{transform:translate(-.11rem,.02rem) rotate(-11deg)}}
@keyframes peel-b{0%{transform:translate(0) rotate(0)}53%{transform:translate(.24rem,-.14rem) rotate(23deg)}100%{transform:translate(.11rem,-.03rem) rotate(11deg)}}
@media(forced-colors:active){
  fieldset,.face,.flag{border-color:CanvasText}
  .radio:checked + .face{border:2px solid Highlight}
  .radio:focus-visible + .face{outline-color:Highlight}
  .emblem{visibility:hidden}
}
`;
  const tag = 'pulpkit-peel-radio';
  if (customElements.get(tag)) return;
  const presets = [
    { value: 'yuzu', label: 'Golden Yuzu', note: 'Bright, aromatic zest', tone: 'yuzu' },
    { value: 'orange', label: 'Blood Orange', note: 'Deep, gently bitter citrus', tone: 'orange' },
    { value: 'lime', label: 'Finger Lime', note: 'Tart pearls and green peel', tone: 'lime' },
  ];
  const tones = new Set(['yuzu', 'orange', 'lime']);
  const make = (tagName, className, text) => {
    const node = document.createElement(tagName);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  class PeelRadioRail extends HTMLElement {
    static formAssociated = true;
    static observedAttributes = ['value', 'disabled', 'required', 'label'];

    #internals = this.attachInternals();
    #group;
    #legend;
    #track;
    #choices = presets;
    #inputs = [];
    #value = '';
    #initialized = false;
    #formDisabled = false;
    #hasLiveValue = false;

    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      this.#group = make('fieldset');
      this.#legend = make('legend', '', 'Choose a citrus');
      this.#track = make('div', 'track');
      this.#group.append(this.#legend, this.#track);
      root.append(make('style', '', CSS), this.#group);
      // Native radios do their own focus and arrow-key handling inside the shadow tree.
      this.#track.addEventListener('input', event => event.stopPropagation());
      this.#track.addEventListener('change', event => {
        event.stopPropagation();
        const input = event.target;
        if (!this.#inputs.includes(input) || !input.checked || input.disabled || this.#disabled) return;
        const prior = this.#value;
        this.value = input.value;
        if (this.#value === prior) return;

        const row = input.parentElement;
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          this.#track.querySelectorAll('[data-pulse]').forEach(active => active.removeAttribute('data-pulse'));
          row.setAttribute('data-pulse', '');
        }

        const sound = window.PulpKit?.Sound;
        if (sound?.on !== false && sound) {
          try {
            sound.unlock?.();
            sound.playBezelTick?.(false);
            sound.playCeramicSettle?.();
          } catch { /* Optional foley must not affect the selection. */ }
        }

        for (const type of ['input', 'change']) {
          this.dispatchEvent(new CustomEvent(type, {
            detail: { value: this.#value, previousValue: prior }, bubbles: true, composed: true,
          }));
        }
      });
      this.#track.addEventListener('keydown', event => {
        if ((event.key !== 'Home' && event.key !== 'End') || this.#disabled) return;
        const enabled = this.#inputs.filter(input => !input.disabled);
        const next = event.key === 'Home' ? enabled[0] : enabled.at(-1);
        if (!next) return;
        event.preventDefault();
        next.focus();
        next.click();
      });
    }

    connectedCallback() {
      if (!this.#initialized) {
        this.#initialized = true;
        for (const name of ['options', 'value']) {
          if (Object.hasOwn(this, name)) {
            const pending = this[name];
            delete this[name];
            this[name] = pending;
          }
        }
        if (!this.#hasLiveValue) this.#value = this.#resolve(this.getAttribute('value'));
        this.#drawOptions();
      }
      this.#sync();
    }

    attributeChangedCallback(name, oldValue, value) {
      if (name === 'value' && oldValue !== value) {
        this.#hasLiveValue = false;
        this.#value = this.#resolve(value);
      }
      this.#sync();
    }

    get #disabled() { return this.#formDisabled || this.hasAttribute('disabled'); }
    get value() { return this.#value; }
    set value(value) {
      this.#hasLiveValue = true;
      this.#value = this.#resolve(value);
      this.#sync();
    }

    get options() { return this.#choices.map(choice => ({ ...choice })); }
    set options(options) {
      if (!Array.isArray(options)) throw new TypeError('Peel Radio Rail options must be an array');
      const seen = new Set();
      const choices = options.map(option => {
        if (!option || typeof option.value !== 'string' || !option.value.trim()
          || seen.has(option.value) || typeof option.label !== 'string' || !option.label.trim()) {
          throw new TypeError('Each option needs a unique nonblank value and a label');
        }
        seen.add(option.value);
        return {
          value: option.value,
          label: option.label,
          note: typeof option.note === 'string' ? option.note : '',
          tone: tones.has(option.tone) ? option.tone : 'yuzu',
          disabled: option.disabled === true,
        };
      });
      this.#choices = choices;
      this.#value = this.#resolve(this.#hasLiveValue ? this.#value : this.getAttribute('value'));
      if (this.#initialized) this.#drawOptions();
      this.#sync();
    }

    formDisabledCallback(disabled) { this.#formDisabled = disabled; this.#sync(); }
    formResetCallback() {
      this.#hasLiveValue = false;
      this.#value = this.#resolve(this.getAttribute('value'));
      this.#sync();
    }
    formStateRestoreCallback(value) { this.value = typeof value === 'string' ? value : ''; }
    checkValidity() { return this.#internals.checkValidity(); }
    reportValidity() { return this.#internals.reportValidity(); }

    #resolve(value) {
      return this.#choices.some(option => option.value === value && !option.disabled) ? value : '';
    }

    #drawOptions() {
      this.#inputs = [];
      const rows = this.#choices.map(choice => {
        const row = make('label', 'row');
        const input = make('input', 'radio');
        input.type = 'radio';
        input.name = 'peel-rail';
        input.value = choice.value;
        const face = make('span', 'face');
        face.dataset.tone = choice.tone;
        const emblem = make('span', 'emblem');
        emblem.setAttribute('aria-hidden', 'true');
        emblem.append(make('span','slice slice-a'), make('span','slice slice-b'));
        const copy = make('span','copy');
        copy.append(make('span','name',choice.label));
        if (choice.note) copy.append(make('span','note',choice.note));
        const flag = make('span','flag');
        flag.setAttribute('aria-hidden','true');
        face.append(emblem,copy,flag);
        row.append(input,face);
        this.#inputs.push(input);
        return row;
      });
      this.#track.replaceChildren(...rows);
    }

    #sync() {
      this.#legend.textContent = this.getAttribute('label')?.trim() || 'Choose a citrus';
      this.#group.disabled = this.#disabled;
      this.#inputs.forEach((input, i) => {
        input.checked = input.value === this.#value;
        input.disabled = this.#disabled || this.#choices[i].disabled === true;
        if (!input.checked) input.parentElement.removeAttribute('data-pulse');
      });
      const optionalValue = !this.#disabled && this.#value ? this.#value : null;
      this.#internals.setFormValue(optionalValue, this.#value);
      if (!this.#disabled && this.hasAttribute('required') && !optionalValue) {
        const target = this.#inputs.find(input => !input.disabled);
        if (target) this.#internals.setValidity({ valueMissing: true }, 'Choose one option.', target);
        else this.#internals.setValidity({ valueMissing: true }, 'Choose one option.');
      } else {
        this.#internals.setValidity({});
      }
    }
  }

  customElements.define(tag, PeelRadioRail);
})();
