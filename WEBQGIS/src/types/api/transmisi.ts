import type { TransmissionType } from '@/configs/transmisi.config';

export type TransmissionRouteSource = 'STRAIGHT' | 'GEOGRAPHIC' | 'OSRM';

export interface TransmisiPoint {
  lat: number;
  lng: number;
}

export interface TransmisiGeometry {
  type: 'LineString';
  coordinates: [number, number][];
  waypoints?: TransmisiPoint[];
  estimated?: boolean;
  routeSource?: TransmissionRouteSource;
}

export interface TransmisiOption {
  id: number;
  nama: string;
  latitude: number;
  longitude: number;
  kabupatenKota: { nama: string };
}

export interface TransmisiRecord {
  id: number;
  namaAtauIdentitas: string;
  kodeAset: string | null;
  giAsalId: number | null;
  giTujuanId: number | null;
  jenisJalur: TransmissionType | null;
  panjangJalur: number | null;
  geometri: TransmisiGeometry;
  tegangan: { id: number; nama: string } | null;
  giAsal: { id: number; nama: string } | null;
  giTujuan: { id: number; nama: string } | null;
  sumber: { id: number; namaSumber: string; tanggalData: string };
  diperbaruiPada: string;
  diperbaruiOleh: { id: number; nama: string } | null;
}

export interface TransmisiMapItem {
  id: number;
  namaAtauIdentitas: string;
  kodeAset: string | null;
  jenisJalur: TransmissionType;
  tegangan: string;
  panjangJalur: number | null;
  geometri: TransmisiGeometry;
  giAsal: { id: number; nama: string };
  giTujuan: { id: number; nama: string };
}
