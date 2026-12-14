export interface PeelRadioOption {
  value: string;
  label: string;
  note?: string;
  tone?: 'yuzu' | 'orange' | 'lime';
  disabled?: boolean;
}

export interface PeelRadioChangeDetail {
  value: string;
  previousValue: string;
}

export interface PulpKitPeelRadio extends HTMLElement {
  options: PeelRadioOption[];
  value: string;
  checkValidity(): boolean;
  reportValidity(): boolean;
}

declare global {
  interface HTMLElementTagNameMap {
    'pulpkit-peel-radio': PulpKitPeelRadio;
  }
}
