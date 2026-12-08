import { NextRequest } from 'next/server';

import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';
import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { calculateRouteLengthKm, lineGeometry, serializeTransmisi, transmisiInclude, voltageNameForType } from '@/lib/transmisi/data';
import { transmisiInputSchema } from '@/lib/validations/transmisi.schema';

function validationError(errors: Array<{ field: string; message: string }>) {
  return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Periksa kembali data jalur transmisi.', status: 400, rincian: errors });
}

function duplicateCodeError() {
  return apiError({ kode: 'DUPLIKAT_TERDETEKSI', pesan: 'Kode aset sudah digunakan.', status: 409, rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }] });
}

function isUniqueConstraintError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const params = request.nextUrl.searchParams;
    const pageValue = Number(params.get('page') ?? 1);
    const pageSizeValue = Number(params.get('pageSize') ?? 10);
    const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
    const pageSize = Number.isInteger(pageSizeValue) ? Math.min(100, Math.max(1, pageSizeValue)) : 10;
    const search = params.get('search')?.trim();
    const jenisJalur = params.get('jenisJalur');
    const where: Prisma.TransmisiWhereInput = {
      dihapusPada: null,
      pembangkitAsalId: { not: null },
      pembangkitTujuanId: { not: null },
      ...(jenisJalur === 'SUTET' ? { tegangan: { nama: '275 kV' } } : jenisJalur === 'SUTT' ? { tegangan: { nama: '150 kV' } } : {}),
      ...(search ? { OR: [
        { namaAtauIdentitas: { contains: search, mode: 'insensitive' } },
        { kodeAset: { contains: search, mode: 'insensitive' } },
        { pembangkitAsal: { nama: { contains: search, mode: 'insensitive' } } },
        { pembangkitTujuan: { nama: { contains: search, mode: 'insensitive' } } },
      ] } : {}),
    };
    const [items, total] = await Promise.all([
      prisma.transmisi.findMany({ where, include: transmisiInclude, orderBy: { namaAtauIdentitas: 'asc' }, skip: (page - 1) * pageSize, take: pageSize }),
      prisma.transmisi.count({ where }),
    ]);

    return apiSuccess({ items: items.map(serializeTransmisi), pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } }, 'Data transmisi berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/transmisi] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Data transmisi gagal dimuat.', status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    let body: unknown;
    try { body = await request.json(); } catch { return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Format permintaan tidak valid.', status: 400 }); }

    const parsed = transmisiInputSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })));
    const input = parsed.data;
    if (input.pembangkitAsalId === input.pembangkitTujuanId) return validationError([{ field: 'pembangkitTujuanId', message: 'Pembangkit asal dan tujuan harus berbeda.' }]);

    const [pembangkitAsal, pembangkitTujuan, tegangan] = await Promise.all([
      prisma.pembangkit.findFirst({ where: { id: input.pembangkitAsalId, dihapusPada: null }, select: { id: true, nama: true, latitude: true, longitude: true } }),
      prisma.pembangkit.findFirst({ where: { id: input.pembangkitTujuanId, dihapusPada: null }, select: { id: true, nama: true, latitude: true, longitude: true } }),
      prisma.kategoriTegangan.findFirst({ where: { nama: voltageNameForType(input.jenisJalur), aktif: true }, select: { id: true, nama: true } }),
    ]);
    const errors: Array<{ field: string; message: string }> = [];
    if (!pembangkitAsal) errors.push({ field: 'pembangkitAsalId', message: 'Pembangkit asal tidak ditemukan atau sudah dihapus.' });
    if (!pembangkitTujuan) errors.push({ field: 'pembangkitTujuanId', message: 'Pembangkit tujuan tidak ditemukan atau sudah dihapus.' });
    if (!tegangan) errors.push({ field: 'jenisJalur', message: `Kategori tegangan ${voltageNameForType(input.jenisJalur)} belum tersedia.` });
    if (errors.length) return validationError(errors);

    if (input.kodeAset && await prisma.transmisi.findUnique({ where: { kodeAset: input.kodeAset }, select: { id: true } })) return duplicateCodeError();
    const coordinates: [number, number][] = [
      [Number(pembangkitAsal!.longitude), Number(pembangkitAsal!.latitude)],
      ...input.titikAntara.map((point) => [point.lng, point.lat] as [number, number]),
      [Number(pembangkitTujuan!.longitude), Number(pembangkitTujuan!.latitude)],
    ];

    const item = await prisma.$transaction(async (tx) => {
      const tanggalData = new Date(`${input.sumberData.tanggalData}T00:00:00.000Z`);
      let source = await tx.sumberData.findFirst({ where: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });
      if (!source) source = await tx.sumberData.create({ data: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });
      const created = await tx.transmisi.create({
        data: {
          namaAtauIdentitas: input.namaAtauIdentitas,
          kodeAset: input.kodeAset,
          pembangkitAsalId: pembangkitAsal!.id,
          pembangkitTujuanId: pembangkitTujuan!.id,
          teganganId: tegangan!.id,
          geometri: lineGeometry(coordinates),
          panjangJalur: calculateRouteLengthKm(coordinates),
          sumberId: source.id,
          diperbaruiOlehId: auth.user.id,
        },
        include: transmisiInclude,
      });
      await tx.auditLog.create({ data: { penggunaId: auth.user.id, aksi: 'CREATE', entitas: 'transmisi', entitasId: created.id, nilaiBaru: { ...serializeTransmisi(created), jenisJalur: input.jenisJalur } } });
      return created;
    });
    return apiSuccess({ item: serializeTransmisi(item) }, `${getTransmissionStyle(input.jenisJalur).label} berhasil ditambahkan.`, 201);
  } catch (error) {
    if (isUniqueConstraintError(error)) return duplicateCodeError();
    console.error('[POST /api/transmisi] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Jalur transmisi gagal disimpan.', status: 500 });
  }
}
