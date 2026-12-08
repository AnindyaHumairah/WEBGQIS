'use client';

import { useQuery } from '@tanstack/react-query';
import {
  LocateFixed,
  MapPin,
  MousePointer2,
  Plus,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';

import { Badge, Button, Input } from '@/components/atoms';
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
    <div className="grid h-full min-h-[480px] animate-pulse place-items-center bg-muted text-sm text-muted-foreground">
      Memuat peta Aceh...
    </div>
  ),
});

const categories = [
  { value: 'GARDU_INDUK', label: 'Gardu Induk', markerClass: 'bg-primary' },
  { value: 'PEMBANGKIT', label: 'Pembangkit', markerClass: 'bg-success' },
  { value: 'TRANSMISI', label: 'Jaringan Transmisi', markerClass: 'bg-info' },
  { value: 'LAINNYA', label: 'Lokasi lainnya', markerClass: 'bg-warning' },
] as const;

const mapSymbolByGroup = {
  KIT_INTERKONEKSI_TRANSMISI: 'kit',
  PLTD: 'pltd',
  EBT: 'ebt',
} satisfies Record<(typeof PEMBANGKIT_SYMBOL_GROUPS)[number]['value'], MapSymbolName>;

type MarkerCategory = (typeof categories)[number]['value'];

export type WebGISMarker = {
  id: string;
  name: string;
  description: string;
  category: MarkerCategory;
  lat: number;
  lng: number;
};

type MapPoint = Pick<WebGISMarker, 'lat' | 'lng'>;
type FocusRequest = MapPoint & { sequence: number };

function isMarkerCategory(value: unknown): value is MarkerCategory {
  return categories.some((category) => category.value === value);
}

function parseStoredMarkers(value: string | null): WebGISMarker[] {
  if (!value) return [];

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter((item): item is WebGISMarker => (
      typeof item?.id === 'string'
      && typeof item?.name === 'string'
      && typeof item?.description === 'string'
      && isMarkerCategory(item?.category)
      && typeof item?.lat === 'number'
      && item.lat >= -90
      && item.lat <= 90
      && typeof item?.lng === 'number'
      && item.lng >= -180
      && item.lng <= 180
    ));
  } catch {
    return [];
  }
}

export function WebGISMapWorkspace({ userId }: { userId: number }) {
  const storageKey = useMemo(() => `aceh-power-map:webgis-markers:${userId}`, [userId]);
  const [placementMode, setPlacementMode] = useState<'GARDU_INDUK' | 'PEMBANGKIT' | 'MANUAL' | null>(null);
  const [giFormOpen, setGiFormOpen] = useState(false);
  const [giFormRecordId, setGiFormRecordId] = useState<number | null>(null);
  const [giCreatePoint, setGiCreatePoint] = useState<MapPoint | null>(null);
  const [pembangkitFormOpen, setPembangkitFormOpen] = useState(false);
  const [pembangkitFormRecordId, setPembangkitFormRecordId] = useState<number | null>(null);
  const [pembangkitCreatePoint, setPembangkitCreatePoint] = useState<MapPoint | null>(null);
  const [markers, setMarkers] = useState<WebGISMarker[]>([]);
  const [loadedStorageKey, setLoadedStorageKey] = useState<string | null>(null);
  const [draftPoint, setDraftPoint] = useState<MapPoint | null>(null);
  const [focusRequest, setFocusRequest] = useState<FocusRequest | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<MarkerCategory>('GARDU_INDUK');
  const garduIndukQuery = useQuery({
    queryKey: ['gardu-induk', 'map'],
    queryFn: async () => (await axiosClient.get<{ data: { items: GarduIndukMapItem[] } }>('/gardu-induk/map')).data.data.items,
  });
  const pembangkitQuery = useQuery({
    queryKey: ['pembangkit', 'map'],
    queryFn: async () => (await axiosClient.get<{ data: { items: PembangkitMapItem[] } }>('/pembangkit/map')).data.data.items,
  });
  const transmisiQuery = useQuery({
    queryKey: ['transmisi', 'map'],
    queryFn: async () => (await axiosClient.get<{ data: { items: TransmisiMapItem[] } }>('/transmisi/map')).data.data.items,
  });

  useEffect(() => {
    let storedMarkers: string | null = null;

    try {
      storedMarkers = window.localStorage.getItem(storageKey);
    } catch {
      // Keep the map available when browser storage is disabled.
    }

    setMarkers(parseStoredMarkers(storedMarkers));
    setLoadedStorageKey(storageKey);
  }, [storageKey]);

  useEffect(() => {
    if (loadedStorageKey !== storageKey) return;

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(markers));
    } catch {
      // Keep the map usable when browser storage is disabled or full.
    }
  }, [loadedStorageKey, markers, storageKey]);

  const categoryCounts = useMemo(() => categories.map((item) => ({
    ...item,
    count: markers.filter((marker) => marker.category === item.value).length,
  })), [markers]);
  const symbolCounts = useMemo(() => PEMBANGKIT_SYMBOL_GROUPS.map((group) => ({
    ...group,
    count: pembangkitQuery.data?.filter((item) => item.kelompokSimbol === group.value).length ?? 0,
  })), [pembangkitQuery.data]);

  function cancelDraft() {
    setDraftPoint(null);
    setName('');
    setDescription('');
  }

  function saveMarker(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draftPoint || !name.trim()) return;

    const id = typeof window.crypto?.randomUUID === 'function'
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;

    setMarkers((current) => [...current, {
      id,
      name: name.trim(),
      description: description.trim(),
      category,
      ...draftPoint,
    }]);
    cancelDraft();
  }

  function focusMarker(marker: WebGISMarker) {
    setFocusRequest((current) => ({
      lat: marker.lat,
      lng: marker.lng,
      sequence: (current?.sequence ?? 0) + 1,
    }));
  }

  function removeMarker(id: string) {
    setMarkers((current) => current.filter((marker) => marker.id !== id));
  }

  function startGarduIndukPlacement() {
    setPlacementMode((current) => current === 'GARDU_INDUK' ? null : 'GARDU_INDUK');
    setDraftPoint(null);
  }

  function startManualPlacement() {
    setPlacementMode((current) => current === 'MANUAL' ? null : 'MANUAL');
    setDraftPoint(null);
  }

  function startPembangkitPlacement() {
    setPlacementMode((current) => current === 'PEMBANGKIT' ? null : 'PEMBANGKIT');
    setDraftPoint(null);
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
    } else if (placementMode === 'MANUAL') {
      setDraftPoint(point);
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
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-info text-info-foreground">
            <MapPin className="size-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-card-foreground">Peta infrastruktur Aceh</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Marker Gardu Induk, pembangkit, dan jalur transmisi tersinkron dari database; penanda manual tersimpan di browser ini.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {draftPoint ? (
            <Button variant="outline" size="sm" onClick={cancelDraft}>
              <X className="size-4" /> Batal
            </Button>
          ) : null}
          <Button size="sm" variant={placementMode === 'GARDU_INDUK' ? 'secondary' : 'default'} onClick={startGarduIndukPlacement} aria-pressed={placementMode === 'GARDU_INDUK'}>
            <Plus className="size-4" />{placementMode === 'GARDU_INDUK' ? 'Klik lokasi GI' : 'Tambah Gardu Induk'}
          </Button>
          <Button size="sm" variant={placementMode === 'PEMBANGKIT' ? 'secondary' : 'outline'} onClick={startPembangkitPlacement} aria-pressed={placementMode === 'PEMBANGKIT'}>
            <Plus className="size-4" />{placementMode === 'PEMBANGKIT' ? 'Klik lokasi pembangkit' : 'Tambah Pembangkit'}
          </Button>
          <Button size="sm" variant={placementMode === 'MANUAL' ? 'secondary' : 'outline'} onClick={startManualPlacement} aria-pressed={placementMode === 'MANUAL'}>
            <MapPin className="size-4" />{placementMode === 'MANUAL' ? 'Klik lokasi manual' : 'Tambah penanda manual'}
          </Button>
        </div>
      </div>

      {placementMode ? (
        <div className="flex items-start gap-2 rounded-xl border border-info/30 bg-info/30 px-4 py-3 text-xs text-info-foreground">
          <MousePointer2 className="mt-0.5 size-4 shrink-0" />
          <p>{placementMode === 'GARDU_INDUK' ? 'Klik lokasi Gardu Induk pada peta untuk membuka formulir data.' : placementMode === 'PEMBANGKIT' ? 'Klik lokasi pembangkit pada peta untuk membuka formulir data.' : 'Klik peta untuk menambahkan penanda manual.'}</p>
        </div>
      ) : null}

      {garduIndukQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">Data Gardu Induk tidak dapat dimuat dari server.</div>
      ) : null}
      {pembangkitQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">Data pembangkit tidak dapat dimuat dari server.</div>
      ) : null}
      {transmisiQuery.isError ? (
        <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-xs text-destructive">Jalur transmisi tidak dapat dimuat dari server.</div>
      ) : null}

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.8fr)_minmax(300px,0.8fr)]">
        <div className={`relative isolate h-[58vh] min-h-[460px] overflow-hidden rounded-2xl border border-border bg-muted shadow-sm sm:min-h-[560px] xl:h-[680px] ${placementMode ? 'webgis-place-mode' : ''}`}>
          <LeafletMapCanvas
            markers={markers}
            garduIndukItems={garduIndukQuery.data ?? []}
            pembangkitItems={pembangkitQuery.data ?? []}
            transmisiItems={transmisiQuery.data ?? []}
            draftPoint={draftPoint}
            placementMode={placementMode !== null}
            focusRequest={focusRequest}
            onMapPointSelected={handleMapPointSelected}
            onEditGarduInduk={openGarduIndukEdit}
            onEditPembangkit={openPembangkitEdit}
            onMarkerMoved={(id, point) => {
              setMarkers((current) => current.map((marker) => (marker.id === id ? { ...marker, ...point } : marker)));
            }}
          />
          <div className="pointer-events-none absolute left-3 top-3 z-[400] rounded-lg border border-border bg-card/95 px-3 py-2 text-[10px] font-semibold text-card-foreground shadow-sm backdrop-blur">
            Banda Aceh · Aceh
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Kategori penanda</h3>
              <p className="mt-1 text-xs text-muted-foreground">{garduIndukQuery.data?.length ?? 0} GI | {pembangkitQuery.data?.length ?? 0} pembangkit | {transmisiQuery.data?.length ?? 0} jalur | {markers.length} penanda manual</p>
              </div>
              <Badge variant="secondary">Aceh</Badge>
            </div>
            <div className="mt-4 space-y-2.5">
              {categoryCounts.map((item) => (
                <div key={item.value} className="flex items-center justify-between gap-3 text-xs">
                  <span className="flex min-w-0 items-center gap-2 text-card-foreground">
                    {item.value === 'GARDU_INDUK'
                      ? <MapSymbolPreview symbol="gardu-induk" />
                      : <span className={`size-2.5 shrink-0 rounded-full ${item.markerClass}`} />}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <span className="text-muted-foreground tabular-nums">{item.count}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Kelompok simbol pembangkit</p>
              <div className="space-y-2.5">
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
              <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-muted-foreground">Jalur transmisi</p>
              <div className="space-y-2.5">
                {TRANSMISSION_TYPES.map((item) => (
                  <div key={item.value} className="flex items-center justify-between gap-3 text-xs">
                    <span className="flex min-w-0 items-center gap-2 text-card-foreground"><span className={`h-1 w-8 shrink-0 rounded-full ${item.colorClass}`} /><span className="truncate">{item.label} · {item.voltage}</span></span>
                    <span className="text-muted-foreground tabular-nums">{transmisiQuery.data?.filter((route) => route.jenisJalur === item.value).length ?? 0}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {draftPoint ? (
            <form onSubmit={saveMarker} className="space-y-3 rounded-2xl border border-primary/25 bg-card p-4 shadow-sm sm:p-5">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Simpan penanda</h3>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {draftPoint.lat.toFixed(5)}, {draftPoint.lng.toFixed(5)}
                </p>
              </div>
              <label className="block space-y-1.5 text-xs font-semibold text-card-foreground">
                Nama lokasi
                <Input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} placeholder="Contoh: Gardu Induk Banda Aceh" autoFocus required />
              </label>
              <label className="block space-y-1.5 text-xs font-semibold text-card-foreground">
                Kategori
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value as MarkerCategory)}
                  className="border-input bg-background text-foreground focus-visible:ring-ring/50 flex h-9 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]"
                >
                  {categories.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                </select>
              </label>
              <label className="block space-y-1.5 text-xs font-semibold text-card-foreground">
                Keterangan <span className="font-normal text-muted-foreground">(opsional)</span>
                <Input value={description} onChange={(event) => setDescription(event.target.value)} maxLength={240} placeholder="Catatan singkat lokasi" />
              </label>
              <div className="flex gap-2 pt-1">
                <Button type="submit" size="sm" className="flex-1"><Save className="size-4" />Simpan</Button>
                <Button type="button" variant="outline" size="sm" onClick={cancelDraft}>Batal</Button>
              </div>
            </form>
          ) : null}

          <div className="flex min-h-0 flex-1 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Penanda tersimpan</h3>
                <p className="mt-1 text-xs text-muted-foreground">Pilih lokasi untuk memusatkan peta.</p>
              </div>
              <LocateFixed className="size-4 shrink-0 text-primary" />
            </div>
            <div className="mt-3 min-h-32 flex-1 space-y-2 overflow-y-auto xl:max-h-[390px]">
              {markers.length ? markers.map((marker) => {
                const markerCategory = categories.find((item) => item.value === marker.category);

                return (
                  <div key={marker.id} className="group flex items-start gap-2 rounded-xl border border-border/70 bg-secondary/45 p-3">
                    <button type="button" onClick={() => focusMarker(marker)} className="flex min-w-0 flex-1 items-start gap-2.5 text-left" title="Pusatkan peta pada penanda">
                      <span className={`mt-0.5 size-3 shrink-0 rounded-full ${markerCategory?.markerClass ?? 'bg-primary'}`} />
                      <span className="min-w-0">
                        <span className="block truncate text-xs font-bold text-card-foreground">{marker.name}</span>
                        <span className="mt-0.5 block text-[10px] text-muted-foreground">{markerCategory?.label}</span>
                        <span className="mt-1 block text-[10px] tabular-nums text-muted-foreground">{marker.lat.toFixed(4)}, {marker.lng.toFixed(4)}</span>
                      </span>
                    </button>
                    <button type="button" onClick={() => removeMarker(marker.id)} className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive" aria-label={`Hapus ${marker.name}`} title="Hapus penanda">
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                );
              }) : (
                <div className="grid min-h-32 place-items-center rounded-xl border border-dashed border-border bg-secondary/30 p-4 text-center">
                  <div>
                    <MapPin className="mx-auto size-5 text-muted-foreground" />
                    <p className="mt-2 text-xs font-semibold text-card-foreground">Belum ada penanda</p>
                    <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Klik “Tambah penanda”, lalu klik lokasi pada peta.</p>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-3 border-t border-border pt-3 text-[10px] leading-relaxed text-muted-foreground">
              Penanda disimpan di browser untuk akun ini. Seret pin pada peta untuk memperbarui koordinat.
            </p>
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
