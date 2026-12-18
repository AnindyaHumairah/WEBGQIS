import { NextRequest } from 'next/server';

import type { Prisma } from '@/generated/prisma/client';
import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import {
  isUniqueConstraintError,
  pembangkitAuditSnapshot,
  pembangkitInclude,
  pembangkitValidationError,
  serializePembangkit,
} from '@/lib/pembangkit/data';
import { prisma } from '@/lib/prisma';
import { pembangkitInputSchema } from '@/lib/validations/pembangkit.schema';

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
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const params = request.nextUrl.searchParams;
    const { page, pageSize } = readPagination(params);
    const search = params.get('search')?.trim();
    const jenisId = Number(params.get('jenisId')) || undefined;
    const kabupatenKotaId = Number(params.get('kabupatenKotaId')) || undefined;
    const statusId = Number(params.get('statusId')) || undefined;
    const teganganId = Number(params.get('teganganId')) || undefined;
    const sortOrder = params.get('sortOrder') === 'desc' ? 'desc' : 'asc';
    const sortBy = params.get('sortBy');

    const orderBy: Prisma.PembangkitOrderByWithRelationInput =
      sortBy === 'kodeAset'
        ? { kodeAset: sortOrder }
        : sortBy === 'jenis'
          ? { jenis: { nama: sortOrder } }
          : sortBy === 'kabupatenKota'
            ? { kabupatenKota: { nama: sortOrder } }
            : sortBy === 'status'
              ? { status: { nama: sortOrder } }
              : sortBy === 'dibuatPada'
                ? { dibuatPada: sortOrder }
                : { nama: sortOrder };

    const where: Prisma.PembangkitWhereInput = {
      dihapusPada: null,
      ...(jenisId ? { jenisId } : {}),
      ...(kabupatenKotaId ? { kabupatenKotaId } : {}),
      ...(statusId ? { statusId } : {}),
      ...(teganganId ? { teganganId } : {}),
      ...(search
        ? {
            OR: [
              { nama: { contains: search, mode: 'insensitive' } },
              { kodeAset: { contains: search, mode: 'insensitive' } },
              { operator: { contains: search, mode: 'insensitive' } },
              { jenis: { nama: { contains: search, mode: 'insensitive' } } },
              { kabupatenKota: { nama: { contains: search, mode: 'insensitive' } } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.pembangkit.findMany({
        where,
        include: pembangkitInclude,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.pembangkit.count({ where }),
    ]);

    return apiSuccess(
      {
        items: items.map(serializePembangkit),
        pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
      },
      'Data pembangkit berhasil dimuat.'
    );
  } catch (error) {
    console.error('[GET /api/pembangkit] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Data pembangkit gagal dimuat.', status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Format permintaan tidak valid.', status: 400 });
    }

    const parsed = pembangkitInputSchema.safeParse(body);
    if (!parsed.success) {
      return pembangkitValidationError(
        parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        }))
      );
    }
    const input = parsed.data;

    const created = await prisma.$transaction(async (tx) => {
      const item = await tx.pembangkit.create({
        data: {
          nama: input.nama,
          kodeAset: null,
          jenisId: null,
          kabupatenKotaId: null,
          keteranganLokasi: input.keterangan,
          latitude: input.latitude,
          longitude: input.longitude,
          operator: input.operator,
          kelompokSimbol: input.kelompokSimbol,
          teganganId: null,
          kapasitasTerpasang: input.kapasitasTerpasang,
          tahunOperasi: null,
          kapasitasRencana: null,
          targetCod: null,
          progressPembangunan: null,
          statusRencana: null,
          statusId: null,
          sumberId: null,
          diperbaruiOlehId: auth.user.id,
        },
        include: pembangkitInclude,
      });

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'CREATE',
          entitas: 'pembangkit',
          entitasId: item.id,
          nilaiBaru: pembangkitAuditSnapshot(item),
        },
      });

      return item;
    });

    return apiSuccess({ item: serializePembangkit(created) }, 'Pembangkit berhasil ditambahkan.', 201);
  } catch (error) {
    if (isUniqueConstraintError(error)) {
      return apiError({
        kode: 'DUPLIKAT_TERDETEKSI',
        pesan: 'Data pembangkit melanggar aturan unik.',
        status: 409,
      });
    }
    console.error('[POST /api/pembangkit] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pembangkit gagal disimpan.', status: 500 });
  }
}
