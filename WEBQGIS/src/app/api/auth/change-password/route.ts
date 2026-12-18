import { NextRequest } from 'next/server';

import { apiError, apiSuccess } from '@/lib/api-response';
import { hashPassword, verifyPassword } from '@/lib/auth/password';
import { requireAuth } from '@/lib/auth/rbac';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { changePasswordSchema } from '@/lib/validations/auth.schema';

export async function POST(req: NextRequest) {
  try {
    const auth = await requireAuth();
    if (auth.response || !auth.user) return auth.response;

    const body = await req.json().catch(() => null);
    const parsed = changePasswordSchema.safeParse(body);

    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Data perubahan kata sandi tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const account = await prisma.pengguna.findUnique({
      where: { id: auth.user.id },
      select: { sandiHash: true },
    });

    if (!account || !(await verifyPassword(parsed.data.currentPassword, account.sandiHash))) {
      return apiError({
        kode: 'KREDENSIAL_SALAH',
        pesan: 'Kata sandi saat ini tidak sesuai.',
        status: 422,
        rincian: [{ field: 'currentPassword', message: 'Kata sandi saat ini tidak sesuai.' }],
      });
    }

    const newPasswordHash = await hashPassword(parsed.data.password);
    const ipAddress = getClientIp(req);

    await prisma.$transaction([
      prisma.pengguna.update({
        where: { id: auth.user.id },
        data: { sandiHash: newPasswordHash, wajibGantiSandi: false },
      }),
      prisma.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'CHANGE_PASSWORD',
          entitas: 'PENGGUNA',
          entitasId: auth.user.id,
          ipAddress,
        },
      }),
    ]);

    return apiSuccess({ changed: true }, 'Kata sandi berhasil diperbarui.');
  } catch (error) {
    console.error('[POST /api/auth/change-password] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
