import { PEMBANGKIT_SYMBOL_GROUPS } from '@/configs/pembangkit.config';
import { prisma } from '@/lib/prisma';

const activeAsset = { dihapusPada: null };

export async function getAdminDashboardData() {
  const [garduInduk, pembangkit, transmisi, pengguna, symbolGroups] = await Promise.all([
    prisma.garduInduk.count({ where: activeAsset }),
    prisma.pembangkit.count({ where: activeAsset }),
    prisma.transmisi.count({ where: activeAsset }),
    prisma.pengguna.count({ where: { aktif: true, statusAkun: 'AKTIF', dihapusPada: null } }),
    prisma.pembangkit.groupBy({
      by: ['kelompokSimbol'],
      where: activeAsset,
      _count: { _all: true },
    }),
  ]);

  return {
    stats: [
      {
        label: 'Gardu Induk',
        value: garduInduk,
        tone: 'blue' as const,
        detail: 'Total aset aktif',
      },
      {
        label: 'Pembangkit',
        value: pembangkit,
        tone: 'yellow' as const,
        detail: 'Total unit tercatat',
      },
      {
        label: 'Jaringan Transmisi',
        value: transmisi,
        tone: 'teal' as const,
        detail: 'Jalur aktif',
      },
      { label: 'Pengguna', value: pengguna, tone: 'violet' as const, detail: 'Akun aktif sistem' },
    ],
    kinds: [
      ...PEMBANGKIT_SYMBOL_GROUPS.map((group) => ({
        name: group.label,
        count: symbolGroups.find((item) => item.kelompokSimbol === group.value)?._count._all ?? 0,
      })),
      ...(symbolGroups.some((item) => item.kelompokSimbol === null)
        ? [
            {
              name: 'Kelompok belum tersedia',
              count: symbolGroups.find((item) => item.kelompokSimbol === null)?._count._all ?? 0,
            },
          ]
        : []),
    ],
  };
}

export async function getPetugasDashboardData(userId: number) {
  // Petugas APIs currently grant access to all active infrastructure records;
  // counts therefore reflect the same data the role can actually view.
  const activeAsset = { dihapusPada: null };
  const [garduInduk, pembangkit, transmisi, profile] = await Promise.all([
    prisma.garduInduk.count({ where: activeAsset }),
    prisma.pembangkit.count({ where: activeAsset }),
    prisma.transmisi.count({
      where: {
        ...activeAsset,
        giAsalId: { not: null },
        giTujuanId: { not: null },
        giAsal: { dihapusPada: null, status: { nama: 'Beroperasi' } },
        giTujuan: { dihapusPada: null, status: { nama: 'Beroperasi' } },
      },
    }),
    prisma.pengguna.findUnique({
      where: { id: userId },
      select: { nama: true, email: true, identitasLogin: true, aktif: true },
    }),
  ]);

  return {
    stats: [
      {
        label: 'Gardu Induk',
        value: garduInduk,
        tone: 'blue' as const,
        detail: 'Data tersedia',
      },
      {
        label: 'Pembangkit',
        value: pembangkit,
        tone: 'yellow' as const,
        detail: 'Data tersedia',
      },
      {
        label: 'Jaringan Transmisi',
        value: transmisi,
        tone: 'teal' as const,
        detail: 'Data tersedia',
      },
    ],
    profile: {
      name: profile?.nama ?? '',
      email: profile?.email ?? '',
      username: profile?.identitasLogin ?? '',
      active: profile?.aktif ?? false,
    },
  };
}
