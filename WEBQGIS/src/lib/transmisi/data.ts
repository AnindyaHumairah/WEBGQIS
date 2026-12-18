import { getTransmissionType, type TransmissionType } from '@/configs/transmisi.config';
import type { Prisma } from '@/generated/prisma/client';

export const transmisiInclude = {
  tegangan: { select: { id: true, nama: true } },
  giAsal: { select: { id: true, nama: true } },
  giTujuan: { select: { id: true, nama: true } },
  sumber: { select: { id: true, namaSumber: true, tanggalData: true } },
  diperbaruiOleh: { select: { id: true, nama: true } },
} satisfies Prisma.TransmisiInclude;

type TransmisiWithRelations = Prisma.TransmisiGetPayload<{ include: typeof transmisiInclude }>;

export function readLineCoordinates(value: Prisma.JsonValue): [number, number][] | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const geometry = value as { type?: unknown; coordinates?: unknown };
  if (
    geometry.type !== 'LineString' ||
    !Array.isArray(geometry.coordinates) ||
    geometry.coordinates.length < 2
  ) {
    return null;
  }

  const coordinates: [number, number][] = [];
  for (const point of geometry.coordinates) {
    if (
      !Array.isArray(point) ||
      point.length < 2 ||
      typeof point[0] !== 'number' ||
      typeof point[1] !== 'number'
    ) {
      return null;
    }
    coordinates.push([point[0], point[1]]);
  }
  return coordinates;
}

export function readRouteMetadata(value: Prisma.JsonValue) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  const geometry = value as { waypoints?: unknown; estimated?: unknown; routeSource?: unknown };
  const waypoints = Array.isArray(geometry.waypoints)
    ? geometry.waypoints.flatMap((point): { lat: number; lng: number }[] => {
        if (
          !point ||
          typeof point !== 'object' ||
          !('lat' in point) ||
          !('lng' in point) ||
          typeof point.lat !== 'number' ||
          typeof point.lng !== 'number'
        ) {
          return [];
        }
        return [{ lat: point.lat, lng: point.lng }];
      })
    : undefined;
  return {
    ...(waypoints ? { waypoints } : {}),
    ...(typeof geometry.estimated === 'boolean' ? { estimated: geometry.estimated } : {}),
    ...(geometry.routeSource === 'OSRM' ||
    geometry.routeSource === 'STRAIGHT' ||
    geometry.routeSource === 'GEOGRAPHIC'
      ? { routeSource: geometry.routeSource as 'OSRM' | 'STRAIGHT' | 'GEOGRAPHIC' }
      : {}),
  };
}

export function calculateRouteLengthKm(coordinates: [number, number][]) {
  const earthRadiusKm = 6371.0088;
  let total = 0;
  for (let index = 1; index < coordinates.length; index += 1) {
    const [longitudeA, latitudeA] = coordinates[index - 1];
    const [longitudeB, latitudeB] = coordinates[index];
    const radians = (degrees: number) => (degrees * Math.PI) / 180;
    const deltaLatitude = radians(latitudeB - latitudeA);
    const deltaLongitude = radians(longitudeB - longitudeA);
    const haversine =
      Math.sin(deltaLatitude / 2) ** 2 +
      Math.cos(radians(latitudeA)) *
        Math.cos(radians(latitudeB)) *
        Math.sin(deltaLongitude / 2) ** 2;
    total += 2 * earthRadiusKm * Math.asin(Math.sqrt(haversine));
  }
  return Number(total.toFixed(2));
}

export function serializeTransmisi(item: TransmisiWithRelations) {
  return {
    id: item.id,
    namaAtauIdentitas: item.namaAtauIdentitas,
    kodeAset: item.kodeAset,
    giAsalId: item.giAsalId,
    giTujuanId: item.giTujuanId,
    jenisJalur: getTransmissionType(item.tegangan?.nama),
    panjangJalur: item.panjangJalur === null ? null : Number(item.panjangJalur),
    geometri: item.geometri as {
      type: 'LineString';
      coordinates: [number, number][];
      waypoints?: { lat: number; lng: number }[];
      estimated?: boolean;
      routeSource?: 'OSRM' | 'STRAIGHT' | 'GEOGRAPHIC';
    },
    tegangan: item.tegangan,
    giAsal: item.giAsal,
    giTujuan: item.giTujuan,
    sumber: {
      ...item.sumber,
      tanggalData: item.sumber.tanggalData.toISOString(),
    },
    diperbaruiPada: item.diperbaruiPada.toISOString(),
    diperbaruiOleh: item.diperbaruiOleh,
  };
}

export function lineGeometry(
  coordinates: [number, number][],
  metadata?: {
    waypoints?: { lat: number; lng: number }[];
    estimated?: boolean;
    routeSource?: 'OSRM' | 'STRAIGHT' | 'GEOGRAPHIC';
  }
): Prisma.InputJsonValue {
  return { type: 'LineString', coordinates, ...metadata };
}

export function voltageNameForType(type: TransmissionType) {
  return type === 'SUTET' ? '275 kV' : '150 kV';
}

export async function syncConnectedTransmissionEndpoints(
  tx: Prisma.TransactionClient,
  garduInduk: { id: number; latitude: number | Prisma.Decimal; longitude: number | Prisma.Decimal },
  actorId: number
) {
  const routes = await tx.transmisi.findMany({
    where: {
      dihapusPada: null,
      OR: [{ giAsalId: garduInduk.id }, { giTujuanId: garduInduk.id }],
    },
    select: {
      id: true,
      namaAtauIdentitas: true,
      panjangJalur: true,
      giAsalId: true,
      giTujuanId: true,
      geometri: true,
    },
  });

  for (const route of routes) {
    const coordinates = readLineCoordinates(route.geometri);
    if (!coordinates) continue;
    const metadata = readRouteMetadata(route.geometri);
    if (route.giAsalId === garduInduk.id) {
      coordinates[0] = [Number(garduInduk.longitude), Number(garduInduk.latitude)];
    }
    if (route.giTujuanId === garduInduk.id) {
      coordinates[coordinates.length - 1] = [
        Number(garduInduk.longitude),
        Number(garduInduk.latitude),
      ];
    }
    const length = calculateRouteLengthKm(coordinates);
    await tx.transmisi.update({
      where: { id: route.id },
      data: { geometri: lineGeometry(coordinates, metadata), panjangJalur: length },
    });
    await tx.auditLog.create({
      data: {
        penggunaId: actorId,
        aksi: 'UPDATE',
        entitas: 'transmisi',
        entitasId: route.id,
        nilaiLama: {
          namaAtauIdentitas: route.namaAtauIdentitas,
          geometri: route.geometri,
          panjangJalur: route.panjangJalur?.toString() ?? null,
        },
        nilaiBaru: {
          namaAtauIdentitas: route.namaAtauIdentitas,
          geometri: lineGeometry(coordinates, metadata),
          panjangJalur: length,
        },
      },
    });
  }
}
