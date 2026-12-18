import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const [kabupatenKota, status, tegangan] = await Promise.all([
      prisma.kabupatenKota.findMany({
        orderBy: [{ provinsi: 'asc' }, { nama: 'asc' }],
        select: { id: true, nama: true, provinsi: true },
      }),
      prisma.statusAset.findMany({
        where: { aktif: true, nama: { in: ['Beroperasi', 'Pemeliharaan', 'Konstruksi', 'Tidak Beroperasi'] } },
        orderBy: { nama: 'asc' },
        select: { id: true, nama: true },
      }),
      prisma.kategoriTegangan.findMany({ where: { aktif: true }, orderBy: { nama: 'asc' }, select: { id: true, nama: true } }),
    ]);

    return apiSuccess({ kabupatenKota, status, tegangan }, 'Pilihan formulir Gardu Induk berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/gardu-induk/options] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pilihan formulir gagal dimuat.', status: 500 });
  }
}
