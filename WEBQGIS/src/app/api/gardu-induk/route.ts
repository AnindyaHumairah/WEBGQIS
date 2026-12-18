import { NextRequest } from 'next/server';

import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { garduIndukInputSchema } from '@/lib/validations/gardu-induk.schema';

const assetInclude = {
  kabupatenKota: { select: { id: true, nama: true } },
  tegangan: { select: { id: true, nama: true } },
  status: { select: { id: true, nama: true } },
  sumber: { select: { id: true, namaSumber: true, tanggalData: true } },
  diperbaruiOleh: { select: { id: true, nama: true } },
} satisfies Prisma.GarduIndukInclude;

function serializeAsset(asset: Prisma.GarduIndukGetPayload<{ include: typeof assetInclude }>) {
  return {
    ...asset,
    latitude: Number(asset.latitude),
    longitude: Number(asset.longitude),
    kapasitas: asset.kapasitas === null ? null : Number(asset.kapasitas),
    bebanMw: asset.bebanMw === null ? null : Number(asset.bebanMw),
    sumber: asset.sumber
      ? { ...asset.sumber, tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10) }
      : null,
  };
}

function validationError(issues: Array<{ field: string; message: string }>) {
  return apiError({
    kode: 'VALIDASI_GAGAL',
    pesan: 'Periksa kembali data Gardu Induk yang dimasukkan.',
    status: 422,
    rincian: issues,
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
    const kabupatenKotaId = Number(params.get('kabupatenKotaId')) || undefined;
    const statusId = Number(params.get('statusId')) || undefined;
    const teganganId = Number(params.get('teganganId')) || undefined;
    const sortOrder = params.get('sortOrder') === 'desc' ? 'desc' : 'asc';
    const sortBy = params.get('sortBy');

    const orderBy: Prisma.GarduIndukOrderByWithRelationInput = sortBy === 'kodeAset'
      ? { kodeAset: sortOrder }
      : sortBy === 'kabupatenKota'
        ? { kabupatenKota: { nama: sortOrder } }
        : sortBy === 'status'
          ? { status: { nama: sortOrder } }
          : sortBy === 'dibuatPada'
            ? { dibuatPada: sortOrder }
            : { nama: sortOrder };

    const where: Prisma.GarduIndukWhereInput = {
      dihapusPada: null,
      ...(kabupatenKotaId ? { kabupatenKotaId } : {}),
      ...(statusId ? { statusId } : {}),
      ...(teganganId ? { teganganId } : {}),
      ...(search ? {
        OR: [
          { nama: { contains: search, mode: 'insensitive' } },
          { kodeAset: { contains: search, mode: 'insensitive' } },
          { kabupatenKota: { nama: { contains: search, mode: 'insensitive' } } },
        ],
      } : {}),
    };

    const [items, total] = await Promise.all([
      prisma.garduInduk.findMany({
        where,
        include: assetInclude,
        orderBy,
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.garduInduk.count({ where }),
    ]);

    return apiSuccess({
      items: items.map(serializeAsset),
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    }, 'Data Gardu Induk berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/gardu-induk] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Data Gardu Induk gagal dimuat.', status: 500 });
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

    const parsed = garduIndukInputSchema.safeParse(body);
    if (!parsed.success) {
      return validationError(parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })));
    }

    const input = parsed.data;
    const result = await prisma.$transaction(async (tx) => {
      const [district, status, voltage] = await Promise.all([
        tx.kabupatenKota.findUnique({ where: { id: input.kabupatenKotaId }, select: { id: true } }),
        tx.statusAset.findFirst({ where: { id: input.statusId, aktif: true }, select: { id: true } }),
        input.teganganId ? tx.kategoriTegangan.findFirst({ where: { id: input.teganganId, aktif: true }, select: { id: true } }) : null,
      ]);

      const invalidReferences = [];
      if (!district) invalidReferences.push({ field: 'kabupatenKotaId', message: 'Kabupaten/kota tidak ditemukan.' });
      if (!status) invalidReferences.push({ field: 'statusId', message: 'Status tidak ditemukan atau tidak aktif.' });
      if (input.teganganId && !voltage) invalidReferences.push({ field: 'teganganId', message: 'Kategori tegangan tidak ditemukan atau tidak aktif.' });
      if (invalidReferences.length) return { kind: 'validation' as const, errors: invalidReferences };

      if (input.kodeAset) {
        const duplicate = await tx.garduInduk.findUnique({ where: { kodeAset: input.kodeAset }, select: { id: true } });
        if (duplicate) return { kind: 'duplicate' as const };
      }

      let sourceId: number | null = null;
      if (input.sumberData) {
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
        sourceId = source.id;
      }

      const asset = await tx.garduInduk.create({
        data: {
          nama: input.nama,
          kodeAset: input.kodeAset ?? null,
          up3: input.up3 ?? null,
          kabupatenKotaId: input.kabupatenKotaId,
          keteranganLokasi: input.keteranganLokasi ?? null,
          latitude: input.latitude,
          longitude: input.longitude,
          teganganId: input.teganganId ?? null,
          kapasitas: input.kapasitas ?? null,
          bebanMw: input.bebanMw ?? null,
          jumlahTransformator: input.jumlahTransformator ?? null,
          statusId: input.statusId,
          sumberId: sourceId,
          diperbaruiOlehId: auth.user.id,
        },
        include: assetInclude,
      });

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'CREATE',
          entitas: 'gardu_induk',
          entitasId: asset.id,
          nilaiBaru: {
            nama: asset.nama,
            kodeAset: asset.kodeAset,
            up3: asset.up3,
            latitude: Number(asset.latitude),
            longitude: Number(asset.longitude),
            kabupatenKotaId: asset.kabupatenKotaId,
            keteranganLokasi: asset.keteranganLokasi,
            teganganId: asset.teganganId,
            kapasitas: asset.kapasitas === null ? null : Number(asset.kapasitas),
            bebanMw: asset.bebanMw === null ? null : Number(asset.bebanMw),
            jumlahTransformator: asset.jumlahTransformator,
            statusId: asset.statusId,
            sumberId: asset.sumberId,
            sumberData: asset.sumber
              ? {
                  namaSumber: asset.sumber.namaSumber,
                  tanggalData: asset.sumber.tanggalData.toISOString().slice(0, 10),
                }
              : null,
          },
        },
      });

      return { kind: 'success' as const, asset };
    });

    if (result.kind === 'validation') return validationError(result.errors);
    if (result.kind === 'duplicate') {
      return apiError({ kode: 'DUPLIKAT_TERDETEKSI', pesan: 'Kode aset sudah digunakan.', status: 409, rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }] });
    }

    return apiSuccess({ item: serializeAsset(result.asset) }, 'Gardu Induk berhasil ditambahkan.', 201);
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return apiError({ kode: 'DUPLIKAT_TERDETEKSI', pesan: 'Kode aset sudah digunakan.', status: 409, rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }] });
    }
    console.error('[POST /api/gardu-induk] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Gardu Induk gagal disimpan.', status: 500 });
  }
}
