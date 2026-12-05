import { ArrowLeft, CircleDashed, Construction } from 'lucide-react';
import Link from 'next/link';

import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { GarduIndukWorkspace } from '@/components/dashboard/GarduIndukWorkspace';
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
      <div className={`mx-auto w-full min-w-0 space-y-5 sm:space-y-6 ${section.slug === 'peta-webgis' ? 'max-w-[1600px]' : 'max-w-5xl'}`}>
        <header className="rounded-[26px] border border-border bg-gradient-to-r from-secondary via-card to-info/20 p-5 shadow-sm ring-1 ring-border sm:p-7">
          <Link href={dashboardHref} className="text-primary hover:text-primary/80 mb-5 inline-flex items-center gap-1.5 text-xs font-semibold"><ArrowLeft className="size-3.5" />Kembali ke dashboard</Link>
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm ring-1 ring-border sm:size-14"><Icon className="size-6 sm:size-7" /></span>
            <div className="min-w-0"><p className="text-primary text-[10px] font-bold uppercase tracking-[0.16em]">{role === 'ADMIN' ? 'Administrasi' : 'Area Petugas'}</p><h1 className="text-foreground mt-1 break-words text-2xl font-black tracking-tight sm:text-3xl">{section.label}</h1><p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">{section.description}</p></div>
          </div>
        </header>

        {section.slug === 'peta-webgis' ? (
          <WebGISMapWorkspace userId={user.id} />
        ) : section.slug === 'gardu-induk' ? (
          <GarduIndukWorkspace role={role} />
        ) : (
          <section className="rounded-[24px] border border-border bg-card p-5 text-card-foreground shadow-sm ring-1 ring-border sm:p-7">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground"><Construction className="size-5" /></span><div className="min-w-0"><h2 className="text-foreground text-base font-bold">Ruang kerja {section.label}</h2><p className="text-muted-foreground mt-1 text-xs leading-relaxed">Kerangka section ini siap digunakan untuk konten modul {section.label.toLowerCase()}.</p></div></div>
            <span className="text-info-foreground inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-info px-3 py-1.5 text-[10px] font-bold"><CircleDashed className="size-3.5" />Inisialisasi section</span>
          </div>
          <div className="mt-6 grid min-h-48 place-items-center rounded-2xl border border-dashed border-border bg-secondary/40 p-5 text-center sm:min-h-64">
            <div className="max-w-md"><span className="mx-auto grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-sm ring-1 ring-border"><Icon className="size-5" /></span><h3 className="text-foreground mt-4 text-sm font-bold">Section {section.label} telah disiapkan</h3><p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">Konten, filter, formulir, atau tabel untuk modul ini dapat ditambahkan di area yang sama tanpa mengubah kerangka halaman dan navigasi.</p></div>
          </div>
          </section>
        )}
      </div>
    </DashboardShell>
  );
}
