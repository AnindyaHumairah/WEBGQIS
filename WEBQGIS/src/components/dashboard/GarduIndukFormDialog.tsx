'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input } from '@/components/atoms';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { GarduIndukInput, GarduIndukOptions, GarduIndukRecord } from '@/types/api/gardu-induk';

const GarduIndukLocationMap = dynamic(() => import('./GarduIndukLocationMap'), {
  ssr: false,
  loading: () => <div className="grid h-56 place-items-center bg-muted text-xs text-muted-foreground">Memuat peta...</div>,
});

type FormState = {
  nama: string;
  kodeAset: string;
  kabupatenKotaId: string;
  keteranganLokasi: string;
  latitude: string;
  longitude: string;
  teganganId: string;
  kapasitas: string;
  jumlahTransformator: string;
  statusId: string;
  namaSumber: string;
  tanggalData: string;
};

const emptyForm = (point?: { lat: number; lng: number } | null): FormState => ({
  nama: '',
  kodeAset: '',
  kabupatenKotaId: '',
  keteranganLokasi: '',
  latitude: point ? String(point.lat) : '',
  longitude: point ? String(point.lng) : '',
  teganganId: '',
  kapasitas: '',
  jumlahTransformator: '',
  statusId: '',
  namaSumber: '',
  tanggalData: (() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  })(),
});

const fieldClass = 'border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50 w-full rounded-md border px-3 py-2 text-sm outline-none focus-visible:ring-[3px]';

function toFormState(record?: GarduIndukRecord, point?: { lat: number; lng: number } | null): FormState {
  if (!record) return emptyForm(point);

  return {
    nama: record.nama,
    kodeAset: record.kodeAset ?? '',
    kabupatenKotaId: String(record.kabupatenKotaId),
    keteranganLokasi: record.keteranganLokasi ?? '',
    latitude: String(record.latitude),
    longitude: String(record.longitude),
    teganganId: record.teganganId === null ? '' : String(record.teganganId),
    kapasitas: record.kapasitas === null ? '' : String(record.kapasitas),
    jumlahTransformator: record.jumlahTransformator === null ? '' : String(record.jumlahTransformator),
    statusId: String(record.statusId),
    namaSumber: record.sumber.namaSumber,
    tanggalData: record.sumber.tanggalData,
  };
}

export function GarduIndukFormDialog({
  open,
  onOpenChange,
  record,
  recordId,
  initialPoint,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record?: GarduIndukRecord | null;
  recordId?: number | null;
  initialPoint?: { lat: number; lng: number } | null;
}) {
  const queryClient = useQueryClient();
  const recordQuery = useQuery({
    queryKey: ['gardu-induk', 'detail', recordId],
    queryFn: async () => (await axiosClient.get<{ data: { item: GarduIndukRecord } }>(`/gardu-induk/${recordId}`)).data.data.item,
    enabled: open && recordId !== undefined && recordId !== null && !record,
  });
  const activeRecord = record ?? recordQuery.data ?? null;
  const [form, setForm] = useState<FormState>(() => toFormState(record ?? undefined, initialPoint));
  const [focusSequence, setFocusSequence] = useState(0);
  const optionsQuery = useQuery({
    queryKey: ['gardu-induk', 'options'],
    queryFn: async () => (await axiosClient.get<{ data: GarduIndukOptions }>('/gardu-induk/options')).data.data,
    enabled: open,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (open) {
      setForm(toFormState(activeRecord ?? undefined, initialPoint));
      setFocusSequence((current) => current + 1);
    }
  }, [activeRecord, initialPoint, open]);

  const point = useMemo((): [number, number] | null => {
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (!form.latitude || !form.longitude || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
    return [latitude, longitude];
  }, [form.latitude, form.longitude]);

  const mutation = useMutation({
    mutationFn: async (payload: GarduIndukInput) => {
      if (activeRecord) return axiosClient.patch(`/gardu-induk/${activeRecord.id}`, payload);
      return axiosClient.post('/gardu-induk', payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['gardu-induk'] });
      toast.success(activeRecord ? 'Gardu Induk berhasil diperbarui.' : 'Gardu Induk berhasil ditambahkan.');
      onOpenChange(false);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Data Gardu Induk gagal disimpan.');
    },
  });

  function changeField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleMapChange([latitude, longitude]: [number, number]) {
    setForm((current) => ({ ...current, latitude: latitude.toFixed(7), longitude: longitude.toFixed(7) }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: GarduIndukInput = {
      nama: form.nama,
      kodeAset: form.kodeAset.trim() || null,
      kabupatenKotaId: Number(form.kabupatenKotaId),
      keteranganLokasi: form.keteranganLokasi.trim() || null,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      teganganId: form.teganganId ? Number(form.teganganId) : null,
      kapasitas: form.kapasitas ? Number(form.kapasitas) : null,
      jumlahTransformator: form.jumlahTransformator ? Number(form.jumlahTransformator) : null,
      statusId: Number(form.statusId),
      sumberData: { namaSumber: form.namaSumber, tanggalData: form.tanggalData },
    };

    mutation.mutate(payload);
  }

  const options = optionsQuery.data;

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!mutation.isPending) onOpenChange(nextOpen); }}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{recordId || activeRecord ? 'Ubah Gardu Induk' : 'Tambah Gardu Induk'}</DialogTitle>
          <DialogDescription>
            Isi atribut GI dan tentukan lokasinya di peta. Klik peta atau geser penanda untuk mengatur koordinat.
          </DialogDescription>
        </DialogHeader>

        {recordId && recordQuery.isLoading ? <div className="py-8 text-center text-sm text-muted-foreground">Memuat data Gardu Induk...</div> : null}

        {recordQuery.isError || optionsQuery.isError ? (
          <div className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive">Pilihan formulir gagal dimuat. Muat ulang halaman dan coba kembali.</div>
        ) : null}

        {!(recordId && recordQuery.isLoading) && !recordQuery.isError ? <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="grid content-start gap-3 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
              Nama Gardu Induk <span className="text-destructive">*</span>
              <Input value={form.nama} onChange={(event) => changeField('nama', event.target.value)} maxLength={150} required placeholder="Nama Gardu Induk" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Kode aset
              <Input value={form.kodeAset} onChange={(event) => changeField('kodeAset', event.target.value)} maxLength={60} placeholder="Opsional" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Kabupaten/kota <span className="text-destructive">*</span>
              <select value={form.kabupatenKotaId} onChange={(event) => changeField('kabupatenKotaId', event.target.value)} className={fieldClass} required>
                <option value="">Pilih kabupaten/kota</option>
                {options?.kabupatenKota.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Tegangan operasi
              <select value={form.teganganId} onChange={(event) => changeField('teganganId', event.target.value)} className={fieldClass}>
                <option value="">Belum ditentukan</option>
                {options?.tegangan.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Status <span className="text-destructive">*</span>
              <select value={form.statusId} onChange={(event) => changeField('statusId', event.target.value)} className={fieldClass} required>
                <option value="">Pilih status</option>
                {options?.status.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Kapasitas
              <Input type="number" min="0" step="0.01" value={form.kapasitas} onChange={(event) => changeField('kapasitas', event.target.value)} placeholder="Opsional" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
              Jumlah transformator
              <Input type="number" min="0" step="1" value={form.jumlahTransformator} onChange={(event) => changeField('jumlahTransformator', event.target.value)} placeholder="Opsional" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
              Keterangan lokasi
              <textarea value={form.keteranganLokasi} onChange={(event) => changeField('keteranganLokasi', event.target.value)} maxLength={5000} rows={3} className={fieldClass} placeholder="Petunjuk atau catatan lokasi" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
              Sumber data <span className="text-destructive">*</span>
              <Input value={form.namaSumber} onChange={(event) => changeField('namaSumber', event.target.value)} maxLength={200} required placeholder="Contoh: Data PLN UID Aceh" />
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
              Tanggal data <span className="text-destructive">*</span>
              <Input type="date" value={form.tanggalData} onChange={(event) => changeField('tanggalData', event.target.value)} required />
            </label>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-card-foreground">Titik koordinat <span className="text-destructive">*</span></span>
              <span className="text-[10px] text-muted-foreground">WGS84</span>
            </div>
            <div className="h-56 overflow-hidden rounded-xl border border-border bg-muted sm:h-64">
              <GarduIndukLocationMap point={point} onChange={handleMapChange} focusSequence={focusSequence} />
            </div>
            <p className="text-[10px] text-muted-foreground">Klik peta, seret pin, atau isi koordinat di bawah ini.</p>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Latitude
                <Input type="number" min="-90" max="90" step="any" value={form.latitude} onChange={(event) => changeField('latitude', event.target.value)} onBlur={() => setFocusSequence((current) => current + 1)} required />
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Longitude
                <Input type="number" min="-180" max="180" step="any" value={form.longitude} onChange={(event) => changeField('longitude', event.target.value)} onBlur={() => setFocusSequence((current) => current + 1)} required />
              </label>
            </div>
          </div>

          <DialogFooter className="lg:col-span-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={mutation.isPending}>Batal</Button>
            <Button type="submit" disabled={mutation.isPending || optionsQuery.isError || !options}>
              {mutation.isPending ? 'Menyimpan...' : activeRecord ? 'Simpan perubahan' : 'Simpan Gardu Induk'}
            </Button>
          </DialogFooter>
        </form> : null}
      </DialogContent>
    </Dialog>
  );
}
