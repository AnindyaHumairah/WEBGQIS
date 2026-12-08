'use client';

import L from 'leaflet';
import { useEffect, useMemo } from 'react';
import { CircleMarker, MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import type { PembangkitMarkerClass } from '@/configs/pembangkit.config';
import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { TransmisiPoint } from '@/types/api/transmisi';

import { createMapSymbolIcon } from './MapSymbol';
import { TransmisiLines } from './TransmisiLines';

function MapEvents({ onAddPoint }: { onAddPoint: (point: TransmisiPoint) => void }) {
  useMapEvents({ click(event) { onAddPoint({ lat: event.latlng.lat, lng: event.latlng.lng }); } });
  return null;
}

function DefaultMapView({ coordinates, center, zoom }: { coordinates: [number, number][]; center: [number, number]; zoom: number }) {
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
    if (coordinates.length >= 2) map.fitBounds(coordinates.map(([lng, lat]) => [lat, lng]), { padding: [32, 32], maxZoom: 12 });
  }, [coordinates, map]);
  return null;
}

export default function TransmisiRouteMap({
  origin,
  destination,
  originSymbol,
  destinationSymbol,
  waypoints,
  type,
  onAddPoint,
}: {
  origin: TransmisiPoint | null;
  destination: TransmisiPoint | null;
  originSymbol: PembangkitMarkerClass | null;
  destinationSymbol: PembangkitMarkerClass | null;
  waypoints: TransmisiPoint[];
  type: TransmissionType;
  onAddPoint: (point: TransmisiPoint) => void;
}) {
  const { settings } = usePublicSystemSettings();
  const defaultCenter: [number, number] = [settings.mapCenterLat, settings.mapCenterLng];
  const coordinates: [number, number][] = [
    ...(origin ? [[origin.lng, origin.lat] as [number, number]] : []),
    ...waypoints.map((point) => [point.lng, point.lat] as [number, number]),
    ...(destination ? [[destination.lng, destination.lat] as [number, number]] : []),
  ];
  const color = getTransmissionStyle(type).lineColor;
  const originIcon = useMemo(() => originSymbol && originSymbol !== 'pembangkit'
    ? createMapSymbolIcon(originSymbol)
    : null, [originSymbol]);
  const destinationIcon = useMemo(() => destinationSymbol && destinationSymbol !== 'pembangkit'
    ? createMapSymbolIcon(destinationSymbol)
    : null, [destinationSymbol]);

  const fallbackEndpointIcon = useMemo(() => L.divIcon({
    className: 'webgis-marker-wrapper',
    html: '<span class="webgis-marker webgis-marker--pembangkit"></span>',
    iconSize: [30, 38],
    iconAnchor: [15, 37],
  }), []);

  return (
    <MapContainer center={defaultCenter} zoom={settings.mapDefaultZoom} minZoom={6} maxZoom={18} className="h-full min-h-[300px] w-full">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapEvents onAddPoint={onAddPoint} />
      <DefaultMapView coordinates={coordinates} center={defaultCenter} zoom={settings.mapDefaultZoom} />
      <FitRoute coordinates={coordinates} />
      {origin ? <Marker position={[origin.lat, origin.lng]} icon={originIcon ?? fallbackEndpointIcon} /> : null}
      {destination ? <Marker position={[destination.lat, destination.lng]} icon={destinationIcon ?? fallbackEndpointIcon} /> : null}
      {waypoints.map((point, index) => <CircleMarker key={`${index}-${point.lat}-${point.lng}`} center={[point.lat, point.lng]} radius={5} pathOptions={{ color, fillColor: color, fillOpacity: 0.95 }} />)}
      {coordinates.length >= 2 ? <TransmisiLines coordinates={coordinates} type={type} /> : null}
    </MapContainer>
  );
}
