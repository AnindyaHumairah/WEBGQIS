import { Prisma } from '@/generated/prisma/client';
import { apiError } from '@/lib/api-response';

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
    kapasitasTerpasang:
      asset.kapasitasTerpasang === null ? null : Number(asset.kapasitasTerpasang),
    kapasitasRencana: asset.kapasitasRencana === null ? null : Number(asset.kapasitasRencana),
    sumber: asset.sumber
      ? { ...asset.sumber, tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10) }
      : null,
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
    kapasitasTerpasang:
      asset.kapasitasTerpasang === null ? null : Number(asset.kapasitasTerpasang),
    tahunOperasi: asset.tahunOperasi,
    kapasitasRencana: asset.kapasitasRencana === null ? null : Number(asset.kapasitasRencana),
    targetCod: asset.targetCod,
    progressPembangunan: asset.progressPembangunan,
    statusRencana: asset.statusRencana,
    statusId: asset.statusId,
    sumberData: asset.sumber
      ? {
          namaSumber: asset.sumber.namaSumber,
          tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10),
        }
      : null,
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
