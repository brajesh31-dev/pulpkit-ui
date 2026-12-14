export interface CitrusTabsChangeDetail {
  value: string;
  previousValue: string;
}

export interface PulpKitCitrusTabs extends HTMLElement {
  value: string;
}

declare global {
  interface HTMLElementTagNameMap {
    'pulpkit-citrus-tabs': PulpKitCitrusTabs;
  }
}
