import { RoleName } from '@/generated/prisma/client';
import { NextRequest } from 'next/server';

import { apiError, apiSuccess } from '@/lib/api-response';
import { sendVerificationEmailToUser } from '@/lib/auth/email-verification';
import { hashPassword } from '@/lib/auth/password';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { registerSchema } from '@/lib/validations/auth.schema';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = registerSchema.safeParse(body);

    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Data pendaftaran tidak valid.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const { fullName, email, password } = parsed.data;
    const ipAddress = getClientIp(req);

    const existingUser = await prisma.pengguna.findUnique({
      where: { email },
      select: { id: true },
    });

    if (existingUser) {
      return apiError({
        kode: 'EMAIL_SUDAH_TERDAFTAR',
        pesan: 'Email sudah terdaftar. Silakan gunakan email lain atau masuk.',
        status: 409,
        rincian: [{ field: 'email', message: 'Email sudah terdaftar' }],
      });
    }

    const sandiHash = await hashPassword(password);

    const createdUser = await prisma.$transaction(async (tx) => {
      const petugasRole = await tx.peran.upsert({
        where: { nama: RoleName.PETUGAS },
        update: {},
        create: { nama: RoleName.PETUGAS },
      });

      const user = await tx.pengguna.create({
        data: {
          nama: fullName,
          email,
          sandiHash,
          peranId: petugasRole.id,
          aktif: true,
        },
        select: {
          id: true,
          nama: true,
          email: true,
          aktif: true,
          wajibGantiSandi: true,
          peran: {
            select: { nama: true },
          },
        },
      });

      await tx.auditLog.create({
        data: {
          penggunaId: user.id,
          aksi: 'REGISTER',
          entitas: 'PENGGUNA',
          entitasId: user.id,
          nilaiBaru: {
            email: user.email,
            role: user.peran.nama,
          },
          ipAddress,
        },
      });

      return user;
    });

    try {
      await sendVerificationEmailToUser({ id: createdUser.id, nama: createdUser.nama, email: createdUser.email });
    } catch (mailError) {
      console.error('[POST /api/auth/register] Verification email error:', mailError);
      return apiError({
        kode: 'KESALAHAN_SERVER',
        pesan: 'Akun berhasil dibuat, tetapi email verifikasi gagal dikirim. Periksa konfigurasi email lalu minta kirim ulang verifikasi dari halaman login.',
        status: 502,
      });
    }

    return apiSuccess(
      { sent: true },
      'Pendaftaran berhasil. Buka email Anda untuk verifikasi sebelum masuk.',
      201,
    );
  } catch (error) {
    console.error('[POST /api/auth/register] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
