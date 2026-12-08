'use client';

import L from 'leaflet';

export type MapSymbolName = 'gardu-induk' | 'kit' | 'pltd' | 'ebt';

const symbolMarkup: Record<MapSymbolName, string> = {
  'gardu-induk': '<svg class="map-symbol-svg" viewBox="0 0 40 40" focusable="false"><rect x="4" y="4" width="32" height="32" fill="var(--map-symbol-gi)" stroke="var(--map-symbol-tile-border)" stroke-width="2" /></svg>',
  kit: '<svg class="map-symbol-svg" viewBox="0 0 40 40" focusable="false"><rect x="2" y="2" width="36" height="36" fill="var(--map-symbol-tile)" /><circle cx="20" cy="20" r="14" fill="var(--map-symbol-kit)" /><path d="M8 21c4-10 8-10 12 0s8 10 12 0" fill="none" stroke="var(--map-symbol-kit-mark)" stroke-width="3" stroke-linecap="round" /></svg>',
  pltd: '<svg class="map-symbol-svg" viewBox="0 0 40 40" focusable="false"><rect x="2" y="2" width="36" height="36" fill="var(--map-symbol-tile)" /><circle cx="20" cy="20" r="14" fill="var(--map-symbol-pltd-ring)" /><circle cx="20" cy="20" r="11" fill="var(--map-symbol-pltd-fill)" /><path d="M8 21c4-10 8-10 12 0s8 10 12 0" fill="none" stroke="var(--map-symbol-pltd-mark)" stroke-width="3" stroke-linecap="round" /></svg>',
  ebt: '<svg class="map-symbol-svg" viewBox="0 0 40 40" focusable="false"><rect x="2" y="2" width="36" height="36" fill="var(--map-symbol-tile)" /><circle cx="20" cy="20" r="14" fill="var(--map-symbol-ebt-fill)" stroke="var(--map-symbol-ebt-outline)" stroke-width="3" /><path d="M10 14c6-1 10 13 20 14" fill="none" stroke="var(--map-symbol-ebt-outline)" stroke-width="4" stroke-linecap="round" /></svg>',
};

export function getMapSymbolMarkup(symbol: MapSymbolName) {
  return symbolMarkup[symbol];
}

export function createMapSymbolIcon(symbol: MapSymbolName) {
  return L.divIcon({
    className: 'map-symbol-leaflet',
    html: getMapSymbolMarkup(symbol),
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -18],
  });
}

export function MapSymbolPreview({ symbol }: { symbol: MapSymbolName }) {
  return (
    <span
      aria-hidden="true"
      className="map-symbol-preview"
      dangerouslySetInnerHTML={{ __html: getMapSymbolMarkup(symbol) }}
    />
  );
}
