import {
  Activity as ActivityIcon,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  Clock3,
  Factory,
  MapPin,
  Plus,
  RadioTower,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { formatDashboardAction } from '@/lib/dashboard/dashboard-format';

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

export function DashboardWelcome({
  name,
  role,
  date,
}: {
  name: string;
  role: 'ADMIN' | 'PETUGAS';
  date: string;
}) {
  const isAdmin = role === 'ADMIN';
  const RoleIcon = isAdmin ? ShieldCheck : ClipboardCheck;

  return (
    <section className="apm-surface p-4 sm:p-6">
      <div className="relative flex min-w-0 flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="min-w-0">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.15em] sm:text-[11px] ${
              isAdmin ? 'bg-primary/10 text-primary' : 'bg-success/15 text-success-foreground'
            }`}
          >
            <RoleIcon className="size-4" />
            {isAdmin ? 'Panel Administrator' : 'Area Kerja Petugas'}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Dashboard {isAdmin ? 'Admin' : 'Petugas'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {isAdmin ? 'Selamat datang kembali' : 'Selamat datang'},{' '}
            <strong className="text-foreground">{name}</strong>.{' '}
            {isAdmin
              ? 'Pantau ringkasan infrastruktur kelistrikan Aceh.'
              : 'Pantau dan kelola data infrastruktur kelistrikan yang tersedia.'}
          </p>
        </div>

        <div className="flex w-fit shrink-0 items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 sm:px-5">
          <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <CalendarDays className="size-5" />
          </span>
          <span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Hari ini
            </span>
            <span className="mt-0.5 block text-xs font-bold text-card-foreground sm:text-sm">
              {date}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

export function StatCards({
  stats,
}: {
  stats: { label: string; value: number; tone: Tone; detail: string }[];
}) {
  return (
    <div
      className={`grid min-w-0 grid-cols-1 gap-4 ${stats.length === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2 xl:grid-cols-4'}`}
    >
      {stats.map((stat) => {
        const Icon = getStatIcon(stat.label);
        return (
          <article
            id={stat.label.toLowerCase().replaceAll(' ', '-')}
            key={stat.label}
            className="apm-surface group relative min-h-36 p-4 transition duration-200 hover:border-primary/25 hover:shadow-md sm:p-5"
          >
            <div className="flex h-full items-start justify-between gap-3">
              <div className="min-w-0 self-end">
                <p className="text-muted-foreground text-sm font-semibold">{stat.label}</p>
                <p className="text-foreground mt-2 text-3xl font-black tracking-tight tabular-nums sm:text-4xl">
                  {stat.value.toLocaleString('id-ID')}
                </p>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{stat.detail}</p>
              </div>
              <div
                className={`grid size-12 shrink-0 place-items-center rounded-2xl ring-1 transition-transform duration-200 group-hover:rotate-3 group-hover:scale-105 sm:size-14 ${toneClasses[stat.tone]}`}
              >
                <Icon className="size-6 sm:size-7" />
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function GenerationMix({ kinds }: { kinds: { name: string; count: number }[] }) {
  const total = kinds.reduce((sum, kind) => sum + kind.count, 0);
  const colors = [
    'var(--chart-1)',
    'var(--chart-2)',
    'var(--chart-3)',
    'var(--chart-4)',
    'var(--chart-5)',
  ];
  let accumulated = 0;
  const segments = kinds.map((kind, index) => {
    const start = total ? (accumulated / total) * 100 : 0;
    accumulated += kind.count;
    const end = total ? (accumulated / total) * 100 : 0;
    return `${colors[index % colors.length]} ${start}% ${end}%`;
  });
  const style = {
    background: total ? `conic-gradient(${segments.join(',')})` : 'var(--muted)',
  } as CSSProperties;
  return (
    <section className="apm-surface p-4 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-foreground text-lg font-extrabold tracking-tight">
            Kelompok Pembangkit
          </h2>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
            Komposisi berdasarkan simbol inventaris
          </p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground ring-1 ring-accent sm:size-12">
          <Zap className="size-5 fill-current" />
        </span>
      </div>
      <div className="mt-6 flex min-w-0 flex-col items-center gap-6 sm:flex-row sm:gap-5">
        <div
          role="img"
          aria-label={`Komposisi ${total} unit pembangkit`}
          className="relative grid size-36 shrink-0 place-items-center rounded-full p-3 shadow-sm sm:size-40"
          style={style}
        >
          <div className="relative grid size-full place-items-center rounded-full border border-border/70 bg-card text-center shadow-inner">
            <div>
              <p className="text-foreground text-2xl font-black tabular-nums">
                {total.toLocaleString('id-ID')}
              </p>
              <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-[0.14em]">
                unit
              </p>
            </div>
          </div>
        </div>
        <div className="w-full min-w-0 flex-1 space-y-3">
          {kinds.slice(0, 4).map((kind, index) => {
            const percentage = total ? Math.round((kind.count / total) * 100) : 0;
            return (
              <div key={kind.name} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-card-foreground flex min-w-0 items-center gap-2 font-medium">
                    <i
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: colors[index % colors.length] }}
                    />
                    <span className="truncate">{kind.name}</span>
                  </span>
                  <span className="shrink-0 font-bold tabular-nums text-foreground">
                    {percentage}%
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full transition-[width]"
                    style={{
                      width: `${percentage}%`,
                      backgroundColor: colors[index % colors.length],
                    }}
                  />
                </div>
              </div>
            );
          })}
          {kinds.length === 0 && (
            <p className="text-muted-foreground text-sm">Belum ada data tipe pembangkit.</p>
          )}
        </div>
      </div>
    </section>
  );
}

type DashboardActivity = { id: number; action: string; entity: string; actor: string; date: Date };
export function ActivityList({
  activities,
  title = 'Aktivitas Terbaru',
}: {
  activities: DashboardActivity[];
  title?: string;
}) {
  return (
    <section id="aktivitas" className="apm-surface p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-info text-info-foreground">
            <Clock3 className="size-5" />
          </span>
          <div>
            <h2 className="text-foreground text-base font-bold">{title}</h2>
            <p className="text-muted-foreground text-xs">Log aktivitas terbaru</p>
          </div>
        </div>
        <span className="text-primary text-xs font-semibold">Audit</span>
      </div>
      <div className="mt-4 divide-y divide-border/50">
        {activities.map((item) => (
          <div key={item.id} className="flex items-center gap-3 py-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-success text-success-foreground">
              <ActivityIcon className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-foreground truncate text-xs font-bold capitalize">
                {formatDashboardAction(item.action)} ·{' '}
                {item.entity.toLowerCase().replaceAll('_', ' ')}
              </p>
              <p className="text-muted-foreground mt-0.5 text-[10px]">
                oleh {item.actor} ·{' '}
                {item.date.toLocaleString('id-ID', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                  timeZone: 'Asia/Jakarta',
                })}
              </p>
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <p className="text-muted-foreground py-7 text-center text-sm">
            Belum ada aktivitas tercatat.
          </p>
        )}
      </div>
    </section>
  );
}

type Incomplete = { label: string; count: number; description: string };
export function DataQuality({ items }: { items: Incomplete[] }) {
  return (
    <section className="apm-surface p-4 sm:p-5">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-xl bg-warning text-warning-foreground">
          <CircleAlert className="size-5" />
        </span>
        <div>
          <h2 className="text-foreground text-base font-bold">Kelengkapan Data</h2>
          <p className="text-muted-foreground text-xs">Atribut infrastruktur yang perlu ditinjau</p>
        </div>
      </div>
      <div className="mt-4 divide-y divide-border/50">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="text-foreground text-sm font-bold">{item.label}</p>
              <p className="text-muted-foreground mt-0.5 line-clamp-1 text-[11px]">
                {item.description}
              </p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold ${item.count ? 'bg-warning text-warning-foreground' : 'bg-success text-success-foreground'}`}
            >
              {item.count ? `${item.count} perlu dilengkapi` : 'Lengkap'}
            </span>
            <span className="text-muted-foreground">›</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AssignmentMap({ assignmentCount }: { assignmentCount: number }) {
  return (
    <section className="apm-surface overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
        <div>
          <h2 className="text-foreground text-lg font-extrabold tracking-tight">
            Cakupan Penugasan
          </h2>
          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">Ringkasan area kerja Anda</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-info text-info-foreground ring-1 ring-info/50">
          <MapPin className="size-5" />
        </span>
      </div>
      <div className="relative h-[260px] overflow-hidden border-t border-border/70 bg-gradient-to-br from-info/25 via-secondary to-success/20 sm:h-[290px]">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(var(--info) 1px,transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        <svg
          viewBox="0 0 700 280"
          className="absolute inset-0 h-full w-full"
          aria-label="Ilustrasi jaringan infrastruktur"
        >
          <path
            d="M45 160 C90 80 145 88 180 118 C230 35 300 70 323 118 C375 76 422 88 448 132 C510 86 557 102 587 139 C635 126 665 155 675 190 C610 222 555 231 490 213 C425 259 360 244 310 214 C238 256 180 230 143 210 C100 226 62 202 45 160Z"
            fill="var(--success)"
            stroke="var(--success-foreground)"
            strokeWidth="4"
          />
          <path
            d="M95 160 C210 114 265 164 340 144 S475 120 605 178 M160 196 C260 140 355 207 450 164 S545 150 630 194 M213 107 C225 155 280 185 305 220 M430 117 C418 156 445 184 487 211"
            fill="none"
            stroke="var(--warning)"
            strokeWidth="4"
            strokeDasharray="7 8"
          />
          {[
            [155, 143],
            [252, 162],
            [340, 144],
            [428, 155],
            [529, 151],
            [302, 207],
            [475, 205],
          ].map(([cx, cy], index) => (
            <g key={index}>
              <circle
                cx={cx}
                cy={cy}
                r="12"
                fill={index % 2 ? 'var(--primary)' : 'var(--warning)'}
                stroke="var(--card)"
                strokeWidth="4"
              />
              <circle cx={cx} cy={cy} r="3" fill="var(--card)" />
            </g>
          ))}
        </svg>
        <div className="absolute bottom-4 left-4 flex gap-2 rounded-xl border border-border bg-card/90 px-3 py-2 text-[10px] font-semibold text-card-foreground shadow">
          <span className="flex items-center gap-1">
            <i className="bg-primary size-2 rounded-full" /> Gardu Induk
          </span>
          <span className="flex items-center gap-1">
            <i className="bg-warning size-2 rounded-full" /> Pembangkit / Jalur
          </span>
        </div>
        <div className="absolute right-4 top-4 rounded-xl border border-border bg-card/90 px-3 py-2 text-right shadow">
          <p className="text-primary text-lg font-black">{assignmentCount}</p>
          <p className="text-muted-foreground text-[9px] font-semibold uppercase tracking-wide">
            Area penugasan
          </p>
        </div>
      </div>
    </section>
  );
}

export function QuickAction({
  label,
  description,
  href,
  tone = 'sky',
}: {
  label: string;
  description: string;
  href?: string;
  tone?: 'sky' | 'amber' | 'teal';
}) {
  const tones = {
    sky: 'bg-primary/10 text-primary',
    amber: 'bg-accent text-accent-foreground',
    teal: 'bg-info text-info-foreground',
  };
  const content = (
    <>
      <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${tones[tone]}`}>
        <Plus className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-foreground block text-sm font-bold">{label}</span>
        <span className="text-muted-foreground mt-0.5 block truncate text-[11px]">
          {description}
        </span>
      </span>
      {href && (
        <ArrowRight className="text-muted-foreground size-4 transition group-hover:translate-x-1 group-hover:text-primary" />
      )}
    </>
  );
  const className =
    'group flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground shadow-sm transition sm:p-4';
  return href ? (
    <Link href={href} className={`${className} hover:-translate-y-0.5 hover:shadow-md`}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}

export function TrendLabel({
  positive,
  children,
}: {
  positive: boolean;
  children: React.ReactNode;
}) {
  const Icon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-bold ${positive ? 'text-success-foreground' : 'text-destructive dark:text-destructive-foreground'}`}
    >
      <Icon className="size-3" />
      {children}
    </span>
  );
}

export function SavedStatus() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-success px-2.5 py-1 text-[10px] font-bold text-success-foreground">
      <CheckCircle2 className="size-3" />
      Tersimpan
    </span>
  );
}
