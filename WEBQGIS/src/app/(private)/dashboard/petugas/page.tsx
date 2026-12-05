import { ArrowRight, CalendarDays, ClipboardCheck, ClipboardList, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { redirect } from 'next/navigation';

import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { ActivityList, AssignmentMap, DataQuality, QuickAction, StatCards } from '@/components/dashboard/DashboardWidgets';
import { getAuthenticatedUser } from '@/lib/auth/rbac';
import { getPetugasDashboardData } from '@/lib/dashboard/dashboard-data';

export default async function PetugasDashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');
  if (user.role !== 'PETUGAS') redirect('/dashboard/admin');

  const data = await getPetugasDashboardData(user.id);
  const currentDate = new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeZone: 'Asia/Jakarta' }).format(new Date());

  return (
    <DashboardShell user={user} role="PETUGAS">
      <div className="min-w-0 space-y-5 sm:space-y-6">
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-secondary via-card to-success/20 px-5 py-6 ring-1 ring-border sm:px-7 sm:py-7">
          <div className="absolute -right-10 -top-16 size-64 rounded-full bg-card/50 blur-3xl" />
          <div className="relative flex min-w-0 flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="min-w-0"><span className="text-info-foreground inline-flex items-center gap-1.5 rounded-full bg-info px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]"><ClipboardCheck className="size-3.5" />Area kerja petugas</span><h1 className="text-foreground mt-3 break-words text-3xl font-black tracking-tight sm:text-4xl">Dashboard Petugas <Sparkles className="text-accent-foreground inline size-6" /></h1><p className="text-muted-foreground mt-2 text-sm leading-relaxed">Halo, <strong className="text-foreground">{user.nama}</strong>. Perbarui dan verifikasi data sesuai penugasan Anda.</p></div>
            <div className="text-muted-foreground inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2.5 text-xs font-semibold shadow-sm"><CalendarDays className="text-info-foreground size-4" />{currentDate}</div>
          </div>
        </section>

        <StatCards stats={data.stats} />

        <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <AssignmentMap assignmentCount={data.assignmentCount} />
          <section className="rounded-[24px] border border-border bg-card p-5 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
            <div className="flex items-center justify-between"><div><h2 className="text-foreground text-base font-bold">Daftar Pekerjaan</h2><p className="text-muted-foreground mt-1 text-xs">Prioritas pemeriksaan data Anda</p></div><ClipboardList className="text-primary size-5" /></div>
            <div className="mt-4 space-y-3">
              {data.incomplete.map((item, index) => <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/40 p-3.5"><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${index === 0 ? 'bg-primary/10 text-primary' : index === 1 ? 'bg-warning text-warning-foreground' : 'bg-info text-info-foreground'}`}><ClipboardCheck className="size-5" /></span><span className="min-w-0 flex-1"><span className="text-foreground block text-sm font-bold">{index === 0 ? 'Lengkapi' : index === 1 ? 'Perbarui' : 'Periksa'} {item.label}</span><span className="text-muted-foreground mt-0.5 block text-[11px]">{item.count ? `${item.count} data perlu ditinjau` : 'Tidak ada data yang tertunda'}</span></span><span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${item.count ? 'bg-warning text-warning-foreground' : 'bg-success text-success-foreground'}`}>{item.count ? 'Perlu ditinjau' : 'Selesai'}</span></div>)}
            </div>
            <a href="#aktivitas" className="mt-4 flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-xs font-bold text-secondary-foreground hover:bg-secondary/80">Lihat aktivitas saya <ArrowRight className="size-4" /></a>
          </section>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <ActivityList activities={data.activities} title="Aktivitas Saya" />
          <section className="rounded-[24px] border border-border bg-gradient-to-br from-card via-card to-info/20 p-5 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
            <div className="mb-4"><h2 className="text-foreground text-base font-bold">Akses Cepat</h2><p className="text-muted-foreground mt-1 text-xs">Lanjutkan pekerjaan infrastruktur</p></div>
            <div className="space-y-3">
              <QuickAction label="Gardu Induk" description={`${data.stats[0]?.value ?? 0} aset dalam kelolaan Anda`} href="/dashboard/gardu-induk" />
              <QuickAction label="Pembangkit" description={`${data.stats[1]?.value ?? 0} aset dalam kelolaan Anda`} href="/dashboard/pembangkit" tone="amber" />
              <QuickAction label="Jaringan Transmisi" description={`${data.stats[2]?.value ?? 0} jalur dalam kelolaan Anda`} href="/dashboard/jaringan-transmisi" tone="teal" />
            </div>
            <Link href="/dashboard/peta-webgis" className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-bold text-primary-foreground shadow-md hover:bg-primary/90">Buka Peta WebGIS <ArrowRight className="size-4" /></Link>
          </section>
        </div>
      </div>
    </DashboardShell>
  );
}
