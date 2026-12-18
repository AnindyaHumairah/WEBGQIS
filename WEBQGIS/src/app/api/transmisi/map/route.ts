import { getTransmissionType } from '@/configs/transmisi.config';
import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { readLineCoordinates, readRouteMetadata } from '@/lib/transmisi/data';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const items = await prisma.transmisi.findMany({
      where: {
        dihapusPada: null,
        giAsalId: { not: null },
        giTujuanId: { not: null },
        giAsal: { dihapusPada: null, status: { nama: 'Beroperasi' } },
        giTujuan: { dihapusPada: null, status: { nama: 'Beroperasi' } },
      },
      orderBy: { namaAtauIdentitas: 'asc' },
      include: {
        tegangan: { select: { nama: true } },
        giAsal: { select: { id: true, nama: true } },
        giTujuan: { select: { id: true, nama: true } },
      },
    });
    const mapped = items.flatMap((item) => {
      const jenisJalur = getTransmissionType(item.tegangan?.nama);
      const coordinates = readLineCoordinates(item.geometri);
      const metadata = readRouteMetadata(item.geometri);
      if (!jenisJalur || !coordinates || !item.tegangan || !item.giAsal || !item.giTujuan)
        return [];
      return [
        {
          id: item.id,
          namaAtauIdentitas: item.namaAtauIdentitas,
          kodeAset: item.kodeAset,
          jenisJalur,
          tegangan: item.tegangan.nama,
          panjangJalur: item.panjangJalur === null ? null : Number(item.panjangJalur),
          geometri: { type: 'LineString' as const, coordinates, ...metadata },
          giAsal: item.giAsal,
          giTujuan: item.giTujuan,
        },
      ];
    });
    return apiSuccess({ items: mapped }, 'Jalur transmisi berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/transmisi/map] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Jalur transmisi gagal dimuat untuk peta.',
      status: 500,
    });
  }
}
