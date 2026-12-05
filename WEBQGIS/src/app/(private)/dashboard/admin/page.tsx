import { ArrowRight, CalendarDays, ShieldCheck, Sparkles } from 'lucide-react';
import { redirect } from 'next/navigation';

import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { ActivityList, DataQuality, DistrictChart, GenerationMix, QuickAction, StatCards } from '@/components/dashboard/DashboardWidgets';
import { getAuthenticatedUser } from '@/lib/auth/rbac';
import { getAdminDashboardData } from '@/lib/dashboard/dashboard-data';

export default async function AdminDashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');
  if (user.role !== 'ADMIN') redirect('/dashboard/petugas');

  const data = await getAdminDashboardData();
  const currentDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'Asia/Jakarta' }).format(new Date());

  return (
    <DashboardShell user={user} role="ADMIN">
      <div className="min-w-0 space-y-5 sm:space-y-6">
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-secondary via-card to-info/20 px-5 py-6 ring-1 ring-border sm:px-7 sm:py-7">
          <div className="absolute -right-10 -top-16 size-64 rounded-full bg-card/45 blur-3xl" />
          <div className="relative flex min-w-0 flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0"><span className="text-primary inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"><ShieldCheck className="size-3.5" />Panel administrator</span><h1 className="text-foreground mt-3 break-words text-3xl font-black tracking-tight sm:text-4xl">Dashboard Admin <Sparkles className="text-accent-foreground inline size-6" /></h1><p className="text-muted-foreground mt-2 text-sm leading-relaxed">Selamat datang, <strong className="text-foreground">{user.nama}</strong>. Kelola dan pantau infrastruktur kelistrikan Aceh.</p></div>
            <div className="text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2.5 text-xs font-semibold shadow-sm"><CalendarDays className="text-primary size-4" />{currentDate}</div>
          </div>
        </section>

        <StatCards stats={data.stats} />

        <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <DistrictChart districts={data.districts} />
          <GenerationMix kinds={data.kinds} />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <ActivityList activities={data.activities} />
          <DataQuality items={data.incomplete} />
        </div>

        <section id="konfigurasi" className="rounded-[24px] border border-border bg-gradient-to-r from-secondary via-card to-info/20 p-5 shadow-sm ring-1 ring-border sm:p-6">
          <div className="mb-4 flex items-center justify-between"><div><h2 className="text-foreground text-base font-bold">Akses Cepat</h2><p className="text-muted-foreground mt-1 text-xs">Jelajahi modul pengelolaan utama</p></div><ArrowRight className="text-primary size-5" /></div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <QuickAction label="Peta WebGIS" description="Lihat aset pada peta interaktif" href="/dashboard/peta-webgis" tone="teal" />
            <QuickAction label="Kelola Pengguna" description={`${data.stats[3]?.value ?? 0} akun aktif`} href="/dashboard/pengguna" />
            <QuickAction label="Audit Aktivitas" description="Tinjau perubahan sistem" href="/dashboard/audit-log" tone="amber" />
            <QuickAction label="Kualitas Data" description="Lengkapi atribut infrastruktur" href="/dashboard/gardu-induk" tone="teal" />
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}
