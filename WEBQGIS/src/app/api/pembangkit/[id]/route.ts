import { NextRequest } from 'next/server';

import { PEMBANGKIT_STATUS_NAMES } from '@/configs/pembangkit.config';
import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { isAllowedPembangkitStatusName, isUniqueConstraintError, normalizedPembangkitPlan, pembangkitAuditSnapshot, pembangkitInclude, pembangkitValidationError, serializePembangkit, validatePembangkitPlan } from '@/lib/pembangkit/data';
import { prisma } from '@/lib/prisma';
import { syncConnectedTransmissionEndpoints } from '@/lib/transmisi/data';
import type { PembangkitInput } from '@/lib/validations/pembangkit.schema';
import { pembangkitInputSchema } from '@/lib/validations/pembangkit.schema';

type RouteContext = { params: Promise<{ id: string }> };

function duplicateCodeError() {
  return apiError({
    kode: 'DUPLIKAT_TERDETEKSI',
    pesan: 'Kode aset sudah digunakan.',
    status: 409,
    rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }],
  });
}

function invalidIdResponse() {
  return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Pembangkit tidak ditemukan.', status: 404 });
}

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

async function validateReferences(input: PembangkitInput) {
  const [jenis, district, status, voltage] = await Promise.all([
    prisma.jenisPembangkit.findFirst({ where: { id: input.jenisId, aktif: true }, select: { id: true } }),
    prisma.kabupatenKota.findUnique({ where: { id: input.kabupatenKotaId }, select: { id: true } }),
    prisma.statusAset.findFirst({ where: { id: input.statusId, aktif: true, nama: { in: [...PEMBANGKIT_STATUS_NAMES] } }, select: { id: true, nama: true } }),
    input.teganganId ? prisma.kategoriTegangan.findFirst({ where: { id: input.teganganId, aktif: true }, select: { id: true } }) : null,
  ]);

  const errors: Array<{ field: string; message: string }> = [];
  if (!jenis) errors.push({ field: 'jenisId', message: 'Jenis pembangkit tidak ditemukan atau tidak aktif.' });
  if (!district) errors.push({ field: 'kabupatenKotaId', message: 'Kabupaten/kota tidak ditemukan.' });
  if (!status) errors.push({ field: 'statusId', message: 'Status pembangkit tidak ditemukan atau tidak aktif.' });
  if (input.teganganId && !voltage) errors.push({ field: 'teganganId', message: 'Tegangan tidak ditemukan atau tidak aktif.' });
  if (status && !isAllowedPembangkitStatusName(status.nama)) errors.push({ field: 'statusId', message: 'Status pembangkit tidak didukung.' });

  return { errors, status };
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const id = parseId((await params).id);
    if (!id) return invalidIdResponse();

    const item = await prisma.pembangkit.findFirst({ where: { id, dihapusPada: null }, include: pembangkitInclude });
    if (!item) return invalidIdResponse();
    return apiSuccess({ item: serializePembangkit(item) }, 'Detail pembangkit berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pembangkit/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Detail pembangkit gagal dimuat.', status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const id = parseId((await params).id);
    if (!id) return invalidIdResponse();

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Format permintaan tidak valid.', status: 400 });
    }

    const parsed = pembangkitInputSchema.safeParse(body);
    if (!parsed.success) {
      return pembangkitValidationError(parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })));
    }
    const input = parsed.data;
    const { errors, status } = await validateReferences(input);
    if (status) errors.push(...validatePembangkitPlan(status.nama, input));
    if (errors.length) return pembangkitValidationError(errors);

    if (input.kodeAset) {
      const duplicate = await prisma.pembangkit.findFirst({ where: { kodeAset: input.kodeAset, id: { not: id }, dihapusPada: null }, select: { id: true } });
      if (duplicate) return duplicateCodeError();
    }

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.pembangkit.findFirst({ where: { id, dihapusPada: null }, include: pembangkitInclude });
      if (!previous) return { kind: 'missing' as const };

      const tanggalData = new Date(`${input.sumberData.tanggalData}T00:00:00.000Z`);
      let source = await tx.sumberData.findFirst({ where: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });
      if (!source) source = await tx.sumberData.create({ data: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });

      const updated = await tx.pembangkit.update({
        where: { id },
        data: {
          nama: input.nama,
          kodeAset: input.kodeAset,
          jenisId: input.jenisId,
          kabupatenKotaId: input.kabupatenKotaId,
          keteranganLokasi: input.keteranganLokasi,
          latitude: input.latitude,
          longitude: input.longitude,
          operator: input.operator,
          kelompokSimbol: input.kelompokSimbol,
          teganganId: input.teganganId,
          kapasitasTerpasang: input.kapasitasTerpasang,
          tahunOperasi: input.tahunOperasi,
          ...normalizedPembangkitPlan(status!.nama, input),
          statusId: input.statusId,
          sumberId: source.id,
          diperbaruiOlehId: auth.user.id,
        },
        include: pembangkitInclude,
      });

      if (Number(previous.latitude) !== input.latitude || Number(previous.longitude) !== input.longitude) {
        await syncConnectedTransmissionEndpoints(tx, { id, latitude: updated.latitude, longitude: updated.longitude }, auth.user.id);
      }

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'UPDATE',
          entitas: 'pembangkit',
          entitasId: id,
          nilaiLama: pembangkitAuditSnapshot(previous),
          nilaiBaru: pembangkitAuditSnapshot(updated),
        },
      });

      return { kind: 'success' as const, item: updated };
    });

    if (result.kind === 'missing') return invalidIdResponse();
    return apiSuccess({ item: serializePembangkit(result.item) }, 'Pembangkit berhasil diperbarui.');
  } catch (error) {
    if (isUniqueConstraintError(error)) return duplicateCodeError();
    console.error('[PATCH /api/pembangkit/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pembangkit gagal diperbarui.', status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    const id = parseId((await params).id);
    if (!id) return invalidIdResponse();

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.pembangkit.findFirst({ where: { id, dihapusPada: null }, include: pembangkitInclude });
      if (!previous) return false;

      const deletedAt = new Date();
      const deleteResult = await tx.pembangkit.updateMany({ where: { id, dihapusPada: null }, data: { dihapusPada: deletedAt, diperbaruiOlehId: auth.user.id } });
      if (!deleteResult.count) return false;

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'DELETE',
          entitas: 'pembangkit',
          entitasId: id,
          nilaiLama: pembangkitAuditSnapshot(previous),
          nilaiBaru: { dihapusPada: deletedAt.toISOString() },
        },
      });

      return true;
    });

    if (!result) return invalidIdResponse();
    return apiSuccess({ deleted: true }, 'Pembangkit berhasil dihapus.');
  } catch (error) {
    console.error('[DELETE /api/pembangkit/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pembangkit gagal dihapus.', status: 500 });
  }
}
