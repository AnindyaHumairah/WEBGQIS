'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { ArrowDown, MapPin, Undo2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';

import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
} from '@/components/atoms';
import { dashboardSelectClass } from '@/components/dashboard/DashboardUi';
import { getTransmissionStyle, type TransmissionType } from '@/configs/transmisi.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type {
  TransmisiOption,
  TransmisiPoint,
  TransmisiRecord,
  TransmissionRouteSource,
} from '@/types/api/transmisi';

const TransmisiRouteMap = dynamic(() => import('./TransmisiRouteMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[300px] animate-pulse place-items-center bg-muted text-xs text-muted-foreground">
      Memuat peta rute...
    </div>
  ),
});

const selectClass = dashboardSelectClass;
const today = () => new Date().toISOString().slice(0, 10);

type TransmissionTypeOption = {
  value: TransmissionType;
  label: string;
  voltage: string;
};

const EMPTY_TRANSMISSION_TYPES: TransmissionTypeOption[] = [];

type OptionsResponse = {
  garduInduk: TransmisiOption[];
  jenisJalur: TransmissionTypeOption[];
};

type FormPayload = {
  namaAtauIdentitas: string;
  kodeAset: string | null;
  jenisJalur: TransmissionType;
  giAsalId: number;
  giTujuanId: number;
  titikAntara: TransmisiPoint[];
  ruteKoordinat: [number, number][];
  sumberRute: TransmissionRouteSource;
  sumberData: { namaSumber: string; tanggalData: string };
};

function hasValidCoordinates(item: TransmisiOption | null): item is TransmisiOption {
  return Boolean(
    item &&
    Number.isFinite(item.latitude) &&
    Number.isFinite(item.longitude) &&
    item.latitude >= -90 &&
    item.latitude <= 90 &&
    item.longitude >= -180 &&
    item.longitude <= 180
  );
}

export function TransmisiFormDialog({
  open,
  onOpenChange,
  record,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: TransmisiRecord | null;
}) {
  const queryClient = useQueryClient();
  const optionsQuery = useQuery({
    queryKey: ['transmisi', 'options'],
    queryFn: async () =>
      (await axiosClient.get<{ data: OptionsResponse }>('/transmisi/options')).data.data,
    enabled: open,
    staleTime: 5 * 60 * 1000,
  });
  const [nama, setNama] = useState('');
  const [kodeAset, setKodeAset] = useState('');
  const [jenisJalur, setJenisJalur] = useState<TransmissionType>('SUTET');
  const [giAsalId, setGiAsalId] = useState('');
  const [giTujuanId, setGiTujuanId] = useState('');
  const [waypoints, setWaypoints] = useState<TransmisiPoint[]>([]);
  const [routeCoordinates, setRouteCoordinates] = useState<TransmisiPoint[]>([]);
  const [routeDistanceKm, setRouteDistanceKm] = useState<number | null>(null);
  const [routeSource, setRouteSource] = useState<TransmissionRouteSource | null>(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const preserveRouteKey = useRef<string | null>(null);
  const [sumber, setSumber] = useState('Data PLN UID Aceh');
  const [tanggal, setTanggal] = useState(today);

  useEffect(() => {
    if (!open) return;
    setNama(record?.namaAtauIdentitas ?? '');
    setKodeAset(record?.kodeAset ?? '');
    setJenisJalur(record?.jenisJalur ?? 'SUTET');
    setGiAsalId(record?.giAsalId ? String(record.giAsalId) : '');
    setGiTujuanId(record?.giTujuanId ? String(record.giTujuanId) : '');
    setWaypoints(record?.geometri.waypoints ?? []);
    const savedCoordinates = record?.geometri.coordinates ?? [];
    const savedRouteSource = record?.geometri.routeSource;
    const hasSavedRoute =
      (savedRouteSource === 'STRAIGHT' && savedCoordinates.length >= 2) ||
      (savedRouteSource === 'GEOGRAPHIC' && savedCoordinates.length >= 2) ||
      (savedRouteSource === 'OSRM' && savedCoordinates.length >= 3);
    preserveRouteKey.current = hasSavedRoute
      ? JSON.stringify([
          record?.giAsalId ? String(record.giAsalId) : '',
          record?.giTujuanId ? String(record.giTujuanId) : '',
          record?.geometri.waypoints ?? [],
        ])
      : null;
    setRouteCoordinates(savedCoordinates.map(([lng, lat]) => ({ lat, lng })));
    setRouteSource(hasSavedRoute ? savedRouteSource! : null);
    setRouteDistanceKm(record?.panjangJalur ?? null);
    setSumber(record?.sumber.namaSumber ?? 'Data PLN UID Aceh');
    setTanggal(record?.sumber.tanggalData.slice(0, 10) ?? today());
  }, [open, record]);

  const items = optionsQuery.data?.garduInduk ?? [];
  const transmissionTypes = optionsQuery.data?.jenisJalur ?? EMPTY_TRANSMISSION_TYPES;
  const activeGiCount = items.length;
  const origin = items.find((item) => String(item.id) === giAsalId) ?? null;
  const destination = items.find((item) => String(item.id) === giTujuanId) ?? null;
  const endpointsReady = hasValidCoordinates(origin) && hasValidCoordinates(destination);
  const routeRequestKey = JSON.stringify([giAsalId, giTujuanId, waypoints]);

  useEffect(() => {
    if (!open || !endpointsReady || giAsalId === giTujuanId || !origin || !destination) {
      setRouteCoordinates([]);
      setRouteDistanceKm(null);
      setRouteSource(null);
      setRouteError(null);
      setRouteLoading(false);
      return;
    }
    if (preserveRouteKey.current === routeRequestKey) {
      preserveRouteKey.current = null;
      return;
    }

    const abortController = new AbortController();
    const requestRoute = async () => {
      setRouteLoading(true);
      setRouteError(null);
      try {
        const response = await axiosClient.post<{
          data: {
            coordinates: [number, number][];
            distanceKm: number | null;
            source: TransmissionRouteSource;
          };
        }>(
          '/transmisi/route-preview',
          {
            origin: { lat: origin.latitude, lng: origin.longitude },
            destination: { lat: destination.latitude, lng: destination.longitude },
            waypoints,
          },
          { signal: abortController.signal }
        );
        const coordinates = response.data.data.coordinates;
        const source = response.data.data.source;
        if (coordinates.length < (source === 'OSRM' ? 3 : 2)) {
          setRouteCoordinates([]);
          setRouteSource(null);
          setRouteError('Geometri rute yang diterima tidak lengkap. Jalur tidak dapat disimpan.');
          return;
        }
        setRouteCoordinates(coordinates.map(([lng, lat]) => ({ lat, lng })));
        setRouteSource(source);
        setRouteDistanceKm(response.data.data.distanceKm);
      } catch (error) {
        if (abortController.signal.aborted) return;
        setRouteCoordinates([]);
        setRouteDistanceKm(null);
        setRouteSource(null);
        setRouteError(
          error instanceof AxiosError
            ? (typeof error.response?.data === 'object' &&
              error.response.data !== null &&
              'message' in error.response.data &&
              typeof error.response.data.message === 'string'
                ? error.response.data.message
                : error.message) || 'Routing jalan tidak tersedia. Coba lagi atau ubah waypoint.'
            : 'Routing jalan tidak tersedia. Coba lagi atau tambahkan waypoint manual.'
        );
      } finally {
        if (!abortController.signal.aborted) setRouteLoading(false);
      }
    };

    setRouteCoordinates([]);
    setRouteDistanceKm(null);
    setRouteSource(null);
    setRouteLoading(true);
    const timeout = window.setTimeout(requestRoute, 300);
    return () => {
      window.clearTimeout(timeout);
      abortController.abort();
    };
  }, [destination, endpointsReady, giAsalId, giTujuanId, open, origin, routeRequestKey, waypoints]);
  const selectedType = useMemo(
    () => transmissionTypes.find((item) => item.value === jenisJalur) ?? null,
    [jenisJalur, transmissionTypes]
  );

  useEffect(() => {
    if (!open || !transmissionTypes.length) return;
    if (!transmissionTypes.some((item) => item.value === jenisJalur)) {
      setJenisJalur(transmissionTypes[0].value);
    }
  }, [jenisJalur, open, transmissionTypes]);

  const saveMutation = useMutation({
    mutationFn: async (payload: FormPayload) =>
      record
        ? axiosClient.patch(`/transmisi/${record.id}`, payload)
        : axiosClient.post('/transmisi', payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['transmisi'] });
      toast.success(
        record ? 'Jalur transmisi berhasil diperbarui.' : 'Jalur transmisi berhasil ditambahkan.'
      );
      onOpenChange(false);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Jalur transmisi gagal disimpan.');
    },
  });

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeGiCount < 2) {
      toast.error('Minimal harus tersedia dua Gardu Induk berstatus Beroperasi.');
      return;
    }
    if (!giAsalId || !giTujuanId) {
      toast.error('Pilih Gardu Induk asal dan tujuan.');
      return;
    }
    if (giAsalId === giTujuanId) {
      toast.error('Gardu Induk asal dan tujuan harus berbeda.');
      return;
    }
    if (!endpointsReady) {
      toast.error('Pastikan koordinat Gardu Induk asal dan tujuan tersedia dan valid.');
      return;
    }
    if (!selectedType) {
      toast.error('Tipe jaringan belum tersedia. Periksa kategori tegangan aktif.');
      return;
    }
    if (
      routeLoading ||
      !routeSource ||
      routeCoordinates.length < (routeSource === 'OSRM' ? 3 : 2)
    ) {
      toast.error(routeError ?? 'Tunggu sampai geometri jalur berhasil ditentukan.');
      return;
    }

    saveMutation.mutate({
      namaAtauIdentitas: nama.trim(),
      kodeAset: kodeAset.trim() || null,
      jenisJalur,
      giAsalId: Number(giAsalId),
      giTujuanId: Number(giTujuanId),
      titikAntara: waypoints,
      ruteKoordinat: routeCoordinates.map((point) => [point.lng, point.lat]),
      sumberRute: routeSource,
      sumberData: { namaSumber: sumber, tanggalData: tanggal },
    });
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        if (!saveMutation.isPending) onOpenChange(value);
      }}
    >
      <DialogContent
        className="flex h-[90dvh] max-h-[90dvh] flex-col gap-0 overflow-hidden p-0"
        style={{ width: 'calc(100vw - 2rem)', maxWidth: '1000px' }}
      >
        <DialogHeader className="shrink-0 border-b border-border px-5 py-4 pr-12 text-left sm:px-6">
          <DialogTitle className="text-lg font-bold sm:text-xl">
            {record ? 'Ubah Jalur Transmisi' : 'Tambah Jalur Transmisi'}
          </DialogTitle>
          <DialogDescription>
            Hubungkan dua Gardu Induk. Titik awal dan akhir mengikuti koordinat GI yang dipilih.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-y-contain px-4 py-4 sm:px-6 sm:py-5">
            <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Informasi jalur</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Masukkan identitas jalur dan pilih jenis jaringan yang tersedia.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium text-card-foreground sm:col-span-2">
                  Nama / Identitas Jalur <span className="text-destructive">*</span>
                  <Input
                    value={nama}
                    onChange={(event) => setNama(event.target.value)}
                    minLength={2}
                    maxLength={180}
                    placeholder="Contoh: GI Arun – GI Pangkalan Brandan"
                    required
                  />
                </label>
                <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                  Kode Aset <span className="font-normal text-muted-foreground">(Opsional)</span>
                  <Input
                    value={kodeAset}
                    onChange={(event) => setKodeAset(event.target.value)}
                    maxLength={60}
                    placeholder="Kode aset transmisi"
                  />
                </label>
                <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                  Tipe Jaringan <span className="text-destructive">*</span>
                  <select
                    className={selectClass}
                    value={selectedType?.value ?? ''}
                    onChange={(event) => setJenisJalur(event.target.value as TransmissionType)}
                    required
                    disabled={!transmissionTypes.length}
                  >
                    <option value="" disabled>
                      Pilih tipe jaringan
                    </option>
                    {transmissionTypes.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label} · {item.voltage}
                      </option>
                    ))}
                  </select>
                  <span className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3 py-2">
                    <span className="flex w-11 shrink-0 flex-col gap-1">
                      <span
                        className="h-[3px] rounded-full"
                        style={{
                          backgroundColor: selectedType
                            ? getTransmissionStyle(selectedType.value).lineColor
                            : 'var(--muted-foreground)',
                        }}
                      />
                      <span
                        className="h-[3px] rounded-full"
                        style={{
                          backgroundColor: selectedType
                            ? getTransmissionStyle(selectedType.value).lineColor
                            : 'var(--muted-foreground)',
                        }}
                      />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Preview dua garis sejajar · {selectedType?.voltage ?? 'Pilih tipe jaringan'}
                    </span>
                  </span>
                </label>
              </div>
            </section>

            <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
              <div>
                <h3 className="text-sm font-bold text-card-foreground">Titik Gardu Induk</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Koordinat endpoint diambil otomatis dari Gardu Induk berstatus Beroperasi.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                  Gardu Induk Asal <span className="text-destructive">*</span>
                  <select
                    className={selectClass}
                    value={giAsalId}
                    onChange={(event) => setGiAsalId(event.target.value)}
                    required
                    disabled={optionsQuery.isLoading || activeGiCount < 2}
                  >
                    <option value="">Pilih GI asal</option>
                    {items.map((item) => (
                      <option
                        key={item.id}
                        value={item.id}
                        disabled={String(item.id) === giTujuanId}
                      >
                        {item.nama} · {item.kabupatenKota.nama}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                  Gardu Induk Tujuan <span className="text-destructive">*</span>
                  <select
                    className={selectClass}
                    value={giTujuanId}
                    onChange={(event) => setGiTujuanId(event.target.value)}
                    required
                    disabled={optionsQuery.isLoading || activeGiCount < 2}
                  >
                    <option value="">Pilih GI tujuan</option>
                    {items.map((item) => (
                      <option key={item.id} value={item.id} disabled={String(item.id) === giAsalId}>
                        {item.nama} · {item.kabupatenKota.nama}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {optionsQuery.isLoading ? (
                <p className="rounded-lg bg-muted/60 p-3 text-xs text-muted-foreground">
                  Memuat Gardu Induk aktif...
                </p>
              ) : null}
              {optionsQuery.isError ? (
                <p className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-xs text-destructive">
                  Daftar Gardu Induk gagal dimuat. Coba muat ulang halaman.
                </p>
              ) : null}
              {activeGiCount < 2 && !optionsQuery.isLoading && !optionsQuery.isError ? (
                <p className="rounded-lg border border-warning/30 bg-warning/15 p-3 text-xs text-warning-foreground">
                  Minimal harus tersedia dua Gardu Induk berstatus Beroperasi sebelum jalur dapat
                  dibuat.
                </p>
              ) : null}
              {giAsalId && giTujuanId && giAsalId === giTujuanId ? (
                <p className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-xs text-destructive">
                  Gardu Induk asal dan tujuan tidak boleh sama.
                </p>
              ) : null}
              {giAsalId && giTujuanId && !endpointsReady ? (
                <p className="rounded-lg border border-warning/30 bg-warning/15 p-3 text-xs text-warning-foreground">
                  Salah satu Gardu Induk belum memiliki koordinat yang valid.
                </p>
              ) : null}
            </section>

            <section className="overflow-hidden rounded-xl border border-border">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-secondary/50 px-4 py-3">
                <div className="flex items-start gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-info/20 text-info-foreground">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-card-foreground">
                      Rute dan titik belokan
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {endpointsReady
                        ? 'Rute estimasi mengikuti jaringan jalan OpenStreetMap. Klik peta untuk mengatur waypoint rute.'
                        : 'Pilih GI asal dan tujuan untuk menampilkan endpoint di peta.'}
                    </p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={!waypoints.length}
                  onClick={() => setWaypoints((current) => current.slice(0, -1))}
                >
                  <Undo2 className="size-4" />
                  Urungkan titik terakhir
                </Button>
              </div>
              {routeLoading ? (
                <p className="border-t border-border bg-info/10 px-4 py-2 text-xs text-info-foreground">
                  Menghitung rute estimasi melalui jaringan jalan...
                </p>
              ) : routeError ? (
                <p
                  role="alert"
                  className="border-t border-destructive/20 bg-destructive/10 px-4 py-2 text-xs text-destructive"
                >
                  {routeError}
                </p>
              ) : routeSource === 'STRAIGHT' && routeCoordinates.length >= 2 ? (
                <p className="border-t border-border bg-warning/15 px-4 py-2 text-xs text-warning-foreground">
                  Garis lurus berada di daratan dan tidak memerlukan routing otomatis. Jalur tetap
                  estimasi sampai diverifikasi dengan data resmi PLN.
                </p>
              ) : routeSource === 'GEOGRAPHIC' && routeCoordinates.length >= 2 ? (
                <p className="border-t border-border bg-warning/15 px-4 py-2 text-xs text-warning-foreground">
                  Rute daratan geografis estimasi: {routeCoordinates.length.toLocaleString('id-ID')}{' '}
                  titik
                  {routeDistanceKm !== null
                    ? ` · ${routeDistanceKm.toLocaleString('id-ID')} km`
                    : ''}
                  . Jalur perlu diverifikasi dengan data resmi PLN.
                </p>
              ) : routeSource === 'OSRM' && routeCoordinates.length >= 3 ? (
                <p className="border-t border-border bg-warning/15 px-4 py-2 text-xs text-warning-foreground">
                  Geometri jalan lama (estimasi): {routeCoordinates.length.toLocaleString('id-ID')}{' '}
                  titik
                  {routeDistanceKm !== null
                    ? ` · ${routeDistanceKm.toLocaleString('id-ID')} km`
                    : ''}
                  . Jalur perlu diverifikasi dengan data resmi PLN.
                </p>
              ) : null}
              <div className="h-[320px] sm:h-[380px]">
                <TransmisiRouteMap
                  origin={
                    hasValidCoordinates(origin)
                      ? { lat: origin.latitude, lng: origin.longitude }
                      : null
                  }
                  destination={
                    hasValidCoordinates(destination)
                      ? { lat: destination.latitude, lng: destination.longitude }
                      : null
                  }
                  waypoints={waypoints}
                  routeCoordinates={routeCoordinates}
                  type={selectedType?.value ?? jenisJalur}
                  onAddPoint={
                    endpointsReady
                      ? (point) => setWaypoints((current) => [...current, point])
                      : null
                  }
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-2 text-xs text-muted-foreground">
                <span>{waypoints.length} titik belokan</span>
                {endpointsReady ? (
                  <span className="flex min-w-0 items-center gap-1 truncate">
                    {origin?.nama} <ArrowDown className="size-3 shrink-0" /> {destination?.nama}
                  </span>
                ) : null}
              </div>
            </section>
          </div>

          <DialogFooter className="shrink-0 border-t border-border bg-card px-4 py-3 sm:px-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={saveMutation.isPending}
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={
                saveMutation.isPending ||
                optionsQuery.isLoading ||
                optionsQuery.isError ||
                routeLoading ||
                !routeSource ||
                routeCoordinates.length < (routeSource === 'OSRM' ? 3 : 2) ||
                activeGiCount < 2 ||
                !endpointsReady ||
                !selectedType
              }
            >
              {saveMutation.isPending
                ? 'Menyimpan...'
                : record
                  ? 'Simpan Perubahan'
                  : 'Simpan Jalur'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
