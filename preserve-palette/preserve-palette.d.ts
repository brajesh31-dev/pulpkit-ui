export type PreserveRecipe = 'orchard' | 'citrus' | 'garden';
export interface PreserveColors { label: string; colors: string[]; amounts: number[]; }
export interface PreserveSealDetail extends PreserveColors { value: PreserveRecipe; previousValue: PreserveRecipe; }
export interface PulpKitPreservePalette extends HTMLElement {
  value: PreserveRecipe;
  readonly palette: PreserveColors;
}
declare global {
  interface HTMLElementTagNameMap { 'pulpkit-preserve-palette': PulpKitPreservePalette; }
}
