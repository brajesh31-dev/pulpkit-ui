export interface OrchardOption {
  value: string;
  label: string;
  note?: string;
  aliases?: string[];
  disabled?: boolean;
}
export interface OrchardChangeDetail {
  value: string;
  previousValue: string;
}
export interface PulpKitOrchardCombobox extends HTMLElement {
  value: string;
  options: OrchardOption[];
  checkValidity(): boolean;
  reportValidity(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'pulpkit-orchard-combobox': PulpKitOrchardCombobox;
  }
}
