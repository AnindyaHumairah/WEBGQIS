import { NextRequest } from 'next/server';

import { Prisma, RoleName, StatusAkun } from '@/generated/prisma/client';
import { apiError, type ApiErrorCode,apiSuccess } from '@/lib/api-response';
import { sendVerificationEmailToUser } from '@/lib/auth/email-verification';
import { hashPassword } from '@/lib/auth/password';
import { formatZodErrors, getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';
import { registerSchema } from '@/lib/validations/auth.schema';

function usernameBase(name: string) {
  const normalized = name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return (normalized || 'petugas').slice(0, 90);
}

function isUniqueConstraintError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

function registrationError(code: ApiErrorCode, message: string) {
  return apiError({
    kode: code,
    pesan: message,
    status: 409,
    rincian: [{ field: 'email', message }],
  });
}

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
    const existingEmail = await prisma.pengguna.findFirst({
      where: { email: { equals: email, mode: 'insensitive' } },
      select: { id: true },
    });
    if (existingEmail) {
      return registrationError(
        'EMAIL_SUDAH_TERDAFTAR',
        'Email sudah terdaftar. Silakan gunakan email lain atau masuk.'
      );
    }

    const sandiHash = await hashPassword(password);
    const base = usernameBase(fullName);
    let createdUser: {
      id: number;
      nama: string;
      email: string;
      identitasLogin: string;
    } | null = null;

    for (let attempt = 0; attempt < 5 && !createdUser; attempt += 1) {
      try {
        createdUser = await prisma.$transaction(async (tx) => {
          let username = base;
          let suffix = 2;
          while (
            await tx.pengguna.findUnique({
              where: { identitasLogin: username },
              select: { id: true },
            })
          ) {
            username = `${base.slice(0, 100 - String(suffix).length)}${suffix}`;
            suffix += 1;
          }

          const petugasRole = await tx.peran.upsert({
            where: { nama: RoleName.PETUGAS },
            update: {},
            create: { nama: RoleName.PETUGAS },
          });
          const user = await tx.pengguna.create({
            data: {
              nama: fullName,
              email,
              identitasLogin: username,
              sandiHash,
              peranId: petugasRole.id,
              aktif: false,
              statusAkun: StatusAkun.PENDING,
            },
            select: { id: true, nama: true, email: true, identitasLogin: true },
          });

          await tx.auditLog.create({
            data: {
              penggunaId: user.id,
              aksi: 'REGISTER',
              entitas: 'PENGGUNA',
              entitasId: user.id,
              nilaiBaru: {
                email: user.email,
                username: user.identitasLogin,
                role: RoleName.PETUGAS,
                statusAkun: StatusAkun.PENDING,
              },
              ipAddress,
            },
          });
          return user;
        });
      } catch (error) {
        if (!isUniqueConstraintError(error)) throw error;
        const duplicateEmail = await prisma.pengguna.findFirst({
          where: { email: { equals: email, mode: 'insensitive' } },
          select: { id: true },
        });
        if (duplicateEmail) {
          return registrationError(
            'EMAIL_SUDAH_TERDAFTAR',
            'Email sudah terdaftar. Silakan gunakan email lain atau masuk.'
          );
        }
      }
    }

    if (!createdUser) {
      return apiError({
        kode: 'KESALAHAN_SERVER',
        pesan: 'Username otomatis gagal dibuat. Silakan coba kembali.',
        status: 503,
      });
    }

    try {
      await sendVerificationEmailToUser(createdUser);
    } catch (mailError) {
      console.error('[POST /api/auth/register] Verification email error:', mailError);
      return apiError({
        kode: 'KESALAHAN_SERVER',
        pesan:
          'Akun menunggu persetujuan Admin, tetapi email verifikasi gagal dikirim. Minta kirim ulang email verifikasi dari halaman login.',
        status: 502,
      });
    }

    return apiSuccess(
      { sent: true },
      'Pendaftaran berhasil. Verifikasi email Anda; akun akan menunggu persetujuan Admin sebelum dapat masuk.',
      201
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
