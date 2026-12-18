'use client';

import { useQuery } from '@tanstack/react-query';
import { ChevronDown, MapPin, MousePointer2, Plus } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useMemo, useState } from 'react';

import { Badge, Button } from '@/components/atoms';
import { DashboardSurface } from '@/components/dashboard/DashboardUi';
import { GarduIndukFormDialog } from '@/components/dashboard/GarduIndukFormDialog';
import { PembangkitFormDialog } from '@/components/dashboard/PembangkitFormDialog';
import { PEMBANGKIT_SYMBOL_GROUPS } from '@/configs/pembangkit.config';
import { TRANSMISSION_TYPES } from '@/configs/transmisi.config';
import { MapSymbolPreview, type MapSymbolName } from '@/components/dashboard/MapSymbol';
import { axiosClient } from '@/lib/http/axios-client';
import type { GarduIndukMapItem } from '@/types/api/gardu-induk';
import type { PembangkitMapItem } from '@/types/api/pembangkit';
import type { TransmisiMapItem } from '@/types/api/transmisi';

const LeafletMapCanvas = dynamic(() => import('./LeafletMapCanvas'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[320px] animate-pulse place-items-center bg-muted text-sm text-muted-foreground">
      Memuat peta Aceh...
    </div>
  ),
});

const mapSymbolByGroup = {
  KIT_INTERKONEKSI_TRANSMISI: 'pltd',
  PLTD: 'kit',
  EBT: 'ebt',
} satisfies Record<(typeof PEMBANGKIT_SYMBOL_GROUPS)[number]['value'], MapSymbolName>;

type MapPoint = { lat: number; lng: number };

export function WebGISMapWorkspace() {
  const [legendExpanded, setLegendExpanded] = useState(false);
  const [placementMode, setPlacementMode] = useState<'GARDU_INDUK' | 'PEMBANGKIT' | null>(null);
  const [giFormOpen, setGiFormOpen] = useState(false);
  const [giFormRecordId, setGiFormRecordId] = useState<number | null>(null);
  const [giCreatePoint, setGiCreatePoint] = useState<MapPoint | null>(null);
  const [pembangkitFormOpen, setPembangkitFormOpen] = useState(false);
  const [pembangkitFormRecordId, setPembangkitFormRecordId] = useState<number | null>(null);
  const [pembangkitCreatePoint, setPembangkitCreatePoint] = useState<MapPoint | null>(null);
  const garduIndukQuery = useQuery({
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

  const symbolCounts = useMemo(
    () =>
      PEMBANGKIT_SYMBOL_GROUPS.map((group) => ({
        ...group,
        count:
          pembangkitQuery.data?.filter((item) => item.kelompokSimbol === group.value).length ?? 0,
      })),
    [pembangkitQuery.data]
  );

  function startGarduIndukPlacement() {
    setPlacementMode((current) => (current === 'GARDU_INDUK' ? null : 'GARDU_INDUK'));
  }

  function startPembangkitPlacement() {
    setPlacementMode((current) => (current === 'PEMBANGKIT' ? null : 'PEMBANGKIT'));
  }

  function handleMapPointSelected(point: MapPoint) {
    if (placementMode === 'GARDU_INDUK') {
      setGiFormRecordId(null);
      setGiCreatePoint(point);
      setGiFormOpen(true);
    } else if (placementMode === 'PEMBANGKIT') {
      setPembangkitFormRecordId(null);
      setPembangkitCreatePoint(point);
      setPembangkitFormOpen(true);
    }
    setPlacementMode(null);
  }

  function openGarduIndukEdit(id: number) {
    setGiCreatePoint(null);
    setGiFormRecordId(id);
    setGiFormOpen(true);
  }

  function openPembangkitEdit(id: number) {
    setPembangkitCreatePoint(null);
    setPembangkitFormRecordId(id);
    setPembangkitFormOpen(true);
  }

  return (
    <section className="space-y-4" aria-label="Peta WebGIS Aceh">
      <DashboardSurface className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-info text-info-foreground">
              <MapPin className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-card-foreground">Peta infrastruktur Aceh</h2>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Lokasi Gardu Induk, pembangkit, dan jalur transmisi ditampilkan langsung dari
                database.
              </p>
            </div>
          </div>
        </div>

        <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
          <Button
            className="w-full min-w-0 px-2 text-xs sm:text-sm"
            size="sm"
            variant={placementMode === 'GARDU_INDUK' ? 'secondary' : 'default'}
            onClick={startGarduIndukPlacement}
            aria-pressed={placementMode === 'GARDU_INDUK'}
          >
            <Plus className="size-4" />
            {placementMode === 'GARDU_INDUK' ? 'Klik lokasi GI' : 'Tambah Gardu Induk'}
          </Button>
          <Button
            className="w-full min-w-0 px-2 text-xs sm:text-sm"
            size="sm"
            variant={placementMode === 'PEMBANGKIT' ? 'secondary' : 'outline'}
            onClick={startPembangkitPlacement}
            aria-pressed={placementMode === 'PEMBANGKIT'}
          >
            <Plus className="size-4" />
            {placementMode === 'PEMBANGKIT' ? 'Klik lokasi pembangkit' : 'Tambah Pembangkit'}
          </Button>
        </div>
      </DashboardSurface>

      {placementMode ? (
        <div className="flex items-start gap-2 rounded-xl border border-info/30 bg-info/30 px-4 py-3 text-xs text-info-foreground">
          <MousePointer2 className="mt-0.5 size-4 shrink-0" />
          <p>
            {placementMode === 'GARDU_INDUK'
              ? 'Klik lokasi Gardu Induk pada peta untuk membuka formulir data.'
              : 'Klik lokasi pembangkit pada peta untuk membuka formulir data.'}
          </p>
        </div>
      ) : null}

      {garduIndukQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          Data Gardu Induk tidak dapat dimuat dari server.
        </div>
      ) : null}
      {pembangkitQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          Data pembangkit tidak dapat dimuat dari server.
        </div>
      ) : null}
      {transmisiQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">
          Jalur transmisi tidak dapat dimuat dari server.
        </div>
      ) : null}

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,0.8fr)]">
        <div
          className={`relative isolate h-[62vh] min-h-[320px] max-h-[680px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm sm:min-h-[440px] xl:h-[680px] ${placementMode ? 'webgis-place-mode' : ''}`}
        >
          <LeafletMapCanvas
            garduIndukItems={garduIndukQuery.data ?? []}
            pembangkitItems={pembangkitQuery.data ?? []}
            transmisiItems={transmisiQuery.data ?? []}
            placementMode={placementMode !== null}
            onMapPointSelected={handleMapPointSelected}
            onEditGarduInduk={openGarduIndukEdit}
            onEditPembangkit={openPembangkitEdit}
          />
          <div className="pointer-events-none absolute left-3 top-3 z-[400] rounded-lg border border-border bg-card/95 px-3 py-2 text-[10px] font-semibold text-card-foreground shadow-sm backdrop-blur">
            Banda Aceh · Aceh
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-card-foreground xl:hidden"
              aria-controls="webgis-map-legend"
              aria-expanded={legendExpanded}
              onClick={() => setLegendExpanded((expanded) => !expanded)}
            >
              <span>Legenda dan jumlah infrastruktur</span>
              <span className="flex shrink-0 items-center gap-2 text-xs font-medium text-muted-foreground">
                {(garduIndukQuery.data?.length ?? 0) +
                  (pembangkitQuery.data?.length ?? 0) +
                  (transmisiQuery.data?.length ?? 0)}{' '}
                objek
                <ChevronDown
                  className={`size-4 transition-transform ${legendExpanded ? 'rotate-180' : ''}`}
                />
              </span>
            </button>
            <DashboardSurface
              id="webgis-map-legend"
              className={`${legendExpanded ? 'block' : 'hidden'} rounded-none border-0 p-4 shadow-none xl:block sm:p-5`}
            >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Data pada peta</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {garduIndukQuery.data?.length ?? 0} GI · {pembangkitQuery.data?.length ?? 0}{' '}
                  pembangkit · {transmisiQuery.data?.length ?? 0} jalur transmisi
                </p>
              </div>
              <Badge variant="secondary">Aceh</Badge>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="flex min-w-0 items-center gap-2 text-card-foreground">
                  <MapSymbolPreview symbol="gardu-induk" />
                  <span className="truncate">Gardu Induk</span>
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {garduIndukQuery.data?.length ?? 0}
                </span>
              </div>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Kelompok simbol pembangkit
              </p>
              <div className="space-y-3">
                {symbolCounts.map((item) => (
                  <div key={item.value} className="flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center gap-2 text-card-foreground">
                      <MapSymbolPreview symbol={mapSymbolByGroup[item.value]} />
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="text-muted-foreground tabular-nums">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">
                Jalur transmisi
              </p>
              <div className="space-y-3">
                {TRANSMISSION_TYPES.map((item) => (
                  <div key={item.value} className="flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center gap-2 text-card-foreground">
                      <span className={`h-1 w-8 shrink-0 rounded-full ${item.colorClass}`} />
                      <span className="truncate">
                        {item.label} · {item.voltage}
                      </span>
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      {transmisiQuery.data?.filter((route) => route.jenisJalur === item.value)
                        .length ?? 0}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            </DashboardSurface>
          </div>
        </aside>
      </div>

      <GarduIndukFormDialog
        open={giFormOpen}
        onOpenChange={(open) => {
          setGiFormOpen(open);
          if (!open) {
            setGiFormRecordId(null);
            setGiCreatePoint(null);
          }
        }}
        recordId={giFormRecordId}
        initialPoint={giCreatePoint}
      />
      <PembangkitFormDialog
        open={pembangkitFormOpen}
        onOpenChange={(open) => {
          setPembangkitFormOpen(open);
          if (!open) {
            setPembangkitFormRecordId(null);
            setPembangkitCreatePoint(null);
          }
        }}
        recordId={pembangkitFormRecordId}
        initialPoint={pembangkitCreatePoint}
      />
    </section>
  );
}
