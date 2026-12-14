export interface PectinChipOption {
  value: string;
  label: string;
  tone?: string;
  disabled?: boolean;
}
export interface PectinChipChangeDetail {
  selected: string[];
  previousSelected: string[];
  value: string;
  checked: boolean;
}
export interface PulpKitPectinChips extends HTMLElement {
  selected: string[];
  options: PectinChipOption[];
  checkValidity(): boolean;
  reportValidity(): boolean;
}
declare global {
  interface HTMLElementTagNameMap {
    'pulpkit-pectin-chips': PulpKitPectinChips;
  }
}
