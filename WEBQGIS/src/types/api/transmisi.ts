import type { TransmissionType } from '@/configs/transmisi.config';

export interface TransmisiPoint { lat: number; lng: number }
export interface TransmisiGeometry { type: 'LineString'; coordinates: [number, number][] }

export interface TransmisiOption {
  id: number;
  nama: string;
  latitude: number;
  longitude: number;
  kelompokSimbol: string | null;
  kabupatenKota: { nama: string };
}

export interface TransmisiRecord {
  id: number;
  namaAtauIdentitas: string;
  kodeAset: string | null;
  jenisJalur: TransmissionType | null;
  pembangkitAsalId: number | null;
  pembangkitTujuanId: number | null;
  panjangJalur: number | null;
  geometri: TransmisiGeometry;
  tegangan: { id: number; nama: string } | null;
  pembangkitAsal: { id: number; nama: string } | null;
  pembangkitTujuan: { id: number; nama: string } | null;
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
  pembangkitAsal: { id: number; nama: string };
  pembangkitTujuan: { id: number; nama: string };
}
