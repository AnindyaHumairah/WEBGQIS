'use client';

import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { createMapSymbolIcon } from '@/components/dashboard/MapSymbol';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';

function LocationEvents({
  point,
  onChange,
  focusSequence,
  defaultCenter,
  defaultZoom,
}: {
  point: [number, number] | null;
  onChange: (point: [number, number]) => void;
  focusSequence: number;
  defaultCenter: [number, number];
  defaultZoom: number;
}) {
  const map = useMap();
  const [defaultLatitude, defaultLongitude] = defaultCenter;

  useMapEvents({
    click(event) {
      onChange([event.latlng.lat, event.latlng.lng]);
    },
  });

  useEffect(() => {
    if (point && focusSequence > 0)
      map.flyTo(point, Math.max(map.getZoom(), 12), { duration: 0.45 });
  }, [focusSequence, map, point]);

  useEffect(() => {
    if (!point) map.setView([defaultLatitude, defaultLongitude], defaultZoom);
  }, [defaultLatitude, defaultLongitude, defaultZoom, map, point]);

  return null;
}

export default function GarduIndukLocationMap({
  point,
  onChange,
  focusSequence,
  markerType = 'gardu-induk',
  scrollWheelZoom = true,
}: {
  point: [number, number] | null;
  onChange: (point: [number, number]) => void;
  focusSequence: number;
  markerType?: 'gardu-induk' | 'kit' | 'pltd' | 'ebt' | 'pembangkit';
  scrollWheelZoom?: boolean;
}) {
  const { settings } = usePublicSystemSettings();
  const defaultCenter: [number, number] = [settings.mapCenterLat, settings.mapCenterLng];
  const icon = useMemo(
    () =>
      markerType !== 'pembangkit'
        ? createMapSymbolIcon(markerType)
        : L.divIcon({
            className: 'webgis-marker-wrapper',
            html: '<span class="webgis-marker webgis-marker--pembangkit"></span>',
            iconSize: [30, 38],
            iconAnchor: [15, 37],
          }),
    [markerType]
  );

  return (
    <MapContainer
      center={point ?? defaultCenter}
      zoom={point ? 12 : settings.mapDefaultZoom}
      minZoom={6}
      maxZoom={18}
      scrollWheelZoom={scrollWheelZoom}
      className="h-full min-h-56 w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationEvents
        point={point}
        onChange={onChange}
        focusSequence={focusSequence}
        defaultCenter={defaultCenter}
        defaultZoom={settings.mapDefaultZoom}
      />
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
