import 'dotenv/config';

import { neonConfig } from '@neondatabase/serverless';
import { PrismaNeon } from '@prisma/adapter-neon';
import bcrypt from 'bcryptjs';
import ws from 'ws';

import { PrismaClient, RoleName } from '../src/generated/prisma/client';

if (typeof globalThis.WebSocket === 'undefined') {
  neonConfig.webSocketConstructor = ws;
}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL wajib diisi di .env sebelum menjalankan seed.');
}

const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

const KABUPATEN_KOTA = [
  ...[
    'Kabupaten Aceh Barat', 'Kabupaten Aceh Barat Daya', 'Kabupaten Aceh Besar',
    'Kabupaten Aceh Jaya', 'Kabupaten Aceh Selatan', 'Kabupaten Aceh Singkil',
    'Kabupaten Aceh Tamiang', 'Kabupaten Aceh Tengah', 'Kabupaten Aceh Tenggara',
    'Kabupaten Aceh Timur', 'Kabupaten Aceh Utara', 'Kabupaten Bener Meriah',
    'Kabupaten Bireuen', 'Kabupaten Gayo Lues', 'Kabupaten Nagan Raya',
    'Kabupaten Pidie', 'Kabupaten Pidie Jaya', 'Kabupaten Simeulue',
    'Kota Banda Aceh', 'Kota Langsa', 'Kota Lhokseumawe', 'Kota Sabang',
    'Kota Subulussalam',
  ].map((nama) => ({ nama, provinsi: 'Aceh' })),
  ...[
    'Kabupaten Asahan', 'Kabupaten Batu Bara', 'Kabupaten Dairi', 'Kabupaten Deli Serdang',
    'Kabupaten Humbang Hasundutan', 'Kabupaten Karo', 'Kabupaten Labuhanbatu',
    'Kabupaten Labuhanbatu Selatan', 'Kabupaten Labuhanbatu Utara', 'Kabupaten Langkat',
    'Kabupaten Mandailing Natal', 'Kabupaten Nias', 'Kabupaten Nias Barat',
    'Kabupaten Nias Selatan', 'Kabupaten Nias Utara', 'Kabupaten Padang Lawas',
    'Kabupaten Padang Lawas Utara', 'Kabupaten Pakpak Bharat', 'Kabupaten Samosir',
    'Kabupaten Serdang Bedagai', 'Kabupaten Simalungun', 'Kabupaten Tapanuli Selatan',
    'Kabupaten Tapanuli Tengah', 'Kabupaten Tapanuli Utara', 'Kabupaten Toba',
    'Kota Binjai', 'Kota Gunungsitoli', 'Kota Medan', 'Kota Padangsidimpuan',
    'Kota Pematangsiantar', 'Kota Sibolga', 'Kota Tanjungbalai', 'Kota Tebing Tinggi',
  ].map((nama) => ({ nama, provinsi: 'Sumatera Utara' })),
];

const JENIS_PEMBANGKIT = ['PLTU', 'PLTG', 'PLTGU', 'PLTMG', 'PLTD', 'PLTA', 'PLTM', 'PLTMH', 'PLTS', 'Lainnya'];
const KATEGORI_TEGANGAN = ['275 kV', '150 kV', '70 kV', '20 kV'];
const STATUS_ASET = ['Beroperasi', 'Pemeliharaan', 'Konstruksi', 'Tidak Beroperasi', 'Standby', 'Isolated', 'Rencana'];

async function main() {
  // 1. Seed dua peran resmi (Admin dan Petugas)
  const roles: RoleName[] = [RoleName.ADMIN, RoleName.PETUGAS];
  for (const nama of roles) {
    await prisma.peran.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  // 2. Seed 56 Kabupaten/Kota di Aceh dan Sumatera Utara
  for (const { nama, provinsi } of KABUPATEN_KOTA) {
    await prisma.kabupatenKota.upsert({
      where: { nama },
      update: { provinsi },
      create: { nama, provinsi },
    });
  }

  // 3. Seed Master Kategori
  for (const nama of JENIS_PEMBANGKIT) {
    await prisma.jenisPembangkit.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  for (const nama of KATEGORI_TEGANGAN) {
    await prisma.kategoriTegangan.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  for (const nama of STATUS_ASET) {
    await prisma.statusAset.upsert({
      where: { nama },
      update: {},
      create: { nama },
    });
  }

  // 4. Seed Pengaturan awal aplikasi
  const defaultSettings = [
    { kunci: 'app_nama', nilai: 'ACEH POWER MAP', kelompok: 'identitas' },
    {
      kunci: 'app_deskripsi',
      nilai: 'Sistem Informasi Geografis Infrastruktur Kelistrikan PT PLN (Persero) UID Aceh',
      kelompok: 'identitas',
    },
    { kunci: 'peta_pusat_lat', nilai: '4.695135', kelompok: 'peta' },
    { kunci: 'peta_pusat_lng', nilai: '96.749399', kelompok: 'peta' },
    { kunci: 'peta_zoom_awal', nilai: '8', kelompok: 'peta' },
    { kunci: 'mode_pemeliharaan', nilai: 'false', kelompok: 'pemeliharaan' },
  ];

  for (const setting of defaultSettings) {
    await prisma.pengaturan.upsert({
      where: { kunci: setting.kunci },
      update: {},
      create: setting,
    });
  }

  // 5. Seed akun Admin default (khusus dev/inisialisasi awal)
  const adminRole = await prisma.peran.findUniqueOrThrow({
    where: { nama: RoleName.ADMIN },
  });

  const defaultAdminPassword = await bcrypt.hash('AdminPlnAceh123!', 12);
  await prisma.pengguna.upsert({
    where: { email: 'admin@acehpowermap.id' },
    update: {},
    create: {
      nama: 'Administrator PLN UID Aceh',
      email: 'admin@acehpowermap.id',
      identitasLogin: 'admin',
      sandiHash: defaultAdminPassword,
      peranId: adminRole.id,
      aktif: true,
    },
  });

  console.log('Seed Aceh Power Map selesai.');
}

main()
  .catch((error) => {
    console.error('Gagal menjalankan seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
