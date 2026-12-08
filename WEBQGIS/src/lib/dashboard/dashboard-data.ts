import { prisma } from '@/lib/prisma';

const activeAsset = { dihapusPada: null };

export async function getAdminDashboardData() {
  const [garduInduk, pembangkit, transmisi, pengguna, incompleteGardu, incompletePembangkit, incompleteTransmisi, districts, kinds, activities] = await Promise.all([
    prisma.garduInduk.count({ where: activeAsset }),
    prisma.pembangkit.count({ where: activeAsset }),
    prisma.transmisi.count({ where: activeAsset }),
    prisma.pengguna.count({ where: { aktif: true } }),
    prisma.garduInduk.count({ where: { ...activeAsset, OR: [{ teganganId: null }, { kapasitas: null }, { jumlahTransformator: null }] } }),
    prisma.pembangkit.count({ where: { ...activeAsset, OR: [
      { kapasitasTerpasang: null },
      { operator: null },
      { kelompokSimbol: null },
      { AND: [{ status: { nama: 'Rencana' } }, { OR: [{ kapasitasRencana: null }, { targetCod: null }, { progressPembangunan: null }, { statusRencana: null }] }] },
    ] } }),
    prisma.transmisi.count({ where: { ...activeAsset, OR: [{ giAsalId: null }, { giTujuanId: null }, { teganganId: null }, { panjangJalur: null }] } }),
    prisma.kabupatenKota.findMany({
      select: { id: true, nama: true, _count: { select: { garduInduk: true, pembangkit: true } } },
      orderBy: { nama: 'asc' },
      take: 6,
    }),
    prisma.jenisPembangkit.findMany({
      select: { id: true, nama: true, _count: { select: { pembangkit: true } } },
      where: { aktif: true },
      orderBy: { nama: 'asc' },
      take: 5,
    }),
    prisma.auditLog.findMany({
      select: { id: true, aksi: true, entitas: true, waktu: true, pengguna: { select: { nama: true } } },
      orderBy: { waktu: 'desc' },
      take: 4,
    }),
  ]);

  return {
    stats: [
      { label: 'Gardu Induk', value: garduInduk, tone: 'blue' as const, detail: 'Total aset aktif' },
      { label: 'Pembangkit', value: pembangkit, tone: 'yellow' as const, detail: 'Total unit tercatat' },
      { label: 'Jaringan Transmisi', value: transmisi, tone: 'teal' as const, detail: 'Jalur aktif' },
      { label: 'Pengguna', value: pengguna, tone: 'violet' as const, detail: 'Akun aktif sistem' },
    ],
    districts: districts.map((item) => ({
      name: item.nama,
      gardu: item._count.garduInduk,
      pembangkit: item._count.pembangkit,
    })),
    kinds: kinds.map((item) => ({ name: item.nama, count: item._count.pembangkit })),
    incomplete: [
      { label: 'Gardu Induk', count: incompleteGardu, description: 'Atribut tegangan, kapasitas, atau transformator belum lengkap' },
      { label: 'Pembangkit', count: incompletePembangkit, description: 'Kapasitas, operator, simbol, atau detail rencana belum lengkap' },
      { label: 'Jaringan Transmisi', count: incompleteTransmisi, description: 'Asal, tujuan, tegangan, atau panjang jalur belum lengkap' },
    ],
    activities: activities.map((item) => ({
      id: item.id,
      action: item.aksi,
      entity: item.entitas,
      actor: item.pengguna?.nama ?? 'Sistem',
      date: item.waktu,
    })),
  };
}

export async function getPetugasDashboardData(userId: number) {
  const assigned = { diperbaruiOlehId: userId, dihapusPada: null };
  const [garduInduk, pembangkit, transmisi, incompleteGardu, incompletePembangkit, incompleteTransmisi, activities, assignments] = await Promise.all([
    prisma.garduInduk.count({ where: assigned }),
    prisma.pembangkit.count({ where: assigned }),
    prisma.transmisi.count({ where: assigned }),
    prisma.garduInduk.count({ where: { ...assigned, OR: [{ teganganId: null }, { kapasitas: null }, { jumlahTransformator: null }] } }),
    prisma.pembangkit.count({ where: { ...assigned, OR: [
      { kapasitasTerpasang: null },
      { operator: null },
      { kelompokSimbol: null },
      { AND: [{ status: { nama: 'Rencana' } }, { OR: [{ kapasitasRencana: null }, { targetCod: null }, { progressPembangunan: null }, { statusRencana: null }] }] },
    ] } }),
    prisma.transmisi.count({ where: { ...assigned, OR: [{ giAsalId: null }, { giTujuanId: null }, { teganganId: null }, { panjangJalur: null }] } }),
    prisma.auditLog.findMany({
      where: { penggunaId: userId },
      select: { id: true, aksi: true, entitas: true, waktu: true },
      orderBy: { waktu: 'desc' },
      take: 5,
    }),
    prisma.penugasanPetugas.findMany({ where: { penggunaId: userId }, select: { cakupan: true } }),
  ]);

  return {
    stats: [
      { label: 'Gardu Induk', value: garduInduk, tone: 'blue' as const, detail: 'Data yang Anda kelola' },
      { label: 'Pembangkit', value: pembangkit, tone: 'yellow' as const, detail: 'Data yang Anda kelola' },
      { label: 'Jaringan Transmisi', value: transmisi, tone: 'teal' as const, detail: 'Data yang Anda kelola' },
    ],
    incomplete: [
      { label: 'Gardu Induk', count: incompleteGardu, description: 'Data aset perlu dilengkapi' },
      { label: 'Pembangkit', count: incompletePembangkit, description: 'Informasi pembangkit perlu diperbarui' },
      { label: 'Jaringan Transmisi', count: incompleteTransmisi, description: 'Geometri atau atribut perlu diperiksa' },
    ],
    activities: activities.map((item) => ({ id: item.id, action: item.aksi, entity: item.entitas, actor: 'Anda', date: item.waktu })),
    assignmentCount: assignments.length,
  };
}

export function formatDashboardAction(action: string) {
  const labels: Record<string, string> = {
    REGISTER: 'Mendaftarkan pengguna',
    LOGIN: 'Masuk ke sistem',
    LOGOUT: 'Keluar dari sistem',
    CREATE: 'Menambahkan data',
    UPDATE: 'Memperbarui data',
    DELETE: 'Menghapus data',
    RESET_PASSWORD: 'Mengatur ulang kata sandi',
    FORGOT_PASSWORD: 'Meminta reset kata sandi',
    EMAIL_VERIFIED: 'Memverifikasi email',
    CONFIG_UPDATE: 'Memperbarui konfigurasi sistem',
  };
  return labels[action] ?? action.toLowerCase().replaceAll('_', ' ');
}
