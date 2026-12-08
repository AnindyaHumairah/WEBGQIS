import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { AuditLogWorkspace } from '@/components/dashboard/AuditLogWorkspace';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { GarduIndukWorkspace } from '@/components/dashboard/GarduIndukWorkspace';
import { PembangkitWorkspace } from '@/components/dashboard/PembangkitWorkspace';
import { PenggunaWorkspace } from '@/components/dashboard/PenggunaWorkspace';
import { TransmisiWorkspace } from '@/components/dashboard/TransmisiWorkspace';
import { WebGISMapWorkspace } from '@/components/dashboard/WebGISMapWorkspace';
import type { DashboardRole, DashboardSectionDefinition } from '@/configs/dashboard-sections';
import type { AuthUser } from '@/types/api';

export function DashboardSectionView({
  user,
  role,
  section,
}: {
  user: AuthUser;
  role: DashboardRole;
  section: DashboardSectionDefinition;
}) {
  const Icon = section.icon;
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';

  return (
    <DashboardShell user={user} role={role}>
      <div className="mx-auto w-full min-w-0 space-y-4 sm:space-y-5">
        <header className="rounded-2xl border border-border bg-gradient-to-r from-secondary via-card to-info/20 p-4 shadow-sm sm:p-6">
          <Link href={dashboardHref} className="text-primary hover:text-primary/80 mb-5 inline-flex items-center gap-1.5 text-xs font-semibold"><ArrowLeft className="size-3.5" />Kembali ke dashboard</Link>
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-card text-primary shadow-sm sm:size-12"><Icon className="size-5 sm:size-6" /></span>
            <div className="min-w-0"><p className="text-primary text-[10px] font-bold uppercase tracking-[0.16em]">{role === 'ADMIN' ? 'Administrasi' : 'Area Petugas'}</p><h1 className="text-foreground mt-1 break-words text-2xl font-black tracking-tight sm:text-3xl">{section.label}</h1><p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">{section.description}</p></div>
          </div>
        </header>

        {section.slug === 'peta-webgis' ? (
          <WebGISMapWorkspace userId={user.id} />
        ) : section.slug === 'gardu-induk' ? (
          <GarduIndukWorkspace role={role} />
        ) : section.slug === 'pembangkit' ? (
          <PembangkitWorkspace role={role} />
        ) : section.slug === 'jaringan-transmisi' ? (
          <TransmisiWorkspace role={role} />
        ) : section.slug === 'pengguna' ? (
          <PenggunaWorkspace />
        ) : section.slug === 'audit-log' ? (
          <AuditLogWorkspace />
        ) : null}
      </div>
    </DashboardShell>
  );
}
