export type ZestIntensity = '' | 'soft' | 'bright' | 'intense';
export interface ZestChoiceChangeDetail { value: ZestIntensity; previousValue: ZestIntensity; }
export interface PulpKitZestChoice extends HTMLElement {
  value: ZestIntensity;
  checkValidity(): boolean;
  reportValidity(): boolean;
}
declare global {
  interface HTMLElementTagNameMap { 'pulpkit-zest-choice': PulpKitZestChoice; }
}
