import type { PEMBANGKIT_PLANNING_STATUS_VALUES, PEMBANGKIT_SYMBOL_VALUES } from '@/configs/pembangkit.config';

export interface PembangkitOption {
  id: number;
  nama: string;
}

export type PembangkitSymbolGroup = (typeof PEMBANGKIT_SYMBOL_VALUES)[number];
export type PembangkitPlanningStatus = (typeof PEMBANGKIT_PLANNING_STATUS_VALUES)[number];

export interface PembangkitRecord {
  id: number;
  nama: string;
  kodeAset: string | null;
  jenisId: number | null;
  kabupatenKotaId: number | null;
  keteranganLokasi: string | null;
  latitude: number;
  longitude: number;
  operator: string | null;
  kelompokSimbol: PembangkitSymbolGroup | null;
  teganganId: number | null;
  kapasitasTerpasang: number | null;
  jumlahUnit: number | null;
  tahunOperasi: number | null;
  kapasitasRencana: number | null;
  targetCod: number | null;
  progressPembangunan: number | null;
  statusRencana: PembangkitPlanningStatus | null;
  statusId: number | null;
  sumberId: number | null;
  dibuatPada: string;
  diperbaruiPada: string;
  dihapusPada: string | null;
  jenis: PembangkitOption | null;
  kabupatenKota: PembangkitOption | null;
  tegangan: PembangkitOption | null;
  status: PembangkitOption | null;
  sumber: { id: number; namaSumber: string; tanggalData: string } | null;
  diperbaruiOleh: { id: number; nama: string } | null;
}

export interface PembangkitMapItem {
  id: number;
  nama: string;
  latitude: number;
  longitude: number;
  operator: string | null;
  kelompokSimbol: PembangkitSymbolGroup | null;
  kapasitasTerpasang: number | null;
}

export interface PembangkitOptions {
  kabupatenKota: PembangkitOption[];
  jenis: PembangkitOption[];
  status: PembangkitOption[];
  tegangan: PembangkitOption[];
  kelompokSimbol: { value: PembangkitSymbolGroup; label: string; color: string }[];
  statusRencana: { value: PembangkitPlanningStatus; label: string }[];
}

export interface PembangkitInput {
  nama: string;
  kelompokSimbol: PembangkitSymbolGroup;
  kapasitasTerpasang: number | null;
  keterangan: string | null;
  operator: string | null;
  latitude: number;
  longitude: number;
}
