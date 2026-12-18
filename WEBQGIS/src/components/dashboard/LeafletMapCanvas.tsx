'use client';

import L from 'leaflet';
import { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';

import { createMapSymbolIcon, type MapSymbolName } from '@/components/dashboard/MapSymbol';
import { getPembangkitSymbolClass, getPembangkitSymbolLabel } from '@/configs/pembangkit.config';
import { getTransmissionStyle } from '@/configs/transmisi.config';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { GarduIndukMapItem } from '@/types/api/gardu-induk';
import type { PembangkitMapItem } from '@/types/api/pembangkit';
import type { TransmisiMapItem } from '@/types/api/transmisi';

import { TransmisiLines } from './TransmisiLines';

type MapPoint = { lat: number; lng: number };

function makeMarkerIcon(category: string, size = 28) {
  const modifier = category.toLowerCase().replaceAll('_', '-');
  const symbols: Partial<Record<string, MapSymbolName>> = {
    'gardu-induk': 'gardu-induk',
    official: 'gardu-induk',
    kit: 'kit',
    pltd: 'pltd',
    ebt: 'ebt',
  };
  const symbol = symbols[modifier];
  if (symbol) return createMapSymbolIcon(symbol, size);

  return L.divIcon({
    className: 'webgis-marker-wrapper',
    html: `<span class="webgis-marker webgis-marker--${modifier}"></span>`,
    iconSize: [size, size + 8],
    iconAnchor: [size / 2, size + 7],
    popupAnchor: [0, -(size + 4)],
  });
}

type InfrastructurePoint =
  | {
      key: string;
      kind: 'gardu-induk';
      position: [number, number];
      item: GarduIndukMapItem;
    }
  | {
      key: string;
      kind: 'pembangkit';
      position: [number, number];
      item: PembangkitMapItem;
    };

type InfrastructureIcons = {
  OFFICIAL: L.DivIcon;
  KIT: L.DivIcon;
  PLTD: L.DivIcon;
  EBT: L.DivIcon;
  PEMBANGKIT_LEGACY: L.DivIcon;
};

function clusterInfrastructurePoints(points: InfrastructurePoint[], map: L.Map, zoom: number) {
  const radius = zoom <= 8 ? 42 : zoom <= 11 ? 36 : 30;
  const projected = points.map((point) => map.project(L.latLng(point.position), zoom));
  const parents = points.map((_, index) => index);
  const findRoot = (index: number): number => {
    if (parents[index] !== index) parents[index] = findRoot(parents[index]);
    return parents[index];
  };
  const join = (first: number, second: number) => {
    const firstRoot = findRoot(first);
    const secondRoot = findRoot(second);
    if (firstRoot !== secondRoot) parents[secondRoot] = firstRoot;
  };
  const buckets = new Map<string, number[]>();

  projected.forEach((point, index) => {
    const cellX = Math.floor(point.x / radius);
    const cellY = Math.floor(point.y / radius);

    for (let offsetX = -1; offsetX <= 1; offsetX += 1) {
      for (let offsetY = -1; offsetY <= 1; offsetY += 1) {
        const nearby = buckets.get(`${cellX + offsetX}:${cellY + offsetY}`) ?? [];
        nearby.forEach((otherIndex) => {
          if (point.distanceTo(projected[otherIndex]) <= radius) join(index, otherIndex);
        });
      }
    }

    const key = `${cellX}:${cellY}`;
    buckets.set(key, [...(buckets.get(key) ?? []), index]);
  });

  const groups = new Map<number, InfrastructurePoint[]>();
  points.forEach((point, index) => {
    const root = findRoot(index);
    groups.set(root, [...(groups.get(root) ?? []), point]);
  });
  return [...groups.values()];
}

function ClusteredInfrastructureMarkers({
  garduIndukItems,
  pembangkitItems,
  onEditGarduInduk,
  onEditPembangkit,
}: {
  garduIndukItems: GarduIndukMapItem[];
  pembangkitItems: PembangkitMapItem[];
  onEditGarduInduk?: (id: number) => void;
  onEditPembangkit?: (id: number) => void;
}) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  const points = useMemo<InfrastructurePoint[]>(
    () => [
      ...garduIndukItems.map((item) => ({
        key: `gi-${item.id}`,
        kind: 'gardu-induk' as const,
        position: [item.latitude, item.longitude] as [number, number],
        item,
      })),
      ...pembangkitItems.map((item) => ({
        key: `pembangkit-${item.id}`,
        kind: 'pembangkit' as const,
        position: [item.latitude, item.longitude] as [number, number],
        item,
      })),
    ],
    [garduIndukItems, pembangkitItems]
  );
  const giSize = zoom <= 7 ? 22 : zoom <= 10 ? 24 : 28;
  const assetSize = zoom <= 7 ? 24 : zoom <= 10 ? 26 : 28;
  const icons = useMemo<InfrastructureIcons>(
    () => ({
      OFFICIAL: makeMarkerIcon('official', giSize),
      KIT: makeMarkerIcon('kit', assetSize),
      PLTD: makeMarkerIcon('pltd', assetSize),
      EBT: makeMarkerIcon('ebt', assetSize),
      PEMBANGKIT_LEGACY: makeMarkerIcon('pembangkit', assetSize),
    }),
    [assetSize, giSize]
  );
  const groups = useMemo(() => clusterInfrastructurePoints(points, map, zoom), [map, points, zoom]);

  return (
    <>
      {groups.map((group) => {
        if (group.length > 1) {
          const latitude =
            group.reduce((total, point) => total + point.position[0], 0) / group.length;
          const longitude =
            group.reduce((total, point) => total + point.position[1], 0) / group.length;
          const clusterIcon = L.divIcon({
            className: 'webgis-cluster-marker',
            html: `<span>${group.length}</span>`,
            iconSize: [36, 36],
            iconAnchor: [18, 18],
          });

          return (
            <Marker
              key={`cluster-${group.map((point) => point.key).join('-')}`}
              position={[latitude, longitude]}
              icon={clusterIcon}
              eventHandlers={{
                click: () =>
                  map.fitBounds(L.latLngBounds(group.map((point) => point.position)).pad(0.35), {
                    maxZoom: Math.min(17, map.getZoom() + 3),
                    padding: [28, 28],
                  }),
              }}
            >
              <Popup>
                <div className="min-w-40 space-y-2">
                  <p className="font-semibold">{group.length} titik infrastruktur berdekatan</p>
                  <p className="text-xs text-muted-foreground">
                    Perbesar peta untuk melihat titik dan data masing-masing.
                  </p>
                  <ul className="space-y-1 text-xs">
                    {group.map((point) => (
                      <li key={point.key}>
                        {point.kind === 'gardu-induk' ? 'Gardu Induk' : 'Pembangkit'} ·{' '}
                        {point.item.nama}
                      </li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </Marker>
          );
        }

        const point = group[0];
        if (point.kind === 'gardu-induk') {
          const item = point.item;
          return (
            <Marker key={point.key} position={point.position} icon={icons.OFFICIAL}>
              <Popup>
                <div className="min-w-40 space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-primary">
                    Gardu Induk resmi
                  </p>
                  <p className="font-semibold">{item.nama}</p>
                  <p className="text-xs">
                    {item.kabupatenKota.nama} · {item.status.nama}
                  </p>
                  {item.kodeAset ? (
                    <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p>
                  ) : null}
                  {item.keteranganLokasi ? (
                    <p className="text-xs">{item.keteranganLokasi}</p>
                  ) : null}
                  {onEditGarduInduk ? (
                    <button
                      type="button"
                      className="pt-1 text-xs font-semibold text-primary hover:underline"
                      onClick={() => onEditGarduInduk(item.id)}
                    >
                      Lihat / ubah data
                    </button>
                  ) : null}
                </div>
              </Popup>
            </Marker>
          );
        }

        const item = point.item;
        const symbolClass = getPembangkitSymbolClass(item.kelompokSimbol);
        const icon =
          symbolClass === 'kit'
            ? icons.KIT
            : symbolClass === 'pltd'
              ? icons.PLTD
              : symbolClass === 'ebt'
                ? icons.EBT
                : icons.PEMBANGKIT_LEGACY;

        return (
          <Marker key={point.key} position={point.position} icon={icon}>
            <Popup>
              <div className="min-w-40 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-primary">
                  {getPembangkitSymbolLabel(item.kelompokSimbol)}
                </p>
                <p className="font-semibold">{item.nama}</p>
                {item.operator ? (
                  <p className="text-xs">Pemilik/operator: {item.operator}</p>
                ) : null}
                {item.kapasitasTerpasang !== null ? (
                  <p className="text-[10px] opacity-70">Daya mampu: {item.kapasitasTerpasang} MW</p>
                ) : null}
                {onEditPembangkit ? (
                  <button
                    type="button"
                    className="pt-1 text-xs font-semibold text-primary hover:underline"
                    onClick={() => onEditPembangkit(item.id)}
                  >
                    Lihat / ubah data
                  </button>
                ) : null}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
}

function MapInteractions({
  placementMode,
  onMapPointSelected,
  defaultCenter,
  defaultZoom,
  fitToData,
  fitCoordinates,
}: {
  placementMode: boolean;
  onMapPointSelected?: (point: MapPoint) => void;
  defaultCenter: [number, number];
  defaultZoom: number;
  fitToData: boolean;
  fitCoordinates: [number, number][];
}) {
  const map = useMap();
  const [defaultLatitude, defaultLongitude] = defaultCenter;

  useMapEvents({
    click(event) {
      if (placementMode && onMapPointSelected) {
        onMapPointSelected({ lat: event.latlng.lat, lng: event.latlng.lng });
      }
    },
  });

  useEffect(() => {
    if (fitToData && fitCoordinates.length) {
      map.fitBounds(fitCoordinates, { padding: [28, 28], maxZoom: 10 });
    } else {
      map.setView([defaultLatitude, defaultLongitude], defaultZoom);
    }
  }, [defaultLatitude, defaultLongitude, defaultZoom, fitCoordinates, fitToData, map]);

  return null;
}

export default function LeafletMapCanvas({
  placementMode,
  garduIndukItems,
  pembangkitItems,
  transmisiItems,
  onEditGarduInduk,
  onEditPembangkit,
  onMapPointSelected,
  fitToData = false,
}: {
  placementMode: boolean;
  garduIndukItems: GarduIndukMapItem[];
  pembangkitItems: PembangkitMapItem[];
  transmisiItems: TransmisiMapItem[];
  onEditGarduInduk?: (id: number) => void;
  onEditPembangkit?: (id: number) => void;
  onMapPointSelected?: (point: MapPoint) => void;
  fitToData?: boolean;
}) {
  const { settings } = usePublicSystemSettings();
  const defaultCenter: [number, number] = [settings.mapCenterLat, settings.mapCenterLng];
  const fitCoordinates = useMemo<[number, number][]>(
    () => [
      ...garduIndukItems.map((item) => [item.latitude, item.longitude] as [number, number]),
      ...pembangkitItems.map((item) => [item.latitude, item.longitude] as [number, number]),
      ...transmisiItems.flatMap((item) =>
        item.geometri.coordinates.map(([lng, lat]) => [lat, lng] as [number, number])
      ),
    ],
    [garduIndukItems, pembangkitItems, transmisiItems]
  );

  return (
    <MapContainer
      center={defaultCenter}
      zoom={settings.mapDefaultZoom}
      minZoom={6}
      maxZoom={18}
      scrollWheelZoom
      className="z-0 h-full min-h-0 w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapInteractions
        placementMode={placementMode}
        onMapPointSelected={onMapPointSelected}
        defaultCenter={defaultCenter}
        defaultZoom={settings.mapDefaultZoom}
        fitToData={fitToData}
        fitCoordinates={fitCoordinates}
      />
      {/* Previous individual marker rendering has been replaced by clustered markers.
      {garduIndukItems.map((item) => (
        <Marker
          key={`gi-${item.id}`}
          position={[item.latitude, item.longitude]}
          icon={icons.OFFICIAL}
        >
          <Popup>
            <div className="min-w-40 space-y-1">
              <p className="text-[10px] font-bold uppercase tracking-wide text-primary">
                Gardu Induk resmi
              </p>
              <p className="font-semibold">{item.nama}</p>
              <p className="text-xs">
                {item.kabupatenKota.nama} · {item.status.nama}
              </p>
              {item.kodeAset ? (
                <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p>
              ) : null}
              {item.keteranganLokasi ? <p className="text-xs">{item.keteranganLokasi}</p> : null}
              <button
                type="button"
                className="pt-1 text-xs font-semibold text-primary hover:underline"
                onClick={() => onEditGarduInduk(item.id)}
              >
                Lihat / ubah data
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
      {pembangkitItems.map((item) => {
        const symbolClass = getPembangkitSymbolClass(item.kelompokSimbol);
        const icon =
          symbolClass === 'kit'
            ? icons.KIT
            : symbolClass === 'pltd'
              ? icons.PLTD
              : symbolClass === 'ebt'
                ? icons.EBT
                : icons.PEMBANGKIT_LEGACY;

        return (
          <Marker
            key={`pembangkit-${item.id}`}
            position={[item.latitude, item.longitude]}
            icon={icon}
          >
            <Popup>
              <div className="min-w-40 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-primary">
                  {getPembangkitSymbolLabel(item.kelompokSimbol)}
                </p>
                <p className="font-semibold">{item.nama}</p>
                {item.operator ? <p className="text-xs">Pemilik/operator: {item.operator}</p> : null}
                {item.kapasitasTerpasang !== null ? (
                  <p className="text-[10px] opacity-70">Daya mampu: {item.kapasitasTerpasang} MW</p>
                ) : null}
                <button
                  type="button"
                  className="pt-1 text-xs font-semibold text-primary hover:underline"
                  onClick={() => onEditPembangkit(item.id)}
                >
                  Lihat / ubah data
                </button>
              </div>
            </Popup>
          </Marker>
        );
      })}
      */}
      <ClusteredInfrastructureMarkers
        garduIndukItems={garduIndukItems}
        pembangkitItems={pembangkitItems}
        onEditGarduInduk={onEditGarduInduk}
        onEditPembangkit={onEditPembangkit}
      />
      {transmisiItems.map((item) => {
        const style = getTransmissionStyle(item.jenisJalur);
        // Older records may only contain endpoint coordinates. Do not present those
        // straight connectors as routed lines; they can be regenerated from Edit.
        if (
          !['OSRM', 'STRAIGHT', 'GEOGRAPHIC'].includes(item.geometri.routeSource ?? '') ||
          item.geometri.coordinates.length < (item.geometri.routeSource === 'OSRM' ? 3 : 2)
        ) {
          return null;
        }
        return (
          <TransmisiLines
            key={`transmisi-${item.id}`}
            coordinates={item.geometri.coordinates}
            type={item.jenisJalur}
          >
            <Popup>
              <div className="min-w-40 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wide text-primary">
                  {style.label} · {style.voltage}
                </p>
                <p className="font-semibold">{item.namaAtauIdentitas}</p>
                <p className="text-xs">
                  {item.giAsal.nama} → {item.giTujuan.nama}
                </p>
                {item.geometri.estimated ? (
                  <p className="text-[10px] font-semibold text-warning-foreground">
                    Estimasi · OpenStreetMap
                  </p>
                ) : null}
                {item.panjangJalur !== null ? (
                  <p className="text-[10px] opacity-70">
                    Panjang: {item.panjangJalur.toLocaleString('id-ID')} km
                  </p>
                ) : null}
                {item.kodeAset ? (
                  <p className="text-[10px] opacity-70">Kode: {item.kodeAset}</p>
                ) : null}
              </div>
            </Popup>
          </TransmisiLines>
        );
      })}
    </MapContainer>
  );
}
