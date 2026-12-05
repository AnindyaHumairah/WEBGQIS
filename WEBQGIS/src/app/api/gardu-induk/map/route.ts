import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const items = await prisma.garduInduk.findMany({
      where: { dihapusPada: null },
      orderBy: { nama: 'asc' },
      select: {
        id: true,
        nama: true,
        kodeAset: true,
        latitude: true,
        longitude: true,
        keteranganLokasi: true,
        kabupatenKota: { select: { nama: true } },
        status: { select: { nama: true } },
      },
    });

    return apiSuccess({ items: items.map((item) => ({
      ...item,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
    })) }, 'Marker Gardu Induk berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/gardu-induk/map] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Marker Gardu Induk gagal dimuat.', status: 500 });
  }
}
