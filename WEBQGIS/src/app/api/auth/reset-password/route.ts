import { NextRequest } from 'next/server';

import { apiError, apiSuccess } from '@/lib/api-response';
import { hashPassword } from '@/lib/auth/password';
import { hashResetToken } from '@/lib/auth/token';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { resetPasswordSchema } from '@/lib/validations/auth.schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = resetPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Data reset kata sandi tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const { token, password } = parsed.data;
    const tokenHash = hashResetToken(token);
    const ipAddress = getClientIp(req);

    const resetRecord = await prisma.passwordResetToken.findUnique({
      where: { tokenHash },
      include: {
        pengguna: {
          select: { id: true, aktif: true },
        },
      },
    });

    if (!resetRecord || resetRecord.usedAt !== null) {
      return apiError({
        kode: 'TOKEN_TIDAK_VALID',
        pesan: 'Token reset kata sandi tidak valid atau sudah pernah digunakan.',
        status: 400,
      });
    }

    if (resetRecord.expiresAt <= new Date()) {
      return apiError({
        kode: 'TOKEN_KEDALUWARSA',
        pesan: 'Token reset kata sandi telah kedaluwarsa. Silakan ajukan permintaan baru.',
        status: 400,
      });
    }

    if (!resetRecord.pengguna.aktif) {
      return apiError({
        kode: 'AKUN_NONAKTIF',
        pesan: 'Akun Anda dinonaktifkan. Silakan hubungi Administrator.',
        status: 403,
      });
    }

    const newSandiHash = await hashPassword(password);

    await prisma.$transaction([
      prisma.pengguna.update({
        where: { id: resetRecord.penggunaId },
        data: {
          sandiHash: newSandiHash,
          wajibGantiSandi: false,
        },
      }),
      prisma.passwordResetToken.update({
        where: { id: resetRecord.id },
        data: { usedAt: new Date() },
      }),
      prisma.auditLog.create({
        data: {
          penggunaId: resetRecord.penggunaId,
          aksi: 'RESET_PASSWORD',
          entitas: 'PENGGUNA',
          entitasId: resetRecord.penggunaId,
          ipAddress,
        },
      }),
    ]);

    return apiSuccess(
      { reset: true },
      'Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru Anda.'
    );
  } catch (error) {
    console.error('[POST /api/auth/reset-password] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
