import { PEMBANGKIT_STATUS_NAMES } from '@/configs/pembangkit.config';
import { Prisma, StatusRencanaPembangkit } from '@/generated/prisma/client';
import { apiError } from '@/lib/api-response';
import type { PembangkitInput } from '@/lib/validations/pembangkit.schema';

export const pembangkitInclude = {
  jenis: { select: { id: true, nama: true } },
  kabupatenKota: { select: { id: true, nama: true } },
  tegangan: { select: { id: true, nama: true } },
  status: { select: { id: true, nama: true } },
  sumber: { select: { id: true, namaSumber: true, tanggalData: true } },
  diperbaruiOleh: { select: { id: true, nama: true } },
} satisfies Prisma.PembangkitInclude;

export type PembangkitWithRelations = Prisma.PembangkitGetPayload<{ include: typeof pembangkitInclude }>;

export function serializePembangkit(asset: PembangkitWithRelations) {
  return {
    ...asset,
    latitude: Number(asset.latitude),
    longitude: Number(asset.longitude),
    kapasitasTerpasang: asset.kapasitasTerpasang === null ? null : Number(asset.kapasitasTerpasang),
    kapasitasRencana: asset.kapasitasRencana === null ? null : Number(asset.kapasitasRencana),
    sumber: { ...asset.sumber, tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10) },
  };
}

export function pembangkitAuditSnapshot(asset: PembangkitWithRelations) {
  return {
    nama: asset.nama,
    kodeAset: asset.kodeAset,
    jenisId: asset.jenisId,
    kabupatenKotaId: asset.kabupatenKotaId,
    keteranganLokasi: asset.keteranganLokasi,
    latitude: Number(asset.latitude),
    longitude: Number(asset.longitude),
    operator: asset.operator,
    kelompokSimbol: asset.kelompokSimbol,
    teganganId: asset.teganganId,
    kapasitasTerpasang: asset.kapasitasTerpasang === null ? null : Number(asset.kapasitasTerpasang),
    tahunOperasi: asset.tahunOperasi,
    kapasitasRencana: asset.kapasitasRencana === null ? null : Number(asset.kapasitasRencana),
    targetCod: asset.targetCod,
    progressPembangunan: asset.progressPembangunan,
    statusRencana: asset.statusRencana,
    statusId: asset.statusId,
    sumberData: {
      namaSumber: asset.sumber.namaSumber,
      tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10),
    },
  };
}

export function pembangkitValidationError(issues: Array<{ field: string; message: string }>) {
  return apiError({
    kode: 'VALIDASI_GAGAL',
    pesan: 'Periksa kembali data pembangkit yang dimasukkan.',
    status: 422,
    rincian: issues,
  });
}

export function isUniqueConstraintError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

export function isAllowedPembangkitStatusName(name: string) {
  return (PembangkitStatusNameSet as ReadonlySet<string>).has(name);
}

const PembangkitStatusNameSet = new Set<string>(PEMBANGKIT_STATUS_NAMES);

export function validatePembangkitPlan(statusName: string, input: PembangkitInput) {
  if (statusName !== 'Rencana') return [];

  const issues: Array<{ field: string; message: string }> = [];
  if (input.kapasitasRencana === undefined || input.kapasitasRencana === null) {
    issues.push({ field: 'kapasitasRencana', message: 'Kapasitas rencana wajib diisi untuk pembangkit berstatus Rencana.' });
  }
  if (input.targetCod === undefined || input.targetCod === null) {
    issues.push({ field: 'targetCod', message: 'Target COD wajib diisi untuk pembangkit berstatus Rencana.' });
  }
  if (input.progressPembangunan === undefined || input.progressPembangunan === null) {
    issues.push({ field: 'progressPembangunan', message: 'Progress pembangunan wajib diisi untuk pembangkit berstatus Rencana.' });
  }
  if (!input.statusRencana) {
    issues.push({ field: 'statusRencana', message: 'Status rencana wajib dipilih untuk pembangkit berstatus Rencana.' });
  }
  return issues;
}

export function normalizedPembangkitPlan(statusName: string, input: PembangkitInput) {
  if (statusName === 'Rencana') {
    return {
      kapasitasRencana: input.kapasitasRencana ?? null,
      targetCod: input.targetCod ?? null,
      progressPembangunan: input.progressPembangunan ?? null,
      statusRencana: input.statusRencana ?? null,
    };
  }

  return {
    kapasitasRencana: null,
    targetCod: null,
    progressPembangunan: null,
    statusRencana: null as StatusRencanaPembangkit | null,
  };
}
