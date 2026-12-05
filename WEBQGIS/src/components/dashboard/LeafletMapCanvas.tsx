'use client';

import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import type { GarduIndukMapItem } from '@/types/api/gardu-induk';

import type { WebGISMarker } from './WebGISMapWorkspace';

const ACEH_CENTER: [number, number] = [4.695135, 96.749399];

type MapPoint = { lat: number; lng: number };
type FocusRequest = MapPoint & { sequence: number };

function makeMarkerIcon(category: string) {
  const modifier = category.toLowerCase().replaceAll('_', '-');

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
}: {
  placementMode: boolean;
  onMapPointSelected: (point: MapPoint) => void;
  focusRequest: FocusRequest | null;
}) {
  const map = useMap();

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

  return null;
}

export default function LeafletMapCanvas({
  markers,
  draftPoint,
  placementMode,
  focusRequest,
  garduIndukItems,
  onEditGarduInduk,
  onMapPointSelected,
  onMarkerMoved,
}: {
  markers: WebGISMarker[];
  draftPoint: MapPoint | null;
  placementMode: boolean;
  focusRequest: FocusRequest | null;
  garduIndukItems: GarduIndukMapItem[];
  onEditGarduInduk: (id: number) => void;
  onMapPointSelected: (point: MapPoint) => void;
  onMarkerMoved: (id: string, point: MapPoint) => void;
}) {
  const icons = useMemo(() => ({
    GARDU_INDUK: makeMarkerIcon('gardu-induk'),
    PEMBANGKIT: makeMarkerIcon('pembangkit'),
    TRANSMISI: makeMarkerIcon('transmisi'),
    LAINNYA: makeMarkerIcon('lainnya'),
    DRAFT: makeMarkerIcon('draft'),
    OFFICIAL: makeMarkerIcon('official'),
  }), []);

  return (
    <MapContainer
      center={ACEH_CENTER}
      zoom={8}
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
