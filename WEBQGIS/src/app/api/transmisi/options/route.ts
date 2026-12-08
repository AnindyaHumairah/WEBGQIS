import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;
    const [pembangkit, tegangan] = await Promise.all([
      prisma.pembangkit.findMany({ where: { dihapusPada: null }, orderBy: { nama: 'asc' }, select: { id: true, nama: true, latitude: true, longitude: true, kelompokSimbol: true, kabupatenKota: { select: { nama: true } } } }),
      prisma.kategoriTegangan.findMany({ where: { aktif: true, nama: { in: ['150 kV', '275 kV'] } }, orderBy: { nama: 'desc' }, select: { id: true, nama: true } }),
    ]);
    return apiSuccess({ pembangkit: pembangkit.map((item) => ({ ...item, latitude: Number(item.latitude), longitude: Number(item.longitude) })), tegangan }, 'Pilihan rute transmisi berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/transmisi/options] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pilihan rute transmisi gagal dimuat.', status: 500 });
  }
}
