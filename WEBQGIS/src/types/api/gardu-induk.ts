export interface GarduIndukOption {
  id: number;
  nama: string;
}

export interface GarduIndukDistrictOption extends GarduIndukOption {
  provinsi: string;
}

export interface GarduIndukRecord {
  id: number;
  nama: string;
  kodeAset: string | null;
  up3: string | null;
  kabupatenKotaId: number;
  keteranganLokasi: string | null;
  latitude: number;
  longitude: number;
  teganganId: number | null;
  kapasitas: number | null;
  bebanMw: number | null;
  jumlahTransformator: number | null;
  statusId: number;
  sumberId: number | null;
  dibuatPada: string;
  diperbaruiPada: string;
  dihapusPada: string | null;
  kabupatenKota: GarduIndukOption;
  tegangan: GarduIndukOption | null;
  status: GarduIndukOption;
  sumber: { id: number; namaSumber: string; tanggalData: string } | null;
  diperbaruiOleh: { id: number; nama: string } | null;
}

export interface GarduIndukMapItem {
  id: number;
  nama: string;
  kodeAset: string | null;
  latitude: number;
  longitude: number;
  keteranganLokasi: string | null;
  kabupatenKota: { nama: string };
  status: { nama: string };
}

export interface GarduIndukOptions {
  kabupatenKota: GarduIndukDistrictOption[];
  status: GarduIndukOption[];
  tegangan: GarduIndukOption[];
}

export interface GarduIndukInput {
  nama: string;
  kodeAset?: string | null;
  up3?: string | null;
  kabupatenKotaId: number;
  keteranganLokasi?: string | null;
  latitude: number;
  longitude: number;
  teganganId?: number | null;
  kapasitas?: number | null;
  bebanMw?: number | null;
  jumlahTransformator?: number | null;
  statusId: number;
  sumberData?: { namaSumber: string; tanggalData: string } | null;
}
