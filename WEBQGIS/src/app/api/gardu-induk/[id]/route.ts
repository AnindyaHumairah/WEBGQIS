import { NextRequest } from 'next/server';

import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { syncConnectedTransmissionEndpoints } from '@/lib/transmisi/data';
import { garduIndukInputSchema } from '@/lib/validations/gardu-induk.schema';

const assetInclude = {
  kabupatenKota: { select: { id: true, nama: true } },
  tegangan: { select: { id: true, nama: true } },
  status: { select: { id: true, nama: true } },
  sumber: { select: { id: true, namaSumber: true, tanggalData: true } },
  diperbaruiOleh: { select: { id: true, nama: true } },
} satisfies Prisma.GarduIndukInclude;

type AssetWithRelations = Prisma.GarduIndukGetPayload<{ include: typeof assetInclude }>;

function serializeAsset(asset: AssetWithRelations) {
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

function auditSnapshot(asset: AssetWithRelations) {
  return {
    nama: asset.nama,
    kodeAset: asset.kodeAset,
    up3: asset.up3,
    kabupatenKotaId: asset.kabupatenKotaId,
    keteranganLokasi: asset.keteranganLokasi,
    latitude: Number(asset.latitude),
    longitude: Number(asset.longitude),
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
  };
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const { id: rawId } = await params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });
    }

    const asset = await prisma.garduInduk.findFirst({
      where: { id, dihapusPada: null },
      include: assetInclude,
    });
    if (!asset)
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });

    return apiSuccess({ item: serializeAsset(asset) }, 'Detail Gardu Induk berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/gardu-induk/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Detail Gardu Induk gagal dimuat.',
      status: 500,
    });
  }
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const { id: rawId } = await params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });
    }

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

    const parsed = garduIndukInputSchema.safeParse(body);
    if (!parsed.success) {
      return validationError(
        parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        }))
      );
    }
    const input = parsed.data;

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.garduInduk.findFirst({
        where: { id, dihapusPada: null },
        include: assetInclude,
      });
      if (!previous) return { kind: 'missing' as const };

      const [district, status, voltage] = await Promise.all([
        tx.kabupatenKota.findUnique({ where: { id: input.kabupatenKotaId }, select: { id: true } }),
        tx.statusAset.findFirst({
          where: { id: input.statusId, aktif: true },
          select: { id: true },
        }),
        input.teganganId
          ? tx.kategoriTegangan.findFirst({
              where: { id: input.teganganId, aktif: true },
              select: { id: true },
            })
          : null,
      ]);

      const invalidReferences = [];
      if (!district)
        invalidReferences.push({
          field: 'kabupatenKotaId',
          message: 'Kabupaten/kota tidak ditemukan.',
        });
      if (!status)
        invalidReferences.push({
          field: 'statusId',
          message: 'Status tidak ditemukan atau tidak aktif.',
        });
      if (input.teganganId && !voltage)
        invalidReferences.push({
          field: 'teganganId',
          message: 'Kategori tegangan tidak ditemukan atau tidak aktif.',
        });
      if (invalidReferences.length)
        return { kind: 'validation' as const, errors: invalidReferences };

      if (input.kodeAset) {
        const duplicate = await tx.garduInduk.findFirst({
          where: { kodeAset: input.kodeAset, id: { not: id } },
          select: { id: true },
        });
        if (duplicate) return { kind: 'duplicate' as const };
      }

      let sourceId = previous.sumberId;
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

      const updated = await tx.garduInduk.update({
        where: { id },
        data: {
          nama: input.nama,
          kodeAset: input.kodeAset === undefined ? previous.kodeAset : input.kodeAset,
          up3: input.up3 === undefined ? previous.up3 : input.up3,
          kabupatenKotaId: input.kabupatenKotaId,
          keteranganLokasi:
            input.keteranganLokasi === undefined
              ? previous.keteranganLokasi
              : input.keteranganLokasi,
          latitude: input.latitude,
          longitude: input.longitude,
          teganganId: input.teganganId === undefined ? previous.teganganId : input.teganganId,
          kapasitas: input.kapasitas === undefined ? previous.kapasitas : input.kapasitas,
          bebanMw: input.bebanMw === undefined ? previous.bebanMw : input.bebanMw,
          jumlahTransformator:
            input.jumlahTransformator === undefined
              ? previous.jumlahTransformator
              : input.jumlahTransformator,
          statusId: input.statusId,
          sumberId: sourceId,
          diperbaruiOlehId: auth.user.id,
        },
        include: assetInclude,
      });

      if (
        Number(previous.latitude) !== input.latitude ||
        Number(previous.longitude) !== input.longitude
      ) {
        await syncConnectedTransmissionEndpoints(
          tx,
          { id, latitude: updated.latitude, longitude: updated.longitude },
          auth.user.id
        );
      }

      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'UPDATE',
          entitas: 'gardu_induk',
          entitasId: id,
          nilaiLama: auditSnapshot(previous),
          nilaiBaru: auditSnapshot(updated),
        },
      });

      return { kind: 'success' as const, asset: updated };
    });

    if (result.kind === 'missing')
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });
    if (result.kind === 'validation') return validationError(result.errors);
    if (result.kind === 'duplicate') return duplicateCodeError();

    return apiSuccess({ item: serializeAsset(result.asset) }, 'Gardu Induk berhasil diperbarui.');
  } catch (error) {
    if (isUniqueConstraintError(error)) return duplicateCodeError();
    console.error('[PATCH /api/gardu-induk/[id]] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Gardu Induk gagal diperbarui.',
      status: 500,
    });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    const { id: rawId } = await params;
    const id = Number(rawId);
    if (!Number.isInteger(id) || id <= 0) {
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });
    }

    const result = await prisma.$transaction(async (tx) => {
      const previous = await tx.garduInduk.findFirst({
        where: { id, dihapusPada: null },
        include: assetInclude,
      });
      if (!previous) return null;

      const deletedAt = new Date();
      const deleteResult = await tx.garduInduk.updateMany({
        where: { id, dihapusPada: null },
        data: { dihapusPada: deletedAt, diperbaruiOlehId: auth.user.id },
      });
      if (deleteResult.count === 0) return null;
      await tx.auditLog.create({
        data: {
          penggunaId: auth.user.id,
          aksi: 'DELETE',
          entitas: 'gardu_induk',
          entitasId: id,
          nilaiLama: auditSnapshot(previous),
          nilaiBaru: { dihapusPada: deletedAt.toISOString() },
        },
      });

      return previous;
    });

    if (!result)
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan: 'Gardu Induk tidak ditemukan.',
        status: 404,
      });
    return apiSuccess({ deleted: true }, 'Gardu Induk berhasil dihapus.');
  } catch (error) {
    console.error('[DELETE /api/gardu-induk/[id]] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Gardu Induk gagal dihapus.', status: 500 });
  }
}
