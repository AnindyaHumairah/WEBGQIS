import { NextRequest } from 'next/server';

import { Prisma, RoleName } from '@/generated/prisma/client';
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

function parseDate(value: string | null, field: string) {
  if (!value) return { date: null, error: null };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return { date: null, error: `${field} harus menggunakan format tanggal yang valid.` };
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return { date: null, error: `${field} tidak valid.` };
  return { date, error: null };
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    const params = request.nextUrl.searchParams;
    const { page, pageSize } = readPagination(params);
    const search = params.get('search')?.trim();
    const aksi = params.get('aksi')?.trim();
    const entitas = params.get('entitas')?.trim();
    const from = parseDate(params.get('from'), 'Tanggal awal');
    const to = parseDate(params.get('to'), 'Tanggal akhir');
    if (from.error || to.error) return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Rentang tanggal audit tidak valid.', status: 400, rincian: [{ field: from.error ? 'from' : 'to', message: from.error ?? to.error! }] });
    if (from.date && to.date && from.date > to.date) return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Tanggal awal harus sama atau sebelum tanggal akhir.', status: 400 });

    const where: Prisma.AuditLogWhereInput = {
      ...(aksi ? { aksi: { contains: aksi, mode: 'insensitive' } } : {}),
      ...(entitas ? { entitas: { contains: entitas, mode: 'insensitive' } } : {}),
      ...(from.date || to.date ? { waktu: {
        ...(from.date ? { gte: from.date } : {}),
        ...(to.date ? { lt: new Date(to.date.getTime() + 24 * 60 * 60 * 1000) } : {}),
      } } : {}),
      ...(search ? { OR: [
        { aksi: { contains: search, mode: 'insensitive' } },
        { entitas: { contains: search, mode: 'insensitive' } },
        { ipAddress: { contains: search, mode: 'insensitive' } },
        { pengguna: { is: { nama: { contains: search, mode: 'insensitive' } } } },
        { pengguna: { is: { email: { contains: search, mode: 'insensitive' } } } },
        ...(Number.isInteger(Number(search)) ? [{ entitasId: { equals: Number(search) } }] : []),
      ] } : {}),
    };

    const [items, total] = await Promise.all([
      prisma.auditLog.findMany({
        where,
        orderBy: [{ waktu: 'desc' }, { id: 'desc' }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          penggunaId: true,
          aksi: true,
          entitas: true,
          entitasId: true,
          nilaiLama: true,
          nilaiBaru: true,
          ipAddress: true,
          waktu: true,
          pengguna: { select: { id: true, nama: true, email: true } },
        },
      }),
      prisma.auditLog.count({ where }),
    ]);

    return apiSuccess({
      items: items.map((item) => ({ ...item, waktu: item.waktu.toISOString() })),
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    }, 'Audit Log berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/audit-log] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Audit Log gagal dimuat.', status: 500 });
  }
}
