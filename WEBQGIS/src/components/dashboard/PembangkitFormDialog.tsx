'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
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
import { dashboardFormControlClass } from '@/components/dashboard/DashboardUi';
import { MapSymbolPreview, type MapSymbolName } from '@/components/dashboard/MapSymbol';
import { getPembangkitSymbolClass, PEMBANGKIT_SYMBOL_GROUPS } from '@/configs/pembangkit.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { PembangkitInput, PembangkitRecord } from '@/types/api/pembangkit';

const LocationMap = dynamic(() => import('./GarduIndukLocationMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-64 place-items-center bg-muted text-xs text-muted-foreground sm:h-80">
      Memuat peta...
    </div>
  ),
});

type FormState = {
  nama: string;
  kelompokSimbol: string;
  kapasitasTerpasang: string;
  keterangan: string;
  operator: string;
  latitude: string;
  longitude: string;
};

const emptyForm = (point?: { lat: number; lng: number } | null): FormState => ({
  nama: '',
  kelompokSimbol: '',
  kapasitasTerpasang: '',
  keterangan: '',
  operator: '',
  latitude: point ? point.lat.toFixed(7) : '',
  longitude: point ? point.lng.toFixed(7) : '',
});

const fieldClass = dashboardFormControlClass;

function toFormState(record?: PembangkitRecord | null, point?: { lat: number; lng: number } | null): FormState {
  if (!record) return emptyForm(point);
  return {
    nama: record.nama,
    kelompokSimbol: record.kelompokSimbol ?? '',
    kapasitasTerpasang:
      record.kapasitasTerpasang === null ? '' : String(record.kapasitasTerpasang),
    keterangan: record.keteranganLokasi ?? '',
    operator: record.operator ?? '',
    latitude: String(record.latitude),
    longitude: String(record.longitude),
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
    queryFn: async () =>
      (await axiosClient.get<{ data: { item: PembangkitRecord } }>(`/pembangkit/${recordId}`)).data.data.item,
    enabled: open && recordId !== undefined && recordId !== null && !record,
  });
  const activeRecord = record ?? recordQuery.data ?? null;
  const [form, setForm] = useState<FormState>(() => toFormState(record, initialPoint));
  const [focusSequence, setFocusSequence] = useState(0);

  useEffect(() => {
    if (!open) return;
    setForm(toFormState(activeRecord, initialPoint));
    setFocusSequence((current) => current + 1);
  }, [activeRecord, initialPoint, open]);

  const point = useMemo((): [number, number] | null => {
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (!form.latitude || !form.longitude || !Number.isFinite(latitude) || !Number.isFinite(longitude))
      return null;
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
    return [latitude, longitude];
  }, [form.latitude, form.longitude]);

  const mutation = useMutation({
    mutationFn: async (payload: PembangkitInput) => {
      if (activeRecord) return axiosClient.patch(`/pembangkit/${activeRecord.id}`, payload);
      return axiosClient.post('/pembangkit', payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pembangkit'] });
      toast.success(
        activeRecord ? 'Pembangkit berhasil diperbarui.' : 'Pembangkit berhasil ditambahkan.'
      );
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
    setForm((current) => ({
      ...current,
      latitude: latitude.toFixed(7),
      longitude: longitude.toFixed(7),
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload: PembangkitInput = {
      nama: form.nama.trim(),
      kelompokSimbol: form.kelompokSimbol as PembangkitInput['kelompokSimbol'],
      kapasitasTerpasang: form.kapasitasTerpasang ? Number(form.kapasitasTerpasang) : null,
      keterangan: form.keterangan.trim() || null,
      operator: form.operator.trim() || null,
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
    };
    mutation.mutate(payload);
  }

  const markerType = form.kelompokSimbol
    ? getPembangkitSymbolClass(form.kelompokSimbol)
    : 'pembangkit';
  const waitingForRecord = recordId !== undefined && recordId !== null && !record && recordQuery.isLoading;

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!mutation.isPending) onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        className="max-h-[92dvh] overflow-y-auto"
        style={{ width: 'calc(100vw - 2rem)', maxWidth: '1000px' }}
      >
        <DialogHeader>
          <DialogTitle>{activeRecord || recordId ? 'Ubah Pembangkit' : 'Tambah Pembangkit'}</DialogTitle>
          <DialogDescription>
            Isi data inventaris yang tersedia dan tentukan titik pembangkit pada peta.
          </DialogDescription>
        </DialogHeader>

        {waitingForRecord ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            Memuat data pembangkit...
          </div>
        ) : null}
        {recordQuery.isError ? (
          <div className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive">
            Data pembangkit gagal dimuat. Muat ulang halaman dan coba kembali.
          </div>
        ) : null}

        {!waitingForRecord && !recordQuery.isError ? (
          <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)]">
            <div className="grid content-start gap-4 sm:grid-cols-2">
              <label className="space-y-1.5 text-sm font-medium text-card-foreground sm:col-span-2">
                Nama Pembangkit <span className="text-destructive">*</span>
                <Input
                  value={form.nama}
                  onChange={(event) => changeField('nama', event.target.value)}
                  minLength={2}
                  maxLength={150}
                  required
                  placeholder="Masukkan nama pembangkit"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-card-foreground sm:col-span-2">
                Kelompok Simbol <span className="text-destructive">*</span>
                <select
                  value={form.kelompokSimbol}
                  onChange={(event) => changeField('kelompokSimbol', event.target.value)}
                  className={fieldClass}
                  required
                >
                  <option value="">Pilih kelompok pembangkit</option>
                  {PEMBANGKIT_SYMBOL_GROUPS.map((group) => (
                    <option key={group.value} value={group.value}>
                      {group.label}
                    </option>
                  ))}
                </select>
                <span className="flex min-h-12 items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3 py-2">
                  {form.kelompokSimbol ? (
                    <MapSymbolPreview symbol={markerType as MapSymbolName} />
                  ) : (
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">?</span>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {PEMBANGKIT_SYMBOL_GROUPS.find((group) => group.value === form.kelompokSimbol)?.label ??
                      'Simbol peta akan mengikuti kelompok yang dipilih'}
                  </span>
                </span>
              </label>

              <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                Daya Mampu <span className="font-normal text-muted-foreground">(MW, opsional)</span>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.kapasitasTerpasang}
                  onChange={(event) => changeField('kapasitasTerpasang', event.target.value)}
                  placeholder="Kosongkan jika belum tersedia"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-card-foreground">
                Pemilik / Operator <span className="font-normal text-muted-foreground">(opsional)</span>
                <Input
                  value={form.operator}
                  onChange={(event) => changeField('operator', event.target.value)}
                  maxLength={150}
                  placeholder="Nama pemilik atau operator"
                />
              </label>

              <label className="space-y-1.5 text-sm font-medium text-card-foreground sm:col-span-2">
                Keterangan <span className="font-normal text-muted-foreground">(opsional)</span>
                <textarea
                  value={form.keterangan}
                  onChange={(event) => changeField('keterangan', event.target.value)}
                  maxLength={5000}
                  rows={4}
                  className={fieldClass}
                  placeholder="Tambahkan keterangan inventaris bila tersedia"
                />
              </label>
            </div>

            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-card-foreground">
                    Lokasi Pembangkit <span className="text-destructive">*</span>
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Klik peta atau geser marker untuk menentukan lokasi.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-info/15 px-2.5 py-1 text-[10px] font-medium text-info-foreground">
                  WGS84
                </span>
              </div>
              <div className="h-64 overflow-hidden rounded-xl border border-border bg-muted sm:h-80">
                <LocationMap
                  point={point}
                  onChange={handleMapChange}
                  focusSequence={focusSequence}
                  markerType={markerType}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Koordinat mengikuti posisi marker dan akan disimpan otomatis.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1.5 text-xs font-medium text-card-foreground">
                  Latitude
                  <Input value={form.latitude} readOnly placeholder="Pilih titik di peta" />
                </label>
                <label className="space-y-1.5 text-xs font-medium text-card-foreground">
                  Longitude
                  <Input value={form.longitude} readOnly placeholder="Pilih titik di peta" />
                </label>
              </div>
            </section>

            <DialogFooter className="sm:col-span-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={mutation.isPending}
              >
                Batal
              </Button>
              <Button type="submit" disabled={mutation.isPending || !point}>
                {mutation.isPending
                  ? 'Menyimpan...'
                  : activeRecord
                    ? 'Simpan perubahan'
                    : 'Simpan Pembangkit'}
              </Button>
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
