import { NextRequest } from 'next/server';

import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

function readPagination(searchParams: URLSearchParams) {
  const rawPage = Number(searchParams.get('page') ?? 1);
  const rawPageSize = Number(searchParams.get('pageSize') ?? 10);
  return {
    page: Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1,
    pageSize: Number.isInteger(rawPageSize) ? Math.min(100, Math.max(1, rawPageSize)) : 10,
  };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    const params = request.nextUrl.searchParams;
    const { page, pageSize } = readPagination(params);
    const search = params.get('search')?.trim();
    const where = {
      peran: { nama: RoleName.PETUGAS },
      dihapusPada: null,
      ...(search
        ? {
            OR: [
              { nama: { contains: search, mode: 'insensitive' as const } },
              { email: { contains: search, mode: 'insensitive' as const } },
              { identitasLogin: { contains: search, mode: 'insensitive' as const } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.pengguna.findMany({
        where,
        orderBy: [{ dibuatPada: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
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
      }),
      prisma.pengguna.count({ where }),
    ]);

    return apiSuccess(
      {
        items: items.map((item) => ({
          ...item,
          emailTerverifikasiPada: item.emailTerverifikasiPada?.toISOString() ?? null,
          dibuatPada: item.dibuatPada.toISOString(),
          loginTerakhirPada: item.loginTerakhirPada?.toISOString() ?? null,
          role: item.peran.nama,
        })),
        pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
      },
      'Daftar petugas berhasil dimuat.'
    );
  } catch (error) {
    console.error('[GET /api/pengguna] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Daftar petugas gagal dimuat.',
      status: 500,
    });
  }
}
