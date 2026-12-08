import { PEMBANGKIT_PLANNING_STATUSES, PEMBANGKIT_STATUS_NAMES, PEMBANGKIT_SYMBOL_GROUPS } from '@/configs/pembangkit.config';
import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    const [kabupatenKota, jenis, status, tegangan] = await Promise.all([
      prisma.kabupatenKota.findMany({ orderBy: { nama: 'asc' }, select: { id: true, nama: true } }),
      prisma.jenisPembangkit.findMany({ where: { aktif: true }, orderBy: { nama: 'asc' }, select: { id: true, nama: true } }),
      prisma.statusAset.findMany({
        where: { aktif: true, nama: { in: [...PEMBANGKIT_STATUS_NAMES] } },
        orderBy: { nama: 'asc' },
        select: { id: true, nama: true },
      }),
      prisma.kategoriTegangan.findMany({
        where: { aktif: true, nama: { in: ['150 kV', '275 kV'] } },
        orderBy: { nama: 'asc' },
        select: { id: true, nama: true },
      }),
    ]);

    return apiSuccess({ kabupatenKota, jenis, status, tegangan, kelompokSimbol: PEMBANGKIT_SYMBOL_GROUPS, statusRencana: PEMBANGKIT_PLANNING_STATUSES }, 'Pilihan formulir pembangkit berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pembangkit/options] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Pilihan formulir pembangkit gagal dimuat.', status: 500 });
  }
}
