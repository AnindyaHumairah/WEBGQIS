import { NextRequest } from 'next/server';

import { getTransmissionStyle } from '@/configs/transmisi.config';
import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import {
  calculateRouteLengthKm,
  lineGeometry,
  serializeTransmisi,
  transmisiInclude,
  voltageNameForType,
} from '@/lib/transmisi/data';
import { transmisiInputSchema } from '@/lib/validations/transmisi.schema';

const ACTIVE_GI_STATUS = 'Beroperasi';
type RouteContext = { params: Promise<{ id: string }> };

function parseId(value: string) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function missing() {
  return apiError({
    kode: 'TIDAK_DITEMUKAN',
    pesan: 'Jalur transmisi tidak ditemukan.',
    status: 404,
  });
}

function validationError(errors: Array<{ field: string; message: string }>) {
  return apiError({
    kode: 'VALIDASI_GAGAL',
    pesan: 'Periksa kembali data jalur transmisi.',
    status: 400,
    rincian: errors,
  });
}

function uniqueError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

function duplicateCodeError() {
  return apiError({
    kode: 'DUPLIKAT_TERDETEKSI',
    pesan: 'Kode aset sudah digunakan.',
    status: 409,
    rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }],
  });
}

function hasValidCoordinates(point: { latitude: unknown; longitude: unknown }) {
  const latitude = Number(point.latitude);
  const longitude = Number(point.longitude);
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();
    const item = await prisma.transmisi.findFirst({
      where: { id, dihapusPada: null },
      include: transmisiInclude,
    });
    return item
      ? apiSuccess({ item: serializeTransmisi(item) }, 'Detail transmisi berhasil dimuat.')
      : missing();
  } catch (error) {
    console.error('[GET /api/transmisi/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Detail transmisi gagal dimuat.',
      status: 500,
    });
  }
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Format permintaan tidak valid.',
        status: 400,
      });
    }
    const parsed = transmisiInputSchema.safeParse(body);
    if (!parsed.success) {
      return validationError(
        parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        }))
      );
    }
    const input = parsed.data;
    const [activeCount, giAsal, giTujuan, tegangan, duplicate] = await Promise.all([
      prisma.garduInduk.count({ where: { dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } } }),
      prisma.garduInduk.findFirst({
        where: { id: input.giAsalId, dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
        select: { id: true, latitude: true, longitude: true },
      }),
      prisma.garduInduk.findFirst({
        where: { id: input.giTujuanId, dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
        select: { id: true, latitude: true, longitude: true },
      }),
      prisma.kategoriTegangan.findFirst({
        where: { nama: voltageNameForType(input.jenisJalur), aktif: true },
        select: { id: true },
      }),
      input.kodeAset
        ? prisma.transmisi.findFirst({
            where: { kodeAset: input.kodeAset, id: { not: id } },
            select: { id: true },
          })
        : null,
    ]);
    const errors: Array<{ field: string; message: string }> = [];
    if (activeCount < 2) {
      errors.push({
        field: 'giAsalId',
        message:
          'Minimal harus tersedia dua Gardu Induk berstatus Beroperasi untuk menyimpan jalur.',
      });
    }
    if (!giAsal) {
      errors.push({
        field: 'giAsalId',
        message: 'Gardu Induk asal tidak ditemukan atau tidak berstatus Beroperasi.',
      });
    } else if (!hasValidCoordinates(giAsal)) {
      errors.push({ field: 'giAsalId', message: 'Koordinat Gardu Induk asal belum valid.' });
    }
    if (!giTujuan) {
      errors.push({
        field: 'giTujuanId',
        message: 'Gardu Induk tujuan tidak ditemukan atau tidak berstatus Beroperasi.',
      });
    } else if (!hasValidCoordinates(giTujuan)) {
      errors.push({ field: 'giTujuanId', message: 'Koordinat Gardu Induk tujuan belum valid.' });
    }
    if (!tegangan) {
      errors.push({
        field: 'jenisJalur',
        message: `Kategori tegangan ${voltageNameForType(input.jenisJalur)} belum tersedia.`,
      });
    }
    if (duplicate) errors.push({ field: 'kodeAset', message: 'Kode aset sudah digunakan.' });
    if (errors.length) return validationError(errors);

    const coordinates: [number, number][] = [...input.ruteKoordinat];
    coordinates[0] = [Number(giAsal!.longitude), Number(giAsal!.latitude)];
    coordinates[coordinates.length - 1] = [Number(giTujuan!.longitude), Number(giTujuan!.latitude)];

    const updated = await prisma.$transaction(async (tx) => {
      const previous = await tx.transmisi.findFirst({
        where: { id, dihapusPada: null },
        include: transmisiInclude,
      });
      if (!previous) return null;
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
      const item = await tx.transmisi.update({
        where: { id },
        data: {
          namaAtauIdentitas: input.namaAtauIdentitas,
          kodeAset: input.kodeAset,
          giAsalId: giAsal!.id,
          giTujuanId: giTujuan!.id,
          legacyPembangkitAsalId: null,
          legacyPembangkitTujuanId: null,
          teganganId: tegangan!.id,
          geometri: lineGeometry(coordinates, {
            waypoints: input.titikAntara,
            estimated: true,
            routeSource: input.sumberRute,
          }),
          panjangJalur: calculateRouteLengthKm(coordinates),
          sumberId: source.id,
          diperbaruiOlehId: auth.user.id,
        },
        include: transmisiInclude,
      });
      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'UPDATE',
          entitas: 'transmisi',
          entitasId: id,
          nilaiLama: serializeTransmisi(previous),
          nilaiBaru: { ...serializeTransmisi(item), jenisJalur: input.jenisJalur },
        },
      });
      return item;
    });

    if (!updated) return missing();
    return apiSuccess(
      { item: serializeTransmisi(updated) },
      `${getTransmissionStyle(input.jenisJalur).label} berhasil diperbarui.`
    );
  } catch (error) {
    if (uniqueError(error)) return duplicateCodeError();
    console.error('[PATCH /api/transmisi/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Jalur transmisi gagal diperbarui.',
      status: 500,
    });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;
    const id = parseId((await params).id);
    if (!id) return missing();
    const deleted = await prisma.$transaction(async (tx) => {
      const previous = await tx.transmisi.findFirst({
        where: { id, dihapusPada: null },
        include: transmisiInclude,
      });
      if (!previous) return false;
      const deletedAt = new Date();
      await tx.transmisi.update({
        where: { id },
        data: { dihapusPada: deletedAt, diperbaruiOlehId: auth.user.id },
      });
      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'DELETE',
          entitas: 'transmisi',
          entitasId: id,
          nilaiLama: serializeTransmisi(previous),
          nilaiBaru: { dihapusPada: deletedAt.toISOString() },
        },
      });
      return true;
    });
    return deleted ? apiSuccess({ deleted: true }, 'Jalur transmisi berhasil dihapus.') : missing();
  } catch (error) {
    console.error('[DELETE /api/transmisi/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Jalur transmisi gagal dihapus.',
      status: 500,
    });
  }
}
