import { NextRequest } from 'next/server';

import { StatusAkun } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { verifyPassword } from '@/lib/auth/password';
import { issueSession } from '@/lib/auth/session';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { loginSchema } from '@/lib/validations/auth.schema';

const DUMMY_PASSWORD_HASH = '$2b$12$C6UzMDM.H6dfI/f/IKcEeO7eL5mP0P3fF8G9f.Z0H4r6q5oU4XqvK';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Email dan kata sandi wajib diisi dengan benar.',
        status: 422,
        rincian: formatZodErrors(parsed.error),
      });
    }

    const { email, password } = parsed.data;
    const ipAddress = getClientIp(req);

    const user = await prisma.pengguna.findUnique({
      where: { email },
      select: {
        id: true,
        nama: true,
        email: true,
        identitasLogin: true,
        sandiHash: true,
        aktif: true,
        statusAkun: true,
        dihapusPada: true,
        emailTerverifikasiPada: true,
        wajibGantiSandi: true,
        peran: {
          select: { nama: true },
        },
      },
    });

    const isPasswordValid = await verifyPassword(
      password,
      user ? user.sandiHash : DUMMY_PASSWORD_HASH
    );

    if (!user || !isPasswordValid || user.dihapusPada) {
      await prisma.auditLog.create({
        data: {
          penggunaId: user?.id ?? null,
          aksi: 'LOGIN_FAILED',
          entitas: 'PENGGUNA',
          entitasId: user?.id ?? null,
          nilaiBaru: { email },
          ipAddress,
        },
      });

      return apiError({
        kode: 'KREDENSIAL_SALAH',
        pesan: 'Email atau kata sandi tidak sesuai.',
        status: 401,
      });
    }

    if (user.statusAkun === StatusAkun.PENDING) {
      await prisma.auditLog.create({
        data: {
          penggunaId: user.id,
          aksi: 'LOGIN_BLOCKED_PENDING',
          entitas: 'PENGGUNA',
          entitasId: user.id,
          ipAddress,
        },
      });

      return apiError({
        kode: 'AKUN_MENUNGGU_PERSETUJUAN',
        pesan: 'Pendaftaran Anda sedang menunggu persetujuan Administrator.',
        status: 403,
      });
    }

    if (user.statusAkun !== StatusAkun.AKTIF || !user.aktif) {
      await prisma.auditLog.create({
        data: {
          penggunaId: user.id,
          aksi: 'LOGIN_BLOCKED_INACTIVE',
          entitas: 'PENGGUNA',
          entitasId: user.id,
          ipAddress,
        },
      });

      return apiError({
        kode: 'AKUN_NONAKTIF',
        pesan: 'Akun Anda dinonaktifkan. Silakan hubungi Administrator.',
        status: 403,
      });
    }

    if (!user.emailTerverifikasiPada) {
      return apiError({
        kode: 'EMAIL_BELUM_DIVERIFIKASI',
        pesan:
          'Email belum diverifikasi. Buka tautan verifikasi di email Anda atau kirim ulang dari halaman ini.',
        status: 403,
      });
    }

    await prisma.$transaction([
      prisma.pengguna.update({
        where: { id: user.id },
        data: { loginTerakhirPada: new Date() },
      }),
      prisma.auditLog.create({
        data: {
          penggunaId: user.id,
          aksi: 'LOGIN',
          entitas: 'PENGGUNA',
          entitasId: user.id,
          ipAddress,
        },
      }),
    ]);

    await issueSession({ id: user.id, email: user.email, role: user.peran.nama });

    return apiSuccess(
      {
        user: {
          id: user.id,
          nama: user.nama,
          email: user.email,
          identitasLogin: user.identitasLogin,
          role: user.peran.nama,
          aktif: user.aktif,
          statusAkun: user.statusAkun,
          wajibGantiSandi: user.wajibGantiSandi,
        },
      },
      'Berhasil masuk.'
    );
  } catch (error) {
    console.error('[POST /api/auth/login] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
