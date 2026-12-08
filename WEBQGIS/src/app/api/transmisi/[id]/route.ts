import { NextRequest } from 'next/server';

import { getTransmissionStyle } from '@/configs/transmisi.config';
import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { calculateRouteLengthKm, lineGeometry, serializeTransmisi, transmisiInclude, voltageNameForType } from '@/lib/transmisi/data';
import { transmisiInputSchema } from '@/lib/validations/transmisi.schema';

type RouteContext = { params: Promise<{ id: string }> };
function parseId(value: string) { const id = Number(value); return Number.isInteger(id) && id > 0 ? id : null; }
function missing() { return apiError({ kode: 'TIDAK_DITEMUKAN', pesan: 'Jalur transmisi tidak ditemukan.', status: 404 }); }
function validationError(errors: Array<{ field: string; message: string }>) { return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Periksa kembali data jalur transmisi.', status: 400, rincian: errors }); }
function uniqueError(error: unknown) { return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002'; }
function duplicateCodeError() { return apiError({ kode: 'DUPLIKAT_TERDETEKSI', pesan: 'Kode aset sudah digunakan.', status: 409, rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }] }); }

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();
    const item = await prisma.transmisi.findFirst({ where: { id, dihapusPada: null }, include: transmisiInclude });
    return item ? apiSuccess({ item: serializeTransmisi(item) }, 'Detail transmisi berhasil dimuat.') : missing();
  } catch (error) {
    console.error('[GET /api/transmisi/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Detail transmisi gagal dimuat.', status: 500 });
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();
    let body: unknown;
    try { body = await request.json(); } catch { return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Format permintaan tidak valid.', status: 400 }); }
    const parsed = transmisiInputSchema.safeParse(body);
    if (!parsed.success) return validationError(parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })));
    const input = parsed.data;
    const [pembangkitAsal, pembangkitTujuan, tegangan, duplicate] = await Promise.all([
      prisma.pembangkit.findFirst({ where: { id: input.pembangkitAsalId, dihapusPada: null }, select: { id: true, latitude: true, longitude: true } }),
      prisma.pembangkit.findFirst({ where: { id: input.pembangkitTujuanId, dihapusPada: null }, select: { id: true, latitude: true, longitude: true } }),
      prisma.kategoriTegangan.findFirst({ where: { nama: voltageNameForType(input.jenisJalur), aktif: true }, select: { id: true } }),
      input.kodeAset ? prisma.transmisi.findFirst({ where: { kodeAset: input.kodeAset, id: { not: id } }, select: { id: true } }) : null,
    ]);
    const errors: Array<{ field: string; message: string }> = [];
    if (!pembangkitAsal) errors.push({ field: 'pembangkitAsalId', message: 'Pembangkit asal tidak ditemukan atau sudah dihapus.' });
    if (!pembangkitTujuan) errors.push({ field: 'pembangkitTujuanId', message: 'Pembangkit tujuan tidak ditemukan atau sudah dihapus.' });
    if (!tegangan) errors.push({ field: 'jenisJalur', message: `Kategori tegangan ${voltageNameForType(input.jenisJalur)} belum tersedia.` });
    if (duplicate) errors.push({ field: 'kodeAset', message: 'Kode aset sudah digunakan.' });
    if (errors.length) return validationError(errors);
    const coordinates: [number, number][] = [
      [Number(pembangkitAsal!.longitude), Number(pembangkitAsal!.latitude)],
      ...input.titikAntara.map((point) => [point.lng, point.lat] as [number, number]),
      [Number(pembangkitTujuan!.longitude), Number(pembangkitTujuan!.latitude)],
    ];

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.transmisi.findFirst({ where: { id, dihapusPada: null }, include: transmisiInclude });
      if (!previous) return null;
      const tanggalData = new Date(`${input.sumberData.tanggalData}T00:00:00.000Z`);
      let source = await tx.sumberData.findFirst({ where: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });
      if (!source) source = await tx.sumberData.create({ data: { namaSumber: input.sumberData.namaSumber, tanggalData }, select: { id: true } });
      const updated = await tx.transmisi.update({
        where: { id },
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
      await tx.auditLog.create({ data: { penggunaId: auth.user.id, aksi: 'UPDATE', entitas: 'transmisi', entitasId: id, nilaiLama: serializeTransmisi(previous), nilaiBaru: { ...serializeTransmisi(updated), jenisJalur: input.jenisJalur } } });
      return updated;
    });
    if (!result) return missing();
    return apiSuccess({ item: serializeTransmisi(result) }, `${getTransmissionStyle(input.jenisJalur).label} berhasil diperbarui.`);
  } catch (error) {
    if (uniqueError(error)) return duplicateCodeError();
    console.error('[PATCH /api/transmisi/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Jalur transmisi gagal diperbarui.', status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();
    const deleted = await prisma.$transaction(async (tx) => {
      const previous = await tx.transmisi.findFirst({ where: { id, dihapusPada: null }, include: transmisiInclude });
      if (!previous) return false;
      const deletedAt = new Date();
      await tx.transmisi.update({ where: { id }, data: { dihapusPada: deletedAt, diperbaruiOlehId: auth.user.id } });
      await tx.auditLog.create({ data: { penggunaId: auth.user.id, aksi: 'DELETE', entitas: 'transmisi', entitasId: id, nilaiLama: serializeTransmisi(previous), nilaiBaru: { dihapusPada: deletedAt.toISOString() } } });
      return true;
    });
    return deleted ? apiSuccess({ deleted: true }, 'Jalur transmisi berhasil dihapus.') : missing();
  } catch (error) {
    console.error('[DELETE /api/transmisi/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Jalur transmisi gagal dihapus.', status: 500 });
  }
}
