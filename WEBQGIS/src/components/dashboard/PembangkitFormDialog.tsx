'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input } from '@/components/atoms';
import { getPembangkitSymbolClass } from '@/configs/pembangkit.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { PembangkitInput, PembangkitOptions, PembangkitRecord } from '@/types/api/pembangkit';

const LocationMap = dynamic(() => import('./GarduIndukLocationMap'), {
  ssr: false,
  loading: () => <div className="grid h-56 place-items-center bg-muted text-xs text-muted-foreground">Memuat peta...</div>,
});

type FormState = {
  nama: string;
  kodeAset: string;
  jenisId: string;
  kabupatenKotaId: string;
  keteranganLokasi: string;
  latitude: string;
  longitude: string;
  operator: string;
  kelompokSimbol: string;
  teganganId: string;
  kapasitasTerpasang: string;
  tahunOperasi: string;
  namaSumber: string;
  tanggalData: string;
};

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

const emptyForm = (point?: { lat: number; lng: number } | null): FormState => ({
  nama: '',
  kodeAset: '',
  jenisId: '',
  kabupatenKotaId: '',
  keteranganLokasi: '',
  latitude: point ? String(point.lat) : '',
  longitude: point ? String(point.lng) : '',
  operator: '',
  kelompokSimbol: '',
  teganganId: '',
  kapasitasTerpasang: '',
  tahunOperasi: '',
  namaSumber: '',
  tanggalData: today(),
});

const fieldClass = 'border-input bg-background text-foreground placeholder:text-muted-foreground focus-visible:ring-ring/50 w-full rounded-md border px-3 py-2 text-sm outline-none focus-visible:ring-[3px]';

function toFormState(record?: PembangkitRecord | null, point?: { lat: number; lng: number } | null): FormState {
  if (!record) return emptyForm(point);
  return {
    nama: record.nama,
    kodeAset: record.kodeAset ?? '',
    jenisId: String(record.jenisId),
    kabupatenKotaId: String(record.kabupatenKotaId),
    keteranganLokasi: record.keteranganLokasi ?? '',
    latitude: String(record.latitude),
    longitude: String(record.longitude),
    operator: record.operator ?? '',
    kelompokSimbol: record.kelompokSimbol ?? '',
    teganganId: record.teganganId === null ? '' : String(record.teganganId),
    kapasitasTerpasang: record.kapasitasTerpasang === null ? '' : String(record.kapasitasTerpasang),
    tahunOperasi: record.tahunOperasi === null ? '' : String(record.tahunOperasi),
    namaSumber: record.sumber.namaSumber,
    tanggalData: record.sumber.tanggalData,
  };
}

export function PembangkitFormDialog({
  open,
  onOpenChange,
  record,
  recordId,
  initialPoint,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record?: PembangkitRecord | null;
  recordId?: number | null;
  initialPoint?: { lat: number; lng: number } | null;
}) {
  const queryClient = useQueryClient();
  const recordQuery = useQuery({
    queryKey: ['pembangkit', 'detail', recordId],
    queryFn: async () => (await axiosClient.get<{ data: { item: PembangkitRecord } }>(`/pembangkit/${recordId}`)).data.data.item,
    enabled: open && recordId !== undefined && recordId !== null && !record,
  });
  const activeRecord = record ?? recordQuery.data ?? null;
  const [form, setForm] = useState<FormState>(() => toFormState(record, initialPoint));
  const [focusSequence, setFocusSequence] = useState(0);
  const optionsQuery = useQuery({
    queryKey: ['pembangkit', 'options'],
    queryFn: async () => (await axiosClient.get<{ data: PembangkitOptions }>('/pembangkit/options')).data.data,
    enabled: open,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (!open) return;
    setForm(toFormState(activeRecord, initialPoint));
    setFocusSequence((current) => current + 1);
  }, [activeRecord, initialPoint, open]);

  const point = useMemo((): [number, number] | null => {
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (!form.latitude || !form.longitude || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
    return [latitude, longitude];
  }, [form.latitude, form.longitude]);
  const defaultStatusId = optionsQuery.data?.status.find((item) => item.nama === 'Beroperasi')?.id;
  const resolvedStatusId = activeRecord?.statusId ?? defaultStatusId;

  const mutation = useMutation({
    mutationFn: async (payload: PembangkitInput) => {
      if (activeRecord) return axiosClient.patch(`/pembangkit/${activeRecord.id}`, payload);
      return axiosClient.post('/pembangkit', payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pembangkit'] });
      await queryClient.invalidateQueries({ queryKey: ['transmisi'] });
      toast.success(activeRecord ? 'Pembangkit berhasil diperbarui.' : 'Pembangkit berhasil ditambahkan.');
      onOpenChange(false);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Data pembangkit gagal disimpan.');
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
    const payload: PembangkitInput = {
      nama: form.nama,
      kodeAset: form.kodeAset.trim() || null,
      jenisId: Number(form.jenisId),
      kabupatenKotaId: Number(form.kabupatenKotaId),
      keteranganLokasi: form.keteranganLokasi.trim() || null,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
      operator: form.operator,
      kelompokSimbol: form.kelompokSimbol as PembangkitInput['kelompokSimbol'],
      teganganId: form.teganganId ? Number(form.teganganId) : null,
      kapasitasTerpasang: Number(form.kapasitasTerpasang),
      tahunOperasi: form.tahunOperasi ? Number(form.tahunOperasi) : null,
      kapasitasRencana: activeRecord?.kapasitasRencana ?? null,
      targetCod: activeRecord?.targetCod ?? null,
      progressPembangunan: activeRecord?.progressPembangunan ?? null,
      statusRencana: activeRecord?.statusRencana ?? null,
      statusId: resolvedStatusId ?? 0,
      sumberData: { namaSumber: form.namaSumber, tanggalData: form.tanggalData },
    };
    mutation.mutate(payload);
  }

  const options = optionsQuery.data;
  const markerType = getPembangkitSymbolClass(form.kelompokSimbol);
  const waitingForRecord = recordId !== undefined && recordId !== null && !record && recordQuery.isLoading;

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => { if (!mutation.isPending) onOpenChange(nextOpen); }}>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{activeRecord || recordId ? 'Ubah Pembangkit' : 'Tambah Pembangkit'}</DialogTitle>
          <DialogDescription>Isi data unit pembangkit dan tentukan lokasinya. Klik peta atau geser pin untuk mengatur koordinat.</DialogDescription>
        </DialogHeader>

        {waitingForRecord ? <div className="py-8 text-center text-sm text-muted-foreground">Memuat data pembangkit...</div> : null}
        {recordQuery.isError || optionsQuery.isError ? <div className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive">Pilihan formulir gagal dimuat. Muat ulang halaman dan coba kembali.</div> : null}

        {!waitingForRecord && !recordQuery.isError ? (
          <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="grid content-start gap-3 sm:grid-cols-2">
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
                Nama pembangkit <span className="text-destructive">*</span>
                <Input value={form.nama} onChange={(event) => changeField('nama', event.target.value)} maxLength={150} required placeholder="Nama pembangkit" />
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Jenis pembangkit <span className="text-destructive">*</span>
                <select value={form.jenisId} onChange={(event) => changeField('jenisId', event.target.value)} className={fieldClass} required>
                  <option value="">Pilih jenis</option>
                  {options?.jenis.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Kabupaten/kota <span className="text-destructive">*</span>
                <select value={form.kabupatenKotaId} onChange={(event) => changeField('kabupatenKotaId', event.target.value)} className={fieldClass} required>
                  <option value="">Pilih kabupaten/kota</option>
                  {options?.kabupatenKota.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Pemilik/operator <span className="text-destructive">*</span>
                <Input value={form.operator} onChange={(event) => changeField('operator', event.target.value)} maxLength={150} required placeholder="Nama pemilik atau operator" />
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Kelompok simbol <span className="text-destructive">*</span>
                <select value={form.kelompokSimbol} onChange={(event) => changeField('kelompokSimbol', event.target.value)} className={fieldClass} required>
                  <option value="">Pilih kelompok simbol</option>
                  {options?.kelompokSimbol.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Kapasitas daya (MW) <span className="text-destructive">*</span>
                <Input type="number" min="0" step="0.01" value={form.kapasitasTerpasang} onChange={(event) => changeField('kapasitasTerpasang', event.target.value)} required />
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Tegangan jaringan
                <select value={form.teganganId} onChange={(event) => changeField('teganganId', event.target.value)} className={fieldClass}>
                  <option value="">Belum tersedia</option>
                  {options?.tegangan.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
                </select>
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Tahun mulai beroperasi
                <Input type="number" min="1800" max="2200" step="1" value={form.tahunOperasi} onChange={(event) => changeField('tahunOperasi', event.target.value)} placeholder="Opsional" />
              </label>
              <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                Kode aset <span className="font-normal text-muted-foreground">(opsional)</span>
                <Input value={form.kodeAset} onChange={(event) => changeField('kodeAset', event.target.value)} maxLength={60} placeholder="Kode aset" />
              </label>

              <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">
                Keterangan lokasi <span className="font-normal text-muted-foreground">(opsional)</span>
                <textarea value={form.keteranganLokasi} onChange={(event) => changeField('keteranganLokasi', event.target.value)} maxLength={5000} rows={2} className={fieldClass} placeholder="Petunjuk atau catatan lokasi" />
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
              <div className="h-56 overflow-hidden rounded-xl border border-border bg-muted sm:h-72">
                <LocationMap point={point} onChange={handleMapChange} focusSequence={focusSequence} markerType={markerType} />
              </div>
              <p className="text-[10px] text-muted-foreground">Klik peta, geser pin, atau isi koordinat di bawah.</p>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                  Latitude <span className="text-destructive">*</span>
                  <Input type="number" min="-90" max="90" step="any" value={form.latitude} onChange={(event) => changeField('latitude', event.target.value)} onBlur={() => setFocusSequence((current) => current + 1)} required />
                </label>
                <label className="space-y-1.5 text-xs font-semibold text-card-foreground">
                  Longitude <span className="text-destructive">*</span>
                  <Input type="number" min="-180" max="180" step="any" value={form.longitude} onChange={(event) => changeField('longitude', event.target.value)} onBlur={() => setFocusSequence((current) => current + 1)} required />
                </label>
              </div>
            </div>

            <DialogFooter className="lg:col-span-2">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={mutation.isPending}>Batal</Button>
              <Button type="submit" disabled={mutation.isPending || optionsQuery.isError || !options || resolvedStatusId === undefined}>
                {mutation.isPending ? 'Menyimpan...' : activeRecord ? 'Simpan perubahan' : 'Simpan Pembangkit'}
              </Button>
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
