import { Building2, Factory, Map, ShieldCheck, TowerControl, UserRound, Users } from 'lucide-react';

export const dashboardSections = [
  {
    slug: 'peta-webgis',
    label: 'Peta WebGIS',
    description: 'Jelajahi aset dan jaringan kelistrikan pada peta Aceh.',
    icon: Map,
    roles: ['ADMIN', 'PETUGAS'],
  },
  {
    slug: 'gardu-induk',
    label: 'Gardu Induk',
    description: 'Tinjau dan kelola informasi gardu induk.',
    icon: Building2,
    roles: ['ADMIN', 'PETUGAS'],
  },
  {
    slug: 'pembangkit',
    label: 'Pembangkit',
    description: 'Tinjau dan kelola informasi unit pembangkit.',
    icon: Factory,
    roles: ['ADMIN', 'PETUGAS'],
  },
  {
    slug: 'jaringan-transmisi',
    label: 'Jaringan Transmisi',
    description: 'Tinjau jalur, geometri, dan atribut jaringan transmisi.',
    icon: TowerControl,
    roles: ['ADMIN', 'PETUGAS'],
  },
  {
    slug: 'pengguna',
    label: 'Pengguna',
    description: 'Daftar akun petugas beserta status dan aktivitasnya.',
    icon: Users,
    roles: ['ADMIN'],
  },
  {
    slug: 'audit-log',
    label: 'Audit Log',
    description: 'Tinjau rekam perubahan dan aktivitas pengguna.',
    icon: ShieldCheck,
    roles: ['ADMIN'],
  },
  {
    slug: 'profil',
    label: 'Profil Saya',
    description: 'Lihat informasi akun dan status keamanan Anda.',
    icon: UserRound,
    roles: ['ADMIN', 'PETUGAS'],
  },
] as const;

export type DashboardSectionDefinition = (typeof dashboardSections)[number];
export type DashboardSectionSlug = DashboardSectionDefinition['slug'];
export type DashboardRole = 'ADMIN' | 'PETUGAS';

export function getDashboardSectionsForRole(role: DashboardRole) {
  return dashboardSections.filter((section) =>
    section.roles.some((allowedRole) => allowedRole === role)
  );
}

export function getDashboardSection(slug: string) {
  return dashboardSections.find((section) => section.slug === slug);
}
