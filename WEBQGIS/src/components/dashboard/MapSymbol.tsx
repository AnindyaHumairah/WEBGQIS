'use client';

import L from 'leaflet';
import Image from 'next/image';

export type MapSymbolName = 'gardu-induk' | 'kit' | 'pltd' | 'ebt';

const mapSymbolAssets: Record<Exclude<MapSymbolName, 'gardu-induk'>, string> = {
  kit: '/images/map-symbols/map-symbol-kit.png',
  pltd: '/images/map-symbols/map-symbol-pltd.png',
  ebt: '/images/map-symbols/map-symbol-ebt.png',
};

function categoryClass(symbol: MapSymbolName) {
  return `map-symbol-point map-symbol-point--${symbol}`;
}

export function getMapSymbolMarkup(symbol: MapSymbolName) {
  if (symbol === 'gardu-induk') return `<span class="${categoryClass(symbol)}"></span>`;
  return `<span class="${categoryClass(symbol)}"><img class="map-symbol-point__image" src="${mapSymbolAssets[symbol]}" alt="" draggable="false" /></span>`;
}

export function createMapSymbolIcon(symbol: MapSymbolName, size = 34) {
  return L.divIcon({
    className: 'map-symbol-leaflet',
    html: `<span class="map-symbol-leaflet__content" style="--map-symbol-size:${size}px">${getMapSymbolMarkup(symbol)}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2)],
  });
}

export function MapSymbolPreview({ symbol }: { symbol: MapSymbolName }) {
  return (
    <span aria-hidden="true" className="map-symbol-preview">
      <span className={categoryClass(symbol)}>
        {symbol !== 'gardu-induk' ? (
          <Image
            className="map-symbol-point__image"
            src={mapSymbolAssets[symbol]}
            alt=""
            width={20}
            height={20}
            draggable={false}
          />
        ) : null}
      </span>
    </span>
  );
}
