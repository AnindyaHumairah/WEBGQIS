'use client';

import { useQuery } from '@tanstack/react-query';
import { ExternalLink, MapPin, RadioTower } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';

import { Button } from '@/components/atoms';
import { DashboardSurface } from '@/components/dashboard/DashboardUi';
import { type MapSymbolName, MapSymbolPreview } from '@/components/dashboard/MapSymbol';
import { getPembangkitSymbolClass, PEMBANGKIT_SYMBOL_GROUPS } from '@/configs/pembangkit.config';
import { TRANSMISSION_TYPES } from '@/configs/transmisi.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { GarduIndukMapItem } from '@/types/api/gardu-induk';
import type { PembangkitMapItem } from '@/types/api/pembangkit';
import type { TransmisiMapItem } from '@/types/api/transmisi';

const LeafletMapCanvas = dynamic(() => import('./LeafletMapCanvas'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[320px] animate-pulse place-items-center bg-muted text-sm text-muted-foreground">
      Memuat peta infrastruktur...
    </div>
  ),
});

const symbolForGroup = {
  KIT_INTERKONEKSI_TRANSMISI: 'pltd',
  PLTD: 'kit',
  EBT: 'ebt',
} satisfies Record<(typeof PEMBANGKIT_SYMBOL_GROUPS)[number]['value'], MapSymbolName>;

function SummaryCount({
  label,
  count,
  unavailable,
}: {
  label: string;
  count: number;
  unavailable: boolean;
}) {
  return (
    <span className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">
      <strong className="text-card-foreground">{unavailable ? '—' : count}</strong> {label}
    </span>
  );
}

export function InfrastructureMapPreview() {
  const garduQuery = useQuery({
    queryKey: ['gardu-induk', 'map'],
    queryFn: async () =>
      (await axiosClient.get<{ data: { items: GarduIndukMapItem[] } }>('/gardu-induk/map')).data
        .data.items,
  });
  const pembangkitQuery = useQuery({
    queryKey: ['pembangkit', 'map'],
    queryFn: async () =>
      (await axiosClient.get<{ data: { items: PembangkitMapItem[] } }>('/pembangkit/map')).data.data
        .items,
  });
  const transmisiQuery = useQuery({
    queryKey: ['transmisi', 'map'],
    queryFn: async () =>
      (await axiosClient.get<{ data: { items: TransmisiMapItem[] } }>('/transmisi/map')).data.data
        .items,
  });

  const gardu = garduQuery.data ?? [];
  const pembangkit = pembangkitQuery.data ?? [];
  const transmisi = transmisiQuery.data ?? [];
  const loading = garduQuery.isPending || pembangkitQuery.isPending || transmisiQuery.isPending;
  const error = garduQuery.isError || pembangkitQuery.isError || transmisiQuery.isError;

  return (
    <DashboardSurface className="min-w-0 overflow-hidden p-4 sm:p-5">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex min-w-0 items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-info text-info-foreground">
            <MapPin className="size-5" />
          </span>
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold tracking-tight text-card-foreground">
              Pratinjau Peta Infrastruktur Kelistrikan
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Lokasi aset dan geometri jalur transmisi aktual dari database.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SummaryCount
            label="GI"
            count={gardu.length}
            unavailable={garduQuery.isPending || garduQuery.isError}
          />
          <SummaryCount
            label="Pembangkit"
            count={pembangkit.length}
            unavailable={pembangkitQuery.isPending || pembangkitQuery.isError}
          />
          <SummaryCount
            label="Jalur"
            count={transmisi.length}
            unavailable={transmisiQuery.isPending || transmisiQuery.isError}
          />
          <Button asChild size="sm" className="ml-auto">
            <Link href="/dashboard/peta-webgis">
              Buka WebGIS <ExternalLink className="size-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative mt-4 h-[min(58vh,460px)] min-h-[320px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
        {error ? (
          <div className="absolute inset-x-3 top-3 z-[500] rounded-lg border border-destructive/25 bg-card/95 px-3 py-2 text-xs text-destructive shadow-sm">
            Sebagian data peta tidak dapat dimuat dari server.
          </div>
        ) : null}
        <LeafletMapCanvas
          garduIndukItems={gardu}
          pembangkitItems={pembangkit}
          transmisiItems={transmisi}
          placementMode={false}
          fitToData
        />
      </div>

      <div className="mt-4 grid gap-4 border-t border-border pt-4 md:grid-cols-3">
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Infrastruktur Pembangkit
          </h3>
          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap md:flex-col xl:flex-row">
            {PEMBANGKIT_SYMBOL_GROUPS.map((group) => (
              <span
                key={group.value}
                className="inline-flex items-center gap-2 text-xs text-card-foreground"
              >
                <MapSymbolPreview symbol={symbolForGroup[group.value]} />
                {group.label}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Infrastruktur Lainnya
          </h3>
          <span className="inline-flex items-center gap-2 text-xs text-card-foreground">
            <MapSymbolPreview symbol="gardu-induk" /> Gardu Induk
          </span>
        </div>
        <div>
          <h3 className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
            Jaringan Transmisi
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {TRANSMISSION_TYPES.map((type) => (
              <span
                key={type.value}
                className="inline-flex items-center gap-2 text-xs text-card-foreground"
              >
                <i
                  className="h-[3px] w-7 shrink-0 rounded-full"
                  style={{ backgroundColor: type.lineColor }}
                />
                <RadioTower className="hidden size-3 text-muted-foreground sm:block" />
                {type.label} {type.voltage}
              </span>
            ))}
          </div>
        </div>
      </div>
    </DashboardSurface>
  );
}
