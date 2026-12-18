import { NextRequest } from 'next/server';

import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import {
  isUniqueConstraintError,
  pembangkitAuditSnapshot,
  pembangkitInclude,
  pembangkitValidationError,
  serializePembangkit,
} from '@/lib/pembangkit/data';
import { prisma } from '@/lib/prisma';
import { pembangkitInputSchema } from '@/lib/validations/pembangkit.schema';

type RouteContext = { params: Promise<{ id: string }> };

function invalidIdResponse() {
  return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Pembangkit tidak ditemukan.', status: 404 });
}

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const id = parseId((await params).id);
    if (!id) return invalidIdResponse();

    const item = await prisma.pembangkit.findFirst({
      where: { id, dihapusPada: null },
      include: pembangkitInclude,
    });
    if (!item) return invalidIdResponse();
    return apiSuccess({ item: serializePembangkit(item) }, 'Detail pembangkit berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pembangkit/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Detail pembangkit gagal dimuat.',
      status: 500,
    });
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
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Format permintaan tidak valid.',
        status: 400,
      });
    }

    const parsed = pembangkitInputSchema.safeParse(body);
    if (!parsed.success) {
      return pembangkitValidationError(
        parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        }))
      );
    }
    const input = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.pembangkit.findFirst({
        where: { id, dihapusPada: null },
        include: pembangkitInclude,
      });
      if (!previous) return { kind: 'missing' as const };

      const updated = await tx.pembangkit.update({
        where: { id },
        data: {
          nama: input.nama,
          keteranganLokasi: input.keterangan,
          latitude: input.latitude,
          longitude: input.longitude,
          operator: input.operator,
          kelompokSimbol: input.kelompokSimbol,
          kapasitasTerpasang: input.kapasitasTerpasang,
          diperbaruiOlehId: auth.user.id,
        },
        include: pembangkitInclude,
      });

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
    return apiSuccess(
      { item: serializePembangkit(result.item) },
      'Pembangkit berhasil diperbarui.'
    );
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return apiError({
        kode: 'DUPLIKAT_TERDETEKSI',
        pesan: 'Data pembangkit melanggar aturan unik.',
        status: 409,
      });
    }
    console.error('[PATCH /api/pembangkit/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Pembangkit gagal diperbarui.',
      status: 500,
    });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    const id = parseId((await params).id);
    if (!id) return invalidIdResponse();

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.pembangkit.findFirst({
        where: { id, dihapusPada: null },
        include: pembangkitInclude,
      });
      if (!previous) return false;

      const deletedAt = new Date();
      const deleteResult = await tx.pembangkit.updateMany({
        where: { id, dihapusPada: null },
        data: { dihapusPada: deletedAt, diperbaruiOlehId: auth.user.id },
      });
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
