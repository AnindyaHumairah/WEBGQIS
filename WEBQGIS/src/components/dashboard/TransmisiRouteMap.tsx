'use client';

import { useEffect, useMemo } from 'react';
import { CircleMarker, MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { TransmisiPoint } from '@/types/api/transmisi';

import { createMapSymbolIcon } from './MapSymbol';
import { TransmisiLines } from './TransmisiLines';

function MapEvents({ onAddPoint }: { onAddPoint: ((point: TransmisiPoint) => void) | null }) {
  useMapEvents({
    click(event) {
      onAddPoint?.({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });
  return null;
}

function DefaultMapView({
  coordinates,
  center,
  zoom,
}: {
  coordinates: [number, number][];
  center: [number, number];
  zoom: number;
}) {
  const map = useMap();
  const [centerLatitude, centerLongitude] = center;
  const hasRoute = coordinates.length >= 2;
  useEffect(() => {
    if (!hasRoute) map.setView([centerLatitude, centerLongitude], zoom);
  }, [centerLatitude, centerLongitude, hasRoute, map, zoom]);
  return null;
}

function FitRoute({ coordinates }: { coordinates: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (coordinates.length >= 2)
      map.fitBounds(
        coordinates.map(([lng, lat]) => [lat, lng]),
        { padding: [32, 32], maxZoom: 12 }
      );
  }, [coordinates, map]);
  return null;
}

export default function TransmisiRouteMap({
  origin,
  destination,
  waypoints,
  routeCoordinates,
  type,
  onAddPoint,
}: {
  origin: TransmisiPoint | null;
  destination: TransmisiPoint | null;
  waypoints: TransmisiPoint[];
  routeCoordinates: TransmisiPoint[];
  type: TransmissionType;
  onAddPoint: ((point: TransmisiPoint) => void) | null;
}) {
  const { settings } = usePublicSystemSettings();
  const defaultCenter: [number, number] = [settings.mapCenterLat, settings.mapCenterLng];
  // Render the exact generated/saved geometry; never create a client-side fallback line.
  const coordinates: [number, number][] = routeCoordinates.map((point) => [point.lng, point.lat]);
  const color = getTransmissionStyle(type).lineColor;
  const endpointIcon = useMemo(() => createMapSymbolIcon('gardu-induk'), []);

  return (
    <MapContainer
      center={defaultCenter}
      zoom={settings.mapDefaultZoom}
      minZoom={6}
      maxZoom={18}
      scrollWheelZoom={false}
      className="h-full min-h-[300px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapEvents onAddPoint={onAddPoint} />
      <DefaultMapView
        coordinates={coordinates}
        center={defaultCenter}
        zoom={settings.mapDefaultZoom}
      />
      <FitRoute coordinates={coordinates} />
      {origin ? <Marker position={[origin.lat, origin.lng]} icon={endpointIcon} /> : null}
      {destination ? (
        <Marker position={[destination.lat, destination.lng]} icon={endpointIcon} />
      ) : null}
      {waypoints.map((point, index) => (
        <CircleMarker
          key={`${index}-${point.lat}-${point.lng}`}
          center={[point.lat, point.lng]}
          radius={5}
          pathOptions={{ color, fillColor: color, fillOpacity: 0.95 }}
        />
      ))}
      {coordinates.length >= 2 ? <TransmisiLines coordinates={coordinates} type={type} /> : null}
    </MapContainer>
  );
}
