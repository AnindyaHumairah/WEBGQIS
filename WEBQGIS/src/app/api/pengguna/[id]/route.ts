import { NextRequest } from 'next/server';
import { z } from 'zod';

import { RoleName, StatusAkun } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';

const statusSchema = z.object({ statusAkun: z.enum(['AKTIF', 'NONAKTIF']) });

async function readPetugas(id: number) {
  return prisma.pengguna.findFirst({
    where: { id, peran: { nama: RoleName.PETUGAS }, dihapusPada: null },
    select: {
      id: true,
      nama: true,
      identitasLogin: true,
      email: true,
      aktif: true,
      statusAkun: true,
      emailTerverifikasiPada: true,
      dibuatPada: true,
      loginTerakhirPada: true,
      peran: { select: { nama: true } },
    },
  });
}

function parseId(value: string) {
  const id = Number(value);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export async function GET(_request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole([RoleName.ADMIN]);
  if (auth.response || !auth.user) return auth.response;
  const id = parseId((await context.params).id);
  if (!id)
    return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'ID pengguna tidak valid.', status: 400 });

  const user = await readPetugas(id);
  if (!user)
    return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Petugas tidak ditemukan.', status: 404 });
  return apiSuccess(
    {
      item: {
        ...user,
        role: user.peran.nama,
        emailTerverifikasiPada: user.emailTerverifikasiPada?.toISOString() ?? null,
        dibuatPada: user.dibuatPada.toISOString(),
        loginTerakhirPada: user.loginTerakhirPada?.toISOString() ?? null,
      },
    },
    'Detail akun petugas berhasil dimuat.'
  );
}

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole([RoleName.ADMIN]);
  if (auth.response || !auth.user) return auth.response;
  const id = parseId((await context.params).id);
  if (!id)
    return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'ID pengguna tidak valid.', status: 400 });

  const parsed = statusSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return apiError({
      kode: 'VALIDASI_GAGAL',
      pesan: 'Status akun tidak valid.',
      status: 422,
    });
  }
  const account = await readPetugas(id);
  if (!account)
    return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Petugas tidak ditemukan.', status: 404 });

  const statusAkun = parsed.data.statusAkun as StatusAkun;
  const updated = await prisma.$transaction(async (tx) => {
    const user = await tx.pengguna.update({
      where: { id },
      data: {
        statusAkun,
        aktif: statusAkun === StatusAkun.AKTIF,
      },
      select: {
        id: true,
        nama: true,
        identitasLogin: true,
        email: true,
        aktif: true,
        statusAkun: true,
      },
    });
    if (statusAkun !== StatusAkun.AKTIF) {
      await tx.refreshToken.updateMany({
        where: { penggunaId: id, revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    await tx.auditLog.create({
      data: {
        penggunaId: auth.user.id,
        aksi: statusAkun === StatusAkun.AKTIF ? 'APPROVE_USER' : 'DISABLE_USER',
        entitas: 'PENGGUNA',
        entitasId: id,
        nilaiLama: { statusAkun: account.statusAkun, aktif: account.aktif },
        nilaiBaru: { statusAkun: user.statusAkun, aktif: user.aktif },
        ipAddress: getClientIp(request),
      },
    });
    return user;
  });

  return apiSuccess({ item: updated }, 'Status akun petugas berhasil diperbarui.');
}

export async function DELETE(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await requireRole([RoleName.ADMIN]);
  if (auth.response || !auth.user) return auth.response;
  const id = parseId((await context.params).id);
  if (!id)
    return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'ID pengguna tidak valid.', status: 400 });
  if (id === auth.user.id) {
    return apiError({
      kode: 'TIDAK_BERHAK',
      pesan: 'Admin tidak dapat menghapus akunnya sendiri.',
      status: 403,
    });
  }

  const account = await readPetugas(id);
  if (!account)
    return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Petugas tidak ditemukan.', status: 404 });
  const deletedAt = new Date();
  await prisma.$transaction(async (tx) => {
    await tx.pengguna.update({
      where: { id },
      data: { aktif: false, statusAkun: StatusAkun.NONAKTIF, dihapusPada: deletedAt },
    });
    await tx.refreshToken.updateMany({
      where: { penggunaId: id, revokedAt: null },
      data: { revokedAt: deletedAt },
    });
    await tx.auditLog.create({
      data: {
        penggunaId: auth.user.id,
        aksi: 'DELETE_USER',
        entitas: 'PENGGUNA',
        entitasId: id,
        nilaiLama: { nama: account.nama, email: account.email, statusAkun: account.statusAkun },
        nilaiBaru: { statusAkun: StatusAkun.NONAKTIF, dihapusPada: deletedAt.toISOString() },
        ipAddress: getClientIp(request),
      },
    });
  });

  return apiSuccess({ deleted: true }, 'Akun petugas diarsipkan dan tidak dapat mengakses sistem.');
}
