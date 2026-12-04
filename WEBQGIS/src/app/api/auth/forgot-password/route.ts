import { NextRequest } from 'next/server';

import { env } from '@/configs/env.config';
import { apiError, apiSuccess } from '@/lib/api-response';
import { generateResetToken } from '@/lib/auth/token';
import { sendPasswordResetEmail } from '@/lib/email/resend';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { forgotPasswordSchema } from '@/lib/validations/auth.schema';

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000; // 1 jam

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = forgotPasswordSchema.safeParse(body);

    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Format email tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const { email } = parsed.data;
    const ipAddress = getClientIp(req);

    const user = await prisma.pengguna.findUnique({
      where: { email },
      select: {
        id: true,
        nama: true,
        email: true,
        aktif: true,
      },
    });

    if (user && user.aktif) {
      const { rawToken, tokenHash } = generateResetToken();
      const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS);

      const createdToken = await prisma.$transaction(async (tx) => {
        await tx.passwordResetToken.updateMany({
          where: {
            penggunaId: user.id,
            usedAt: null,
          },
          data: {
            usedAt: new Date(),
          },
        });

        const tokenRecord = await tx.passwordResetToken.create({
          data: {
            penggunaId: user.id,
            tokenHash,
            expiresAt,
          },
        });

        await tx.auditLog.create({
          data: {
            penggunaId: user.id,
            aksi: 'FORGOT_PASSWORD',
            entitas: 'PENGGUNA',
            entitasId: user.id,
            ipAddress,
          },
        });

        return tokenRecord;
      });

      const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
      const resetUrl = `${baseUrl}/reset-password?token=${rawToken}`;

      try {
        await sendPasswordResetEmail({
          to: user.email,
          fullName: user.nama,
          resetUrl,
        });
      } catch (mailError) {
        await prisma.passwordResetToken.delete({
          where: { id: createdToken.id },
        });
        console.error('[POST /api/auth/forgot-password] Resend error:', mailError);
        return apiError({
          kode: 'KESALAHAN_SERVER',
          pesan: 'Gagal mengirim email reset kata sandi. Silakan coba lagi nanti.',
          status: 500,
        });
      }
    }

    return apiSuccess(
      { sent: true },
      'Jika email terdaftar dan aktif, tautan reset kata sandi telah dikirim.'
    );
  } catch (error) {
    console.error('[POST /api/auth/forgot-password] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
