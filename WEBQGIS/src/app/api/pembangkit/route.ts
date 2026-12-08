import { NextRequest } from 'next/server';

import { PEMBANGKIT_STATUS_NAMES } from '@/configs/pembangkit.config';
import type { Prisma } from '@/generated/prisma/client';
import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { isAllowedPembangkitStatusName, isUniqueConstraintError, normalizedPembangkitPlan, pembangkitAuditSnapshot, pembangkitInclude, pembangkitValidationError, serializePembangkit, validatePembangkitPlan } from '@/lib/pembangkit/data';
import { prisma } from '@/lib/prisma';
import type { PembangkitInput } from '@/lib/validations/pembangkit.schema';
import { pembangkitInputSchema } from '@/lib/validations/pembangkit.schema';

function duplicateCodeError() {
  return apiError({
    kode: 'DUPLIKAT_TERDETEKSI',
    pesan: 'Kode aset sudah digunakan.',
    status: 409,
    rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }],
  });
}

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

    const orderBy: Prisma.PembangkitOrderByWithRelationInput = sortBy === 'kodeAset'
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
      ...(search ? {
        OR: [
          { nama: { contains: search, mode: 'insensitive' } },
          { kodeAset: { contains: search, mode: 'insensitive' } },
          { operator: { contains: search, mode: 'insensitive' } },
          { jenis: { nama: { contains: search, mode: 'insensitive' } } },
          { kabupatenKota: { nama: { contains: search, mode: 'insensitive' } } },
        ],
      } : {}),
    };

    const [items, total] = await Promise.all([
      prisma.pembangkit.findMany({ where, include: pembangkitInclude, orderBy, skip: (page - 1) * pageSize, take: pageSize }),
      prisma.pembangkit.count({ where }),
    ]);

    return apiSuccess({
      items: items.map(serializePembangkit),
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    }, 'Data pembangkit berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pembangkit] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Data pembangkit gagal dimuat.', status: 500 });
  }
}

async function validateReferences(input: PembangkitInput, statusNames: readonly string[]) {
  const [jenis, district, status, voltage] = await Promise.all([
    prisma.jenisPembangkit.findFirst({ where: { id: input.jenisId, aktif: true }, select: { id: true } }),
    prisma.kabupatenKota.findUnique({ where: { id: input.kabupatenKotaId }, select: { id: true } }),
    prisma.statusAset.findFirst({ where: { id: input.statusId, aktif: true, nama: { in: [...statusNames] } }, select: { id: true, nama: true } }),
    input.teganganId ? prisma.kategoriTegangan.findFirst({ where: { id: input.teganganId, aktif: true }, select: { id: true } }) : null,
  ]);

  const errors: Array<{ field: string; message: string }> = [];
  if (!jenis) errors.push({ field: 'jenisId', message: 'Jenis pembangkit tidak ditemukan atau tidak aktif.' });
  if (!district) errors.push({ field: 'kabupatenKotaId', message: 'Kabupaten/kota tidak ditemukan.' });
  if (!status) errors.push({ field: 'statusId', message: 'Status pembangkit tidak ditemukan atau tidak aktif.' });
  if (input.teganganId && !voltage) errors.push({ field: 'teganganId', message: 'Tegangan tidak ditemukan atau tidak aktif.' });
  if (status && !isAllowedPembangkitStatusName(status.nama)) errors.push({ field: 'statusId', message: 'Status pembangkit tidak didukung.' });

  return { errors, status };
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
      return pembangkitValidationError(parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })));
    }
    const input = parsed.data;

    const { errors, status } = await validateReferences(input, PEMBANGKIT_STATUS_NAMES);
    if (status) errors.push(...validatePembangkitPlan(status.nama, input));
    if (errors.length) return pembangkitValidationError(errors);

    if (input.kodeAset) {
      const duplicate = await prisma.pembangkit.findUnique({ where: { kodeAset: input.kodeAset }, select: { id: true } });
      if (duplicate) return duplicateCodeError();
    }

    const item = await prisma.$transaction(async (tx) => {
      const tanggalData = new Date(`${input.sumberData.tanggalData}T00:00:00.000Z`);
      let source = await tx.sumberData.findFirst({
        where: { namaSumber: input.sumberData.namaSumber, tanggalData },
        select: { id: true },
      });
      if (!source) {
        source = await tx.sumberData.create({
          data: { namaSumber: input.sumberData.namaSumber, tanggalData },
          select: { id: true },
        });
      }

      const created = await tx.pembangkit.create({
        data: {
          nama: input.nama,
          kodeAset: input.kodeAset,
          jenisId: input.jenisId,
          kabupatenKotaId: input.kabupatenKotaId,
          keteranganLokasi: input.keteranganLokasi,
          latitude: input.latitude,
          longitude: input.longitude,
          operator: input.operator,
          kelompokSimbol: input.kelompokSimbol,
          teganganId: input.teganganId,
          kapasitasTerpasang: input.kapasitasTerpasang,
          tahunOperasi: input.tahunOperasi,
          ...normalizedPembangkitPlan(status!.nama, input),
          statusId: input.statusId,
          sumberId: source.id,
          diperbaruiOlehId: auth.user.id,
        },
        include: pembangkitInclude,
      });

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'CREATE',
          entitas: 'pembangkit',
          entitasId: created.id,
          nilaiBaru: pembangkitAuditSnapshot(created),
        },
      });

      return created;
    });

    return apiSuccess({ item: serializePembangkit(item) }, 'Pembangkit berhasil ditambahkan.', 201);
  } catch (error) {
    if (isUniqueConstraintError(error)) return duplicateCodeError();
    console.error('[POST /api/pembangkit] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pembangkit gagal disimpan.', status: 500 });
  }
}
