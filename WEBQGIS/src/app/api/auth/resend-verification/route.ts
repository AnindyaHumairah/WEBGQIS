import { NextRequest } from 'next/server';

import { StatusAkun } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { sendVerificationEmailToUser } from '@/lib/auth/email-verification';
import { formatZodErrors } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { forgotPasswordSchema } from '@/lib/validations/auth.schema';

export async function POST(req: NextRequest) {
  try {
    const parsed = forgotPasswordSchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Format email tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const user = await prisma.pengguna.findUnique({
      where: { email: parsed.data.email },
      select: {
        id: true,
        nama: true,
        email: true,
        aktif: true,
        statusAkun: true,
        dihapusPada: true,
        emailTerverifikasiPada: true,
      },
    });
    if (
      user &&
      !user.dihapusPada &&
      user.statusAkun !== StatusAkun.NONAKTIF &&
      !user.emailTerverifikasiPada
    ) {
      await sendVerificationEmailToUser(user);
    }

    return apiSuccess(
      { sent: true },
      'Jika akun terdaftar dan belum diverifikasi, email verifikasi telah dikirim.'
    );
  } catch (error) {
    console.error('[POST /api/auth/resend-verification] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Email verifikasi gagal dikirim. Periksa konfigurasi email lalu coba lagi.',
      status: 502,
    });
  }
}
