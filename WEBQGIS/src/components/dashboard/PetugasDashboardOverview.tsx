'use client';

import {
  ArrowRight,
  Building2,
  Factory,
  Map as MapIcon,
  RadioTower,
  UserRound,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/atoms';
import { DashboardSurface } from '@/components/dashboard/DashboardUi';
import { InfrastructureMapPreview } from '@/components/dashboard/InfrastructureMapPreview';

const shortcuts = [
  {
    href: '/dashboard/peta-webgis',
    title: 'Peta WebGIS',
    description: 'Lihat persebaran infrastruktur',
    icon: MapIcon,
    tone: 'bg-primary/10 text-primary',
  },
  {
    href: '/dashboard/gardu-induk',
    title: 'Data Gardu Induk',
    description: 'Tinjau data gardu induk',
    icon: Building2,
    tone: 'bg-info text-info-foreground',
  },
  {
    href: '/dashboard/pembangkit',
    title: 'Data Pembangkit',
    description: 'Tinjau data pembangkit',
    icon: Factory,
    tone: 'bg-accent text-accent-foreground',
  },
  {
    href: '/dashboard/jaringan-transmisi',
    title: 'Jaringan Transmisi',
    description: 'Tinjau jalur antargardu',
    icon: RadioTower,
    tone: 'bg-secondary text-secondary-foreground',
  },
];

export function PetugasDashboardOverview({
  profile,
}: {
  profile: { name: string; email: string; username: string; active: boolean };
}) {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.85fr)]">
      <InfrastructureMapPreview />

      <aside className="min-w-0 space-y-4">
        <DashboardSurface className="p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <UserRound className="size-5" />
            </span>
            <div>
              <h2 className="text-base font-bold text-card-foreground">Profil Petugas</h2>
              <p className="text-xs text-muted-foreground">Informasi akun yang sedang digunakan</p>
            </div>
          </div>
          <dl className="mt-4 divide-y divide-border/70 text-sm">
            <div className="flex items-start justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Nama</dt>
              <dd className="text-right font-semibold text-card-foreground">{profile.name}</dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Username</dt>
              <dd className="max-w-[65%] break-all text-right font-medium text-card-foreground">
                {profile.username || 'Belum ditetapkan'}
              </dd>
            </div>
            <div className="flex items-start justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Email</dt>
              <dd className="max-w-[65%] break-all text-right font-medium text-card-foreground">
                {profile.email || 'Belum tersedia'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Role</dt>
              <dd>
                <Badge variant="secondary">Petugas</Badge>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-muted-foreground">Status akun</dt>
              <dd>
                <Badge variant={profile.active ? 'default' : 'outline'}>
                  {profile.active ? 'Aktif' : 'Nonaktif'}
                </Badge>
              </dd>
            </div>
          </dl>
          <Link
            href="/dashboard/profil"
            className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-card-foreground transition hover:bg-secondary"
          >
            Buka profil <ArrowRight className="size-4" />
          </Link>
        </DashboardSurface>

        <DashboardSurface className="p-4 sm:p-5">
          <div>
            <h2 className="text-base font-bold text-card-foreground">Akses Cepat</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Buka data yang tersedia untuk petugas
            </p>
          </div>
          <div className="mt-4 space-y-2">
            {shortcuts.map(({ href, title, description, icon: Icon, tone }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 transition hover:border-primary/30 hover:bg-secondary/50"
              >
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${tone}`}>
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-card-foreground">
                    {title}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
                <ArrowRight className="size-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </DashboardSurface>
      </aside>
    </div>
  );
}
