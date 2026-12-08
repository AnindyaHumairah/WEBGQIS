export const PEMBANGKIT_STATUS_NAMES = ['Beroperasi', 'Standby', 'Isolated', 'Rencana'] as const;

export const PEMBANGKIT_SYMBOL_VALUES = [
  'KIT_INTERKONEKSI_TRANSMISI',
  'PLTD',
  'EBT',
] as const;

export const PEMBANGKIT_SYMBOL_GROUPS = [
  { value: 'KIT_INTERKONEKSI_TRANSMISI', label: 'KIT Interkoneksi Transmisi', color: 'red' },
  { value: 'PLTD', label: 'Pembangkit Listrik Diesel (PLTD)', color: 'black' },
  { value: 'EBT', label: 'Pembangkit Listrik EBT', color: 'green' },
] as const;

export const PEMBANGKIT_PLANNING_STATUS_VALUES = [
  'DIUSULKAN',
  'STUDI_KELAYAKAN',
  'PERSIAPAN',
  'KONSTRUKSI',
  'DITUNDA',
] as const;

export const PEMBANGKIT_PLANNING_STATUSES = [
  { value: 'DIUSULKAN', label: 'Diusulkan' },
  { value: 'STUDI_KELAYAKAN', label: 'Studi Kelayakan' },
  { value: 'PERSIAPAN', label: 'Persiapan' },
  { value: 'KONSTRUKSI', label: 'Konstruksi' },
  { value: 'DITUNDA', label: 'Ditunda' },
] as const;

export type PembangkitMarkerClass = 'kit' | 'pltd' | 'ebt' | 'pembangkit';

export function getPembangkitSymbolClass(value: string | null | undefined): PembangkitMarkerClass {
  switch (value) {
    case 'KIT_INTERKONEKSI_TRANSMISI': return 'kit';
    case 'PLTD': return 'pltd';
    case 'EBT': return 'ebt';
    default: return 'pembangkit';
  }
}

export function getPembangkitSymbolLabel(value: string | null | undefined) {
  return PEMBANGKIT_SYMBOL_GROUPS.find((item) => item.value === value)?.label ?? 'Kelompok simbol belum ditentukan';
}

export function getPlanningStatusLabel(value: string | null | undefined) {
  return PEMBANGKIT_PLANNING_STATUSES.find((item) => item.value === value)?.label ?? '—';
}
