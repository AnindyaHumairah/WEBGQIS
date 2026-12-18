import { NextRequest } from 'next/server';

import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';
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

function validationError(errors: Array<{ field: string; message: string }>) {
  return apiError({
    kode: 'VALIDASI_GAGAL',
    pesan: 'Periksa kembali data jalur transmisi.',
    status: 400,
    rincian: errors,
  });
}

function duplicateCodeError() {
  return apiError({
    kode: 'DUPLIKAT_TERDETEKSI',
    pesan: 'Kode aset sudah digunakan.',
    status: 409,
    rincian: [{ field: 'kodeAset', message: 'Gunakan kode aset yang belum terdaftar.' }],
  });
}

function isUniqueConstraintError(error: unknown) {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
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

export async function GET(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const params = request.nextUrl.searchParams;
    const pageValue = Number(params.get('page') ?? 1);
    const pageSizeValue = Number(params.get('pageSize') ?? 10);
    const page = Number.isInteger(pageValue) && pageValue > 0 ? pageValue : 1;
    const pageSize = Number.isInteger(pageSizeValue)
      ? Math.min(100, Math.max(1, pageSizeValue))
      : 10;
    const search = params.get('search')?.trim();
    const jenisJalur = params.get('jenisJalur') as TransmissionType | null;
    const where: Prisma.TransmisiWhereInput = {
      dihapusPada: null,
      giAsalId: { not: null },
      giTujuanId: { not: null },
      giAsal: { dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
      giTujuan: { dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
      ...(jenisJalur === 'SUTET'
        ? { tegangan: { nama: voltageNameForType('SUTET') } }
        : jenisJalur === 'SUTT'
          ? { tegangan: { nama: voltageNameForType('SUTT') } }
          : {}),
      ...(search
        ? {
            OR: [
              { namaAtauIdentitas: { contains: search, mode: 'insensitive' } },
              { kodeAset: { contains: search, mode: 'insensitive' } },
              { giAsal: { nama: { contains: search, mode: 'insensitive' } } },
              { giTujuan: { nama: { contains: search, mode: 'insensitive' } } },
            ],
          }
        : {}),
    };

    const [items, total] = await Promise.all([
      prisma.transmisi.findMany({
        where,
        include: transmisiInclude,
        orderBy: { namaAtauIdentitas: 'asc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.transmisi.count({ where }),
    ]);

    return apiSuccess(
      {
        items: items.map(serializeTransmisi),
        pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
      },
      'Data transmisi berhasil dimuat.'
    );
  } catch (error) {
    console.error('[GET /api/transmisi] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Data transmisi gagal dimuat.',
      status: 500,
    });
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

    const [activeCount, giAsal, giTujuan, tegangan] = await Promise.all([
      prisma.garduInduk.count({
        where: { dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
      }),
      prisma.garduInduk.findFirst({
        where: { id: input.giAsalId, dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
        select: { id: true, nama: true, latitude: true, longitude: true },
      }),
      prisma.garduInduk.findFirst({
        where: { id: input.giTujuanId, dihapusPada: null, status: { nama: ACTIVE_GI_STATUS } },
        select: { id: true, nama: true, latitude: true, longitude: true },
      }),
      prisma.kategoriTegangan.findFirst({
        where: { nama: voltageNameForType(input.jenisJalur), aktif: true },
        select: { id: true, nama: true },
      }),
    ]);
    const errors: Array<{ field: string; message: string }> = [];
    if (activeCount < 2) {
      errors.push({
        field: 'giAsalId',
        message: 'Minimal harus tersedia dua Gardu Induk berstatus Beroperasi untuk membuat jalur.',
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
    if (errors.length) return validationError(errors);

    if (
      input.kodeAset &&
      (await prisma.transmisi.findUnique({
        where: { kodeAset: input.kodeAset },
        select: { id: true },
      }))
    ) {
      return duplicateCodeError();
    }

    const coordinates: [number, number][] = [...input.ruteKoordinat];
    coordinates[0] = [Number(giAsal!.longitude), Number(giAsal!.latitude)];
    coordinates[coordinates.length - 1] = [Number(giTujuan!.longitude), Number(giTujuan!.latitude)];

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
      const created = await tx.transmisi.create({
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
          aksi: 'CREATE',
          entitas: 'transmisi',
          entitasId: created.id,
          nilaiBaru: { ...serializeTransmisi(created), jenisJalur: input.jenisJalur },
        },
      });
      return created;
    });

    return apiSuccess(
      { item: serializeTransmisi(item) },
      `${getTransmissionStyle(input.jenisJalur).label} berhasil ditambahkan.`,
      201
    );
  } catch (error) {
    if (isUniqueConstraintError(error)) return duplicateCodeError();
    console.error('[POST /api/transmisi] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Jalur transmisi gagal disimpan.',
      status: 500,
    });
  }
}
