'use client';

import L from 'leaflet';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { Polyline, useMap, useMapEvents } from 'react-leaflet';

import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';

type Coordinates = [number, number][];

function offsetPath(
  map: L.Map,
  coordinates: Coordinates,
  zoom: number,
  offset: number
): [number, number][] {
  const projected = coordinates.map(([lng, lat]) => map.project([lat, lng], zoom));
  const segments = projected.slice(1).map((point, index) => {
    const previous = projected[index];
    const dx = point.x - previous.x;
    const dy = point.y - previous.y;
    const length = Math.hypot(dx, dy) || 1;
    return new L.Point(-dy / length, dx / length);
  });

  const shifted = projected.map((point, index) => {
    let nx: number;
    let ny: number;
    if (index === 0) {
      nx = segments[0].x;
      ny = segments[0].y;
    } else if (index === projected.length - 1) {
      nx = segments.at(-1)!.x;
      ny = segments.at(-1)!.y;
    } else {
      nx = segments[index - 1].x + segments[index].x;
      ny = segments[index - 1].y + segments[index].y;
      const normalLength = Math.hypot(nx, ny);
      if (normalLength < 0.001) {
        nx = segments[index].x;
        ny = segments[index].y;
      } else {
        nx /= normalLength;
        ny /= normalLength;
      }
      const denominator = nx * segments[index].x + ny * segments[index].y;
      const miterLength = Math.min(Math.abs(offset / (denominator || 1)), Math.abs(offset) * 3);
      nx *= miterLength;
      ny *= miterLength;
      const shiftedPoint = map.unproject(
        new L.Point(point.x + nx * Math.sign(offset), point.y + ny * Math.sign(offset)),
        zoom
      );
      return [shiftedPoint.lat, shiftedPoint.lng] as [number, number];
    }

    const shiftedPoint = map.unproject(
      new L.Point(point.x + nx * offset, point.y + ny * offset),
      zoom
    );
    return [shiftedPoint.lat, shiftedPoint.lng] as [number, number];
  });

  return shifted;
}

export function TransmisiLines({
  coordinates,
  type,
  children,
}: {
  coordinates: Coordinates;
  type: TransmissionType;
  children?: ReactNode;
}) {
  const map = useMap();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({
    zoomend() {
      setZoom(map.getZoom());
    },
  });

  const style = getTransmissionStyle(type);
  const centerLine = coordinates.map(([lng, lat]) => [lat, lng] as [number, number]);
  const lines =
    coordinates.length >= 2
      ? [offsetPath(map, coordinates, zoom, -2.5), offsetPath(map, coordinates, zoom, 2.5)]
      : [centerLine];

  return (
    <>
      {lines.map((positions, index) => (
        <Polyline
          key={`${type}-${index}`}
          positions={positions}
          pathOptions={{
            color: style.lineColor,
            weight: 2,
            opacity: 0.95,
            lineCap: 'round',
            lineJoin: 'round',
          }}
        >
          {index === 0 ? children : null}
        </Polyline>
      ))}
    </>
  );
}
