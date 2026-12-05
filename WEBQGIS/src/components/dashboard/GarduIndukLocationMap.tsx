'use client';

import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';

const ACEH_CENTER: [number, number] = [4.695135, 96.749399];

function LocationEvents({
  point,
  onChange,
  focusSequence,
}: {
  point: [number, number] | null;
  onChange: (point: [number, number]) => void;
  focusSequence: number;
}) {
  const map = useMap();

  useMapEvents({
    click(event) {
      onChange([event.latlng.lat, event.latlng.lng]);
    },
  });

  useEffect(() => {
    if (point && focusSequence > 0) map.flyTo(point, Math.max(map.getZoom(), 12), { duration: 0.45 });
  }, [focusSequence, map, point]);

  return null;
}

export default function GarduIndukLocationMap({
  point,
  onChange,
  focusSequence,
}: {
  point: [number, number] | null;
  onChange: (point: [number, number]) => void;
  focusSequence: number;
}) {
  const icon = useMemo(() => L.divIcon({
    className: 'webgis-marker-wrapper',
    html: '<span class="webgis-marker webgis-marker--gardu-induk"></span>',
    iconSize: [30, 38],
    iconAnchor: [15, 37],
  }), []);

  return (
    <MapContainer center={point ?? ACEH_CENTER} zoom={point ? 12 : 8} minZoom={6} maxZoom={18} className="h-full min-h-56 w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationEvents point={point} onChange={onChange} focusSequence={focusSequence} />
      {point ? (
        <Marker
          position={point}
          icon={icon}
          draggable
          eventHandlers={{
            dragend(event) {
              const position = event.target.getLatLng();
              onChange([position.lat, position.lng]);
            },
          }}
        />
      ) : null}
    </MapContainer>
  );
}
