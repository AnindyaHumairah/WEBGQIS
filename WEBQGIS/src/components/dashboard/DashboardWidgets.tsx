import {
  Activity as ActivityIcon, ArrowDownRight, ArrowRight, ArrowUpRight, Building2, CheckCircle2, CircleAlert,
  Clock3, Factory, MapPin, Plus, RadioTower, Zap,
} from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { formatDashboardAction } from '@/lib/dashboard/dashboard-data';

type Tone = 'blue' | 'yellow' | 'teal' | 'violet';
const toneClasses: Record<Tone, string> = {
  blue: 'bg-primary/10 text-primary ring-primary/20',
  yellow: 'bg-accent text-accent-foreground ring-accent',
  teal: 'bg-info text-info-foreground ring-info',
  violet: 'bg-secondary text-secondary-foreground ring-secondary',
};

function getStatIcon(label: string) {
  if (label === 'Gardu Induk') return Building2;
  if (label === 'Pembangkit') return Factory;
  if (label === 'Jaringan Transmisi') return RadioTower;
  return Zap;
}

export function StatCards({ stats }: { stats: { label: string; value: number; tone: Tone; detail: string }[] }) {
  return (
    <div className={`grid min-w-0 grid-cols-1 gap-4 ${stats.length === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-4'}`}>
      {stats.map((stat) => {
        const Icon = getStatIcon(stat.label);
        return (
          <article id={stat.label.toLowerCase().replaceAll(' ', '-')} key={stat.label} className="group rounded-[22px] border border-border bg-card p-5 text-card-foreground shadow-sm ring-1 ring-border transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-muted-foreground text-sm font-semibold">{stat.label}</p><p className="text-foreground mt-2 text-3xl font-black tracking-tight">{stat.value.toLocaleString('id-ID')}</p><p className="text-muted-foreground mt-1 text-xs">{stat.detail}</p></div>
              <div className={`grid size-12 place-items-center rounded-2xl ring-1 ${toneClasses[stat.tone]}`}><Icon className="size-6" /></div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function DistrictChart({ districts }: { districts: { name: string; gardu: number; pembangkit: number }[] }) {
  const maximum = Math.max(1, ...districts.flatMap((item) => [item.gardu, item.pembangkit]));
  return (
    <section className="min-w-0 rounded-[24px] border border-border bg-card p-4 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
      <div className="flex items-start justify-between gap-3"><div><h2 className="text-foreground text-base font-bold">Sebaran Infrastruktur</h2><p className="text-muted-foreground mt-1 text-xs">Gardu induk dan pembangkit per kabupaten/kota</p></div><span className="grid size-10 place-items-center rounded-xl bg-info text-info-foreground"><MapPin className="size-5" /></span></div>
      <div className="text-muted-foreground mt-5 flex gap-4 text-[11px] font-semibold"><span className="flex items-center gap-1.5"><i className="bg-primary size-2.5 rounded-sm" />Gardu Induk</span><span className="flex items-center gap-1.5"><i className="bg-warning size-2.5 rounded-sm" />Pembangkit</span></div>
      <div className="mt-4 overflow-x-auto pb-2">
      <div className="grid h-48 min-w-[560px] grid-cols-6 gap-2 border-b border-l border-border px-2 pb-0 pt-3 sm:gap-4 sm:px-4">
        {districts.map((district) => (
          <div key={district.name} className="flex min-w-0 flex-col justify-end">
            <div className="flex h-full items-end justify-center gap-1">
              <div title={`${district.gardu} gardu induk`} className="w-[min(28px,42%)] rounded-t-md bg-gradient-to-t from-primary to-info" style={{ height: `${Math.max(4, district.gardu / maximum * 100)}%` }} />
              <div title={`${district.pembangkit} pembangkit`} className="w-[min(28px,42%)] rounded-t-md bg-gradient-to-t from-warning to-accent" style={{ height: `${Math.max(4, district.pembangkit / maximum * 100)}%` }} />
            </div>
            <span className="text-muted-foreground mt-2 h-7 truncate text-center text-[9px] font-semibold sm:text-[10px]">{district.name}</span>
          </div>
        ))}
        {districts.length === 0 && <div className="text-muted-foreground col-span-6 grid place-items-center text-sm">Belum ada data wilayah.</div>}
      </div>
      </div>
    </section>
  );
}

export function GenerationMix({ kinds }: { kinds: { name: string; count: number }[] }) {
  const total = kinds.reduce((sum, kind) => sum + kind.count, 0);
  const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)'];
  let accumulated = 0;
  const segments = kinds.map((kind, index) => {
    const start = total ? accumulated / total * 100 : 0;
    accumulated += kind.count;
    const end = total ? accumulated / total * 100 : 0;
    return `${colors[index % colors.length]} ${start}% ${end}%`;
  });
  const style = { background: total ? `conic-gradient(${segments.join(',')})` : 'var(--muted)' } as CSSProperties;
  return (
    <section className="min-w-0 rounded-[24px] border border-border bg-card p-4 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
      <div className="flex items-center justify-between"><div><h2 className="text-foreground text-base font-bold">Jenis Pembangkit</h2><p className="text-muted-foreground mt-1 text-xs">Komposisi berdasarkan tipe</p></div><span className="grid size-10 place-items-center rounded-xl bg-accent text-accent-foreground"><Zap className="size-5 fill-current" /></span></div>
      <div className="mt-5 flex min-w-0 flex-wrap items-center justify-center gap-4 sm:flex-nowrap sm:justify-start sm:gap-5">
        <div className="relative grid size-24 shrink-0 place-items-center rounded-full sm:size-32" style={style}><div className="bg-card text-card-foreground relative grid size-[64px] place-items-center rounded-full text-center shadow-inner sm:size-[76px]"><div><p className="text-foreground text-xl font-black">{total.toLocaleString('id-ID')}</p><p className="text-muted-foreground text-[9px] font-semibold uppercase tracking-wide">unit</p></div></div></div>
        <div className="min-w-0 flex-1 space-y-2">
          {kinds.slice(0, 4).map((kind, index) => <div key={kind.name} className="flex items-center justify-between gap-2 text-xs"><span className="text-muted-foreground flex min-w-0 items-center gap-2"><i className="size-2.5 shrink-0 rounded-sm" style={{ backgroundColor: colors[index % colors.length] }} /><span className="truncate">{kind.name}</span></span><span className="text-foreground font-bold">{total ? Math.round(kind.count / total * 100) : 0}%</span></div>)}
          {kinds.length === 0 && <p className="text-muted-foreground text-xs">Belum ada data tipe.</p>}
        </div>
      </div>
    </section>
  );
}

type DashboardActivity = { id: number; action: string; entity: string; actor: string; date: Date };
export function ActivityList({ activities, title = 'Aktivitas Terbaru' }: { activities: DashboardActivity[]; title?: string }) {
  return (
    <section id="aktivitas" className="min-w-0 rounded-[24px] border border-border bg-card p-4 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
      <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-xl bg-info text-info-foreground"><Clock3 className="size-5" /></span><div><h2 className="text-foreground text-base font-bold">{title}</h2><p className="text-muted-foreground text-xs">Log aktivitas terbaru</p></div></div><span className="text-primary text-xs font-semibold">Audit</span></div>
      <div className="mt-4 divide-y divide-border/50">
        {activities.map((item) => <div key={item.id} className="flex items-center gap-3 py-3"><span className="grid size-9 shrink-0 place-items-center rounded-xl bg-success text-success-foreground"><ActivityIcon className="size-4" /></span><div className="min-w-0 flex-1"><p className="text-foreground truncate text-xs font-bold capitalize">{formatDashboardAction(item.action)} · {item.entity.toLowerCase().replaceAll('_', ' ')}</p><p className="text-muted-foreground mt-0.5 text-[10px]">oleh {item.actor} · {item.date.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Jakarta' })}</p></div></div>)}
        {activities.length === 0 && <p className="text-muted-foreground py-7 text-center text-sm">Belum ada aktivitas tercatat.</p>}
      </div>
    </section>
  );
}

type Incomplete = { label: string; count: number; description: string };
export function DataQuality({ items }: { items: Incomplete[] }) {
  return (
    <section className="min-w-0 rounded-[24px] border border-border bg-card p-4 text-card-foreground shadow-sm ring-1 ring-border sm:p-6">
      <div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-xl bg-warning text-warning-foreground"><CircleAlert className="size-5" /></span><div><h2 className="text-foreground text-base font-bold">Kelengkapan Data</h2><p className="text-muted-foreground text-xs">Atribut infrastruktur yang perlu ditinjau</p></div></div>
      <div className="mt-4 divide-y divide-border/50">
        {items.map((item) => <div key={item.label} className="flex items-center gap-3 py-3"><div className="min-w-0 flex-1"><p className="text-foreground text-sm font-bold">{item.label}</p><p className="text-muted-foreground mt-0.5 line-clamp-1 text-[11px]">{item.description}</p></div><span className={`rounded-full px-3 py-1 text-[10px] font-bold ${item.count ? 'bg-warning text-warning-foreground' : 'bg-success text-success-foreground'}`}>{item.count ? `${item.count} perlu dilengkapi` : 'Lengkap'}</span><span className="text-muted-foreground">›</span></div>)}
      </div>
    </section>
  );
}

export function AssignmentMap({ assignmentCount }: { assignmentCount: number }) {
  return (
    <section className="min-w-0 overflow-hidden rounded-[24px] border border-border bg-card text-card-foreground shadow-sm ring-1 ring-border">
      <div className="flex items-center justify-between px-5 pb-3 pt-5 sm:px-6"><div><h2 className="text-foreground text-base font-bold">Cakupan Penugasan</h2><p className="text-muted-foreground mt-1 text-xs">Ringkasan area kerja Anda</p></div><span className="grid size-10 place-items-center rounded-xl bg-info text-info-foreground"><MapPin className="size-5" /></span></div>
      <div className="relative h-[245px] overflow-hidden bg-gradient-to-br from-info/20 via-secondary to-success/20">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: 'radial-gradient(var(--info) 1px,transparent 1px)', backgroundSize: '18px 18px' }} />
        <svg viewBox="0 0 700 280" className="absolute inset-0 h-full w-full" aria-label="Ilustrasi jaringan infrastruktur">
          <path d="M45 160 C90 80 145 88 180 118 C230 35 300 70 323 118 C375 76 422 88 448 132 C510 86 557 102 587 139 C635 126 665 155 675 190 C610 222 555 231 490 213 C425 259 360 244 310 214 C238 256 180 230 143 210 C100 226 62 202 45 160Z" fill="var(--success)" stroke="var(--success-foreground)" strokeWidth="4" />
          <path d="M95 160 C210 114 265 164 340 144 S475 120 605 178 M160 196 C260 140 355 207 450 164 S545 150 630 194 M213 107 C225 155 280 185 305 220 M430 117 C418 156 445 184 487 211" fill="none" stroke="var(--warning)" strokeWidth="4" strokeDasharray="7 8" />
          {[[155,143],[252,162],[340,144],[428,155],[529,151],[302,207],[475,205]].map(([cx, cy], index) => <g key={index}><circle cx={cx} cy={cy} r="12" fill={index % 2 ? 'var(--primary)' : 'var(--warning)'} stroke="var(--card)" strokeWidth="4"/><circle cx={cx} cy={cy} r="3" fill="var(--card)"/></g>)}
        </svg>
        <div className="absolute bottom-4 left-4 flex gap-2 rounded-xl border border-border bg-card/90 px-3 py-2 text-[10px] font-semibold text-card-foreground shadow"><span className="flex items-center gap-1"><i className="bg-primary size-2 rounded-full" /> Gardu Induk</span><span className="flex items-center gap-1"><i className="bg-warning size-2 rounded-full" /> Pembangkit / Jalur</span></div>
        <div className="absolute right-4 top-4 rounded-xl border border-border bg-card/90 px-3 py-2 text-right shadow"><p className="text-primary text-lg font-black">{assignmentCount}</p><p className="text-muted-foreground text-[9px] font-semibold uppercase tracking-wide">Area penugasan</p></div>
      </div>
    </section>
  );
}

export function QuickAction({ label, description, href, tone = 'sky' }: { label: string; description: string; href?: string; tone?: 'sky' | 'amber' | 'teal' }) {
  const tones = { sky: 'bg-primary/10 text-primary', amber: 'bg-accent text-accent-foreground', teal: 'bg-info text-info-foreground' };
  const content = <><span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tones[tone]}`}><Plus className="size-5" /></span><span className="min-w-0 flex-1"><span className="text-foreground block text-sm font-bold">{label}</span><span className="text-muted-foreground mt-0.5 block truncate text-[11px]">{description}</span></span>{href && <ArrowRight className="text-muted-foreground size-4 transition group-hover:translate-x-1 group-hover:text-primary" />}</>;
  const className = 'group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm ring-1 ring-border transition';
  return href ? <Link href={href} className={`${className} hover:-translate-y-0.5 hover:shadow-md`}>{content}</Link> : <div className={className}>{content}</div>;
}

export function TrendLabel({ positive, children }: { positive: boolean; children: React.ReactNode }) {
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${positive ? 'text-success-foreground' : 'text-destructive dark:text-destructive-foreground'}`}><Icon className="size-3" />{children}</span>;
}

export function SavedStatus() {
  return <span className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-[10px] font-bold text-success-foreground"><CheckCircle2 className="size-3" />Tersimpan</span>;
}
