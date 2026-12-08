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
  jenisId: number;
  kabupatenKotaId: number;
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
  statusId: number;
  sumberId: number;
  dibuatPada: string;
  diperbaruiPada: string;
  dihapusPada: string | null;
  jenis: PembangkitOption;
  kabupatenKota: PembangkitOption;
  tegangan: PembangkitOption | null;
  status: PembangkitOption;
  sumber: { id: number; namaSumber: string; tanggalData: string };
  diperbaruiOleh: { id: number; nama: string } | null;
}

export interface PembangkitMapItem {
  id: number;
  nama: string;
  kodeAset: string | null;
  jenis: PembangkitOption;
  latitude: number;
  longitude: number;
  operator: string | null;
  kelompokSimbol: PembangkitSymbolGroup | null;
  kapasitasTerpasang: number | null;
  kabupatenKota: { nama: string };
  status: PembangkitOption;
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
  kodeAset: string | null;
  jenisId: number;
  kabupatenKotaId: number;
  keteranganLokasi: string | null;
  latitude: number;
  longitude: number;
  operator: string;
  kelompokSimbol: PembangkitSymbolGroup;
  teganganId: number | null;
  kapasitasTerpasang: number;
  tahunOperasi: number | null;
  kapasitasRencana: number | null;
  targetCod: number | null;
  progressPembangunan: number | null;
  statusRencana: PembangkitPlanningStatus | null;
  statusId: number;
  sumberData: { namaSumber: string; tanggalData: string };
}
