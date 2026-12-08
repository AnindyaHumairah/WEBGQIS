import { getTransmissionType, type TransmissionType } from '@/configs/transmisi.config';
import type { Prisma } from '@/generated/prisma/client';

export const transmisiInclude = {
  tegangan: { select: { id: true, nama: true } },
  pembangkitAsal: { select: { id: true, nama: true } },
  pembangkitTujuan: { select: { id: true, nama: true } },
  sumber: { select: { id: true, namaSumber: true, tanggalData: true } },
  diperbaruiOleh: { select: { id: true, nama: true } },
} satisfies Prisma.TransmisiInclude;

export function readLineCoordinates(value: Prisma.JsonValue): [number, number][] | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const geometry = value as { type?: unknown; coordinates?: unknown };
  if (geometry.type !== 'LineString' || !Array.isArray(geometry.coordinates) || geometry.coordinates.length < 2) return null;
  const coordinates: [number, number][] = [];
  for (const point of geometry.coordinates) {
    if (!Array.isArray(point) || point.length < 2 || typeof point[0] !== 'number' || typeof point[1] !== 'number') return null;
    coordinates.push([point[0], point[1]]);
  }
  return coordinates;
}

export function calculateRouteLengthKm(coordinates: [number, number][]) {
  const earthRadiusKm = 6371.0088;
  let total = 0;
  for (let index = 1; index < coordinates.length; index += 1) {
    const [longitudeA, latitudeA] = coordinates[index - 1];
    const [longitudeB, latitudeB] = coordinates[index];
    const radians = (degrees: number) => degrees * Math.PI / 180;
    const deltaLatitude = radians(latitudeB - latitudeA);
    const deltaLongitude = radians(longitudeB - longitudeA);
    const haversine = Math.sin(deltaLatitude / 2) ** 2
      + Math.cos(radians(latitudeA)) * Math.cos(radians(latitudeB)) * Math.sin(deltaLongitude / 2) ** 2;
    total += 2 * earthRadiusKm * Math.asin(Math.sqrt(haversine));
  }
  return Number(total.toFixed(2));
}

export function serializeTransmisi(item: {
  id: number;
  namaAtauIdentitas: string;
  kodeAset: string | null;
  tegangan: { id: number; nama: string } | null;
  pembangkitAsalId: number | null;
  pembangkitTujuanId: number | null;
  pembangkitAsal: { id: number; nama: string } | null;
  pembangkitTujuan: { id: number; nama: string } | null;
  panjangJalur: Prisma.Decimal | null;
  geometri: Prisma.JsonValue;
  sumber: { id: number; namaSumber: string; tanggalData: Date };
  diperbaruiPada: Date;
  diperbaruiOleh: { id: number; nama: string } | null;
}) {
  return {
    ...item,
    jenisJalur: getTransmissionType(item.tegangan?.nama),
    panjangJalur: item.panjangJalur === null ? null : Number(item.panjangJalur),
    geometri: item.geometri as { type: 'LineString'; coordinates: [number, number][] },
    sumber: { ...item.sumber, tanggalData: item.sumber.tanggalData.toISOString() },
    diperbaruiPada: item.diperbaruiPada.toISOString(),
  };
}

export function lineGeometry(coordinates: [number, number][]): Prisma.InputJsonValue {
  return { type: 'LineString', coordinates };
}

export function voltageNameForType(type: TransmissionType) {
  return type === 'SUTET' ? '275 kV' : '150 kV';
}

export async function syncConnectedTransmissionEndpoints(
  tx: Prisma.TransactionClient,
  pembangkit: { id: number; latitude: number | Prisma.Decimal; longitude: number | Prisma.Decimal },
  actorId: number,
) {
  const routes = await tx.transmisi.findMany({
    where: {
      dihapusPada: null,
      OR: [{ pembangkitAsalId: pembangkit.id }, { pembangkitTujuanId: pembangkit.id }],
    },
    select: { id: true, namaAtauIdentitas: true, panjangJalur: true, pembangkitAsalId: true, pembangkitTujuanId: true, geometri: true },
  });

  for (const route of routes) {
    const coordinates = readLineCoordinates(route.geometri);
    if (!coordinates) continue;
    if (route.pembangkitAsalId === pembangkit.id) coordinates[0] = [Number(pembangkit.longitude), Number(pembangkit.latitude)];
    if (route.pembangkitTujuanId === pembangkit.id) coordinates[coordinates.length - 1] = [Number(pembangkit.longitude), Number(pembangkit.latitude)];
    const length = calculateRouteLengthKm(coordinates);
    await tx.transmisi.update({
      where: { id: route.id },
      data: { geometri: lineGeometry(coordinates), panjangJalur: length },
    });
    await tx.auditLog.create({
      data: {
        penggunaId: actorId,
        aksi: 'UPDATE',
        entitas: 'transmisi',
        entitasId: route.id,
        nilaiLama: { namaAtauIdentitas: route.namaAtauIdentitas, geometri: route.geometri, panjangJalur: route.panjangJalur?.toString() ?? null },
        nilaiBaru: { namaAtauIdentitas: route.namaAtauIdentitas, geometri: lineGeometry(coordinates), panjangJalur: length },
      },
    });
  }
}
