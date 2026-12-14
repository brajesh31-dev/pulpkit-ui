export interface PulpKitHarvest extends HTMLElement {
  value: [number, number];
}
export interface HarvestChangeDetail {
  value: [number, number];
}
declare global {
  interface HTMLElementTagNameMap {
    'pulpkit-harvest': PulpKitHarvest;
  }
}
