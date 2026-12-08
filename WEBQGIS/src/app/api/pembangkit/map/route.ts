import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const items = await prisma.pembangkit.findMany({
      where: { dihapusPada: null },
      orderBy: { nama: 'asc' },
      select: {
        id: true,
        nama: true,
        kodeAset: true,
        jenis: { select: { id: true, nama: true } },
        latitude: true,
        longitude: true,
        operator: true,
        kelompokSimbol: true,
        kapasitasTerpasang: true,
        kabupatenKota: { select: { nama: true } },
        status: { select: { id: true, nama: true } },
      },
    });

    return apiSuccess({ items: items.map((item) => ({
      ...item,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
      kapasitasTerpasang: item.kapasitasTerpasang === null ? null : Number(item.kapasitasTerpasang),
    })) }, 'Marker pembangkit berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pembangkit/map] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Marker pembangkit gagal dimuat.', status: 500 });
  }
}
