import { TRANSMISSION_TYPES } from '@/configs/transmisi.config';
import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const [garduInduk, tegangan] = await Promise.all([
      prisma.garduInduk.findMany({
        where: { dihapusPada: null, status: { nama: 'Beroperasi' } },
        orderBy: { nama: 'asc' },
        select: {
          id: true,
          nama: true,
          latitude: true,
          longitude: true,
          kabupatenKota: { select: { nama: true } },
        },
      }),
      prisma.kategoriTegangan.findMany({
        where: { aktif: true, nama: { in: TRANSMISSION_TYPES.map((item) => item.voltage) } },
        orderBy: { nama: 'desc' },
        select: { nama: true },
      }),
    ]);
    const availableVoltages = new Set(tegangan.map((item) => item.nama));
    const jenisJalur = TRANSMISSION_TYPES.filter((item) => availableVoltages.has(item.voltage)).map(
      (item) => ({
        value: item.value,
        label: item.label,
        voltage: item.voltage,
      })
    );
    const items = garduInduk.map((item) => ({
      ...item,
      latitude: Number(item.latitude),
      longitude: Number(item.longitude),
    }));
    return apiSuccess({ garduInduk: items, jenisJalur }, 'Pilihan rute transmisi berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/transmisi/options] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Pilihan rute transmisi gagal dimuat.',
      status: 500,
    });
  }
}
