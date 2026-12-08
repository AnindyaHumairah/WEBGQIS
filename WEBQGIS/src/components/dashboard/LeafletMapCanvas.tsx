'use client';

import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { getPembangkitSymbolClass, getPembangkitSymbolLabel } from '@/configs/pembangkit.config';
import { getTransmissionStyle } from '@/configs/transmisi.config';
import { createMapSymbolIcon, type MapSymbolName } from '@/components/dashboard/MapSymbol';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { GarduIndukMapItem } from '@/types/api/gardu-induk';
import type { PembangkitMapItem } from '@/types/api/pembangkit';
import type { TransmisiMapItem } from '@/types/api/transmisi';

import { TransmisiLines } from './TransmisiLines';
import type { WebGISMarker } from './WebGISMapWorkspace';

type MapPoint = { lat: number; lng: number };
type FocusRequest = MapPoint & { sequence: number };

function makeMarkerIcon(category: string) {
  const modifier = category.toLowerCase().replaceAll('_', '-');
  const symbols: Partial<Record<string, MapSymbolName>> = {
    'gardu-induk': 'gardu-induk',
    official: 'gardu-induk',
    kit: 'kit',
    pltd: 'pltd',
    ebt: 'ebt',
  };
  const symbol = symbols[modifier];
  if (symbol) return createMapSymbolIcon(symbol);

  return L.divIcon({
    className: 'webgis-marker-wrapper',
    html: `<span class="webgis-marker webgis-marker--${modifier}"></span>`,
    iconSize: [30, 38],
    iconAnchor: [15, 37],
    popupAnchor: [0, -34],
  });
}

function MapInteractions({
  placementMode,
  onMapPointSelected,
  focusRequest,
  defaultCenter,
  defaultZoom,
}: {
  placementMode: boolean;
  onMapPointSelected: (point: MapPoint) => void;
  focusRequest: FocusRequest | null;
  defaultCenter: [number, number];
  defaultZoom: number;
}) {
  const map = useMap();
  const [defaultLatitude, defaultLongitude] = defaultCenter;

  useMapEvents({
    click(event) {
      if (placementMode) {
        onMapPointSelected({ lat: event.latlng.lat, lng: event.latlng.lng });
      }
    },
  });

  useEffect(() => {
    if (focusRequest) map.flyTo([focusRequest.lat, focusRequest.lng], 13, { duration: 0.65 });
  }, [focusRequest, map]);

  useEffect(() => {
    map.setView([defaultLatitude, defaultLongitude], defaultZoom);
  }, [defaultLatitude, defaultLongitude, defaultZoom, map]);

  return null;
}

export default function LeafletMapCanvas({
  markers,
  draftPoint,
  placementMode,
  focusRequest,
  garduIndukItems,
  pembangkitItems,
  transmisiItems,
  onEditGarduInduk,
  onEditPembangkit,
  onMapPointSelected,
  onMarkerMoved,
}: {
  markers: WebGISMarker[];
  draftPoint: MapPoint | null;
  placementMode: boolean;
  focusRequest: FocusRequest | null;
  garduIndukItems: GarduIndukMapItem[];
  pembangkitItems: PembangkitMapItem[];
  transmisiItems: TransmisiMapItem[];
  onEditGarduInduk: (id: number) => void;
  onEditPembangkit: (id: number) => void;
  onMapPointSelected: (point: MapPoint) => void;
  onMarkerMoved: (id: string, point: MapPoint) => void;
}) {
  const { settings } = usePublicSystemSettings();
  const defaultCenter: [number, number] = [settings.mapCenterLat, settings.mapCenterLng];
  const icons = useMemo(() => ({
    GARDU_INDUK: makeMarkerIcon('gardu-induk'),
    PEMBANGKIT: makeMarkerIcon('pembangkit'),
    TRANSMISI: makeMarkerIcon('transmisi'),
    LAINNYA: makeMarkerIcon('lainnya'),
    DRAFT: makeMarkerIcon('draft'),
    OFFICIAL: makeMarkerIcon('official'),
    KIT: makeMarkerIcon('kit'),
    PLTD: makeMarkerIcon('pltd'),
    EBT: makeMarkerIcon('ebt'),
    PEMBANGKIT_LEGACY: makeMarkerIcon('pembangkit'),
  }), []);

  return (
    <MapContainer
      center={defaultCenter}
      zoom={settings.mapDefaultZoom}
      minZoom={6}
      maxZoom={18}
      scrollWheelZoom
      className="z-0 h-full min-h-[460px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapInteractions
        placementMode={placementMode}
        onMapPointSelected={onMapPointSelected}
        focusRequest={focusRequest}
        defaultCenter={defaultCenter}
        defaultZoom={settings.mapDefaultZoom}
      />
      {garduIndukItems.map((item) => (
        <Marker key={`gi-${item.id}`} position={[item.latitude, item.longitude]} icon={icons.OFFICIAL}>
          <Popup>
            <div className="min-w-40 space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wide text-primary">Gardu Induk resmi</p>
              <p className="font-semibold">{item.nama}</p>
              <p className="text-xs">{item.kabupatenKota.nama} · {item.status.nama}</p>
              {item.kodeAset ? <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p> : null}
              {item.keteranganLokasi ? <p className="text-xs">{item.keteranganLokasi}</p> : null}
              <button type="button" className="pt-1 text-xs font-semibold text-primary hover:underline" onClick={() => onEditGarduInduk(item.id)}>
                Lihat / ubah data
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
      {pembangkitItems.map((item) => {
        const symbolClass = getPembangkitSymbolClass(item.kelompokSimbol);
        const icon = symbolClass === 'kit'
          ? icons.KIT
          : symbolClass === 'pltd'
            ? icons.PLTD
            : symbolClass === 'ebt'
              ? icons.EBT
              : icons.PEMBANGKIT_LEGACY;

        return (
          <Marker key={`pembangkit-${item.id}`} position={[item.latitude, item.longitude]} icon={icon}>
            <Popup>
              <div className="min-w-40 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-primary">{getPembangkitSymbolLabel(item.kelompokSimbol)}</p>
                <p className="font-semibold">{item.nama}</p>
                <p className="text-xs">{item.jenis.nama} | {item.kabupatenKota.nama}</p>
                <p className="text-xs">{item.status.nama}{item.operator ? ` | ${item.operator}` : ''}</p>
                {item.kapasitasTerpasang !== null ? <p className="text-[10px] opacity-70">Kapasitas: {item.kapasitasTerpasang} MW</p> : null}
                {item.kodeAset ? <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p> : null}
                <button type="button" className="pt-1 text-xs font-semibold text-primary hover:underline" onClick={() => onEditPembangkit(item.id)}>
                  Lihat / ubah data
                </button>
              </div>
            </Popup>
          </Marker>
        );
      })}
      {transmisiItems.map((item) => {
        const style = getTransmissionStyle(item.jenisJalur);
        return (
          <TransmisiLines
            key={`transmisi-${item.id}`}
            coordinates={item.geometri.coordinates}
            type={item.jenisJalur}
          >
            <Popup>
              <div className="min-w-40 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-primary">{style.label} · {style.voltage}</p>
                <p className="font-semibold">{item.namaAtauIdentitas}</p>
                <p className="text-xs">{item.pembangkitAsal.nama} → {item.pembangkitTujuan.nama}</p>
                {item.panjangJalur !== null ? <p className="text-[10px] opacity-70">Panjang: {item.panjangJalur.toLocaleString('id-ID')} km</p> : null}
                {item.kodeAset ? <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p> : null}
              </div>
            </Popup>
          </TransmisiLines>
        );
      })}
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={[marker.lat, marker.lng]}
          icon={icons[marker.category]}
          draggable
          eventHandlers={{
            dragend(event) {
              const position = event.target.getLatLng();
              onMarkerMoved(marker.id, { lat: position.lat, lng: position.lng });
            },
          }}
        >
          <Popup>
            <div className="min-w-36">
              <p className="font-semibold">{marker.name}</p>
              {marker.description ? <p className="mt-1 text-xs">{marker.description}</p> : null}
              <p className="mt-1 text-[10px] opacity-70">{marker.lat.toFixed(5)}, {marker.lng.toFixed(5)}</p>
            </div>
          </Popup>
        </Marker>
      ))}
      {draftPoint ? (
        <Marker position={[draftPoint.lat, draftPoint.lng]} icon={icons.DRAFT}>
          <Popup>Lokasi penanda baru</Popup>
        </Marker>
      ) : null}
    </MapContainer>
  );
}
