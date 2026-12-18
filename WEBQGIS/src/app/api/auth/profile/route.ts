import { NextRequest } from 'next/server';

import { Prisma } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireAuth } from '@/lib/auth/rbac';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { updateProfileSchema } from '@/lib/validations/auth.schema';

function isUniqueConstraintError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireAuth();
    if (auth.response || !auth.user) return auth.response;

    const body = await request.json().catch(() => null);
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Nama atau email tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const { nama, email } = parsed.data;
    const emailConflict = await prisma.pengguna.findFirst({
      where: {
        id: { not: auth.user.id },
        email: { equals: email, mode: 'insensitive' },
      },
      select: { id: true },
    });
    if (emailConflict) {
      return apiError({
        kode: 'DUPLIKAT_TERDETEKSI',
        pesan: 'Email tersebut sudah digunakan akun lain.',
        status: 409,
        rincian: [{ field: 'email', message: 'Gunakan alamat email yang belum terdaftar.' }],
      });
    }

    const userId = auth.user.id;
    const updated = await prisma.$transaction(async (tx) => {
      const account = await tx.pengguna.update({
        where: { id: userId },
        data: { nama, email },
        select: {
          id: true,
          nama: true,
          email: true,
          identitasLogin: true,
          aktif: true,
          statusAkun: true,
          wajibGantiSandi: true,
          peran: { select: { nama: true } },
        },
      });

      if (nama !== auth.user.nama || email !== auth.user.email) {
        await tx.auditLog.create({
          data: {
            penggunaId: userId,
            aksi: 'UPDATE_PROFILE',
            entitas: 'PENGGUNA',
            entitasId: userId,
            nilaiLama: { nama: auth.user.nama, email: auth.user.email },
            nilaiBaru: { nama: account.nama, email: account.email },
            ipAddress: getClientIp(request),
          },
        });
      }
      return account;
    });

    return apiSuccess(
      {
        user: {
          id: updated.id,
          nama: updated.nama,
          email: updated.email,
          identitasLogin: updated.identitasLogin,
          role: updated.peran.nama,
          aktif: updated.aktif,
          statusAkun: updated.statusAkun,
          wajibGantiSandi: updated.wajibGantiSandi,
        },
      },
      'Profil berhasil diperbarui.'
    );
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return apiError({
        kode: 'DUPLIKAT_TERDETEKSI',
        pesan: 'Email tersebut sudah digunakan akun lain.',
        status: 409,
        rincian: [{ field: 'email', message: 'Gunakan alamat email yang belum terdaftar.' }],
      });
    }
    console.error('[PATCH /api/auth/profile] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Profil gagal diperbarui. Silakan coba kembali.',
      status: 500,
    });
  }
}
