'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input } from '@/components/atoms';
import { getPembangkitSymbolClass } from '@/configs/pembangkit.config';
import { TRANSMISSION_TYPES, type TransmissionType } from '@/configs/transmisi.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { TransmisiOption, TransmisiPoint, TransmisiRecord } from '@/types/api/transmisi';

const TransmisiRouteMap = dynamic(() => import('./TransmisiRouteMap'), { ssr: false, loading: () => <div className="grid h-full min-h-[300px] animate-pulse place-items-center bg-muted text-xs text-muted-foreground">Memuat peta rute...</div> });
const selectClass = 'border-input bg-background text-foreground focus-visible:ring-ring/50 flex h-10 w-full rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]';

type OptionsResponse = { pembangkit: TransmisiOption[] };
type FormPayload = {
  namaAtauIdentitas: string;
  kodeAset: string | null;
  jenisJalur: TransmissionType;
  pembangkitAsalId: number;
  pembangkitTujuanId: number;
  titikAntara: TransmisiPoint[];
  sumberData: { namaSumber: string; tanggalData: string };
};

function today() { return new Date().toISOString().slice(0, 10); }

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
    queryFn: async () => (await axiosClient.get<{ data: OptionsResponse }>('/transmisi/options')).data.data,
    enabled: open,
    staleTime: 5 * 60 * 1000,
  });
  const [nama, setNama] = useState('');
  const [kodeAset, setKodeAset] = useState('');
  const [jenisJalur, setJenisJalur] = useState<TransmissionType>('SUTET');
  const [asalId, setAsalId] = useState('');
  const [tujuanId, setTujuanId] = useState('');
  const [waypoints, setWaypoints] = useState<TransmisiPoint[]>([]);
  const [sumber, setSumber] = useState('Data PLN UID Aceh');
  const [tanggal, setTanggal] = useState(today());

  useEffect(() => {
    if (!open) return;
    setNama(record?.namaAtauIdentitas ?? '');
    setKodeAset(record?.kodeAset ?? '');
    setJenisJalur(record?.jenisJalur ?? 'SUTET');
    setAsalId(record?.pembangkitAsalId ? String(record.pembangkitAsalId) : '');
    setTujuanId(record?.pembangkitTujuanId ? String(record.pembangkitTujuanId) : '');
    setWaypoints(record?.geometri.coordinates.slice(1, -1).map(([lng, lat]) => ({ lat, lng })) ?? []);
    setSumber(record?.sumber.namaSumber ?? 'Data PLN UID Aceh');
    setTanggal(record?.sumber.tanggalData.slice(0, 10) ?? today());
  }, [open, record]);

  const items = optionsQuery.data?.pembangkit ?? [];
  const origin = items.find((item) => String(item.id) === asalId) ?? null;
  const destination = items.find((item) => String(item.id) === tujuanId) ?? null;

  const saveMutation = useMutation({
    mutationFn: async (payload: FormPayload) => record
      ? axiosClient.patch(`/transmisi/${record.id}`, payload)
      : axiosClient.post('/transmisi', payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['transmisi'] });
      toast.success(record ? 'Jalur transmisi berhasil diperbarui.' : 'Jalur transmisi berhasil ditambahkan.');
      onOpenChange(false);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Jalur transmisi gagal disimpan.');
    },
  });

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!asalId || !tujuanId || asalId === tujuanId) {
      toast.error('Pilih dua pembangkit yang berbeda sebagai titik awal dan tujuan.');
      return;
    }
    saveMutation.mutate({
      namaAtauIdentitas: nama.trim(),
      kodeAset: kodeAset.trim() || null,
      jenisJalur,
      pembangkitAsalId: Number(asalId),
      pembangkitTujuanId: Number(tujuanId),
      titikAntara: waypoints,
      sumberData: { namaSumber: sumber.trim(), tanggalData: tanggal },
    });
  }

  return (
    <Dialog open={open} onOpenChange={(value) => { if (!saveMutation.isPending) onOpenChange(value); }}>
      <DialogContent className="max-h-[94vh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{record ? 'Ubah Jalur Transmisi' : 'Tambah Jalur Transmisi'}</DialogTitle>
          <DialogDescription>Pilih dua pembangkit yang sudah terdaftar, lalu klik peta untuk menambahkan titik belokan. Jika tanpa titik belokan, jalur dibuat lurus.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Nama / identitas jalur<Input value={nama} onChange={(event) => setNama(event.target.value)} minLength={2} maxLength={180} placeholder="Contoh: SUTET Arun – Pangkalan Brandan" required /></label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Kode aset <span className="font-normal text-muted-foreground">(opsional)</span><Input value={kodeAset} onChange={(event) => setKodeAset(event.target.value)} maxLength={60} placeholder="Kode aset transmisi" /></label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Tipe jaringan<select className={selectClass} value={jenisJalur} onChange={(event) => setJenisJalur(event.target.value as TransmissionType)}>{TRANSMISSION_TYPES.map((item) => <option key={item.value} value={item.value}>{item.label} · {item.voltage}</option>)}</select></label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Pembangkit asal<select className={selectClass} value={asalId} onChange={(event) => setAsalId(event.target.value)} required><option value="">Pilih pembangkit asal</option>{items.map((item) => <option key={item.id} value={item.id} disabled={String(item.id) === tujuanId}>{item.nama} · {item.kabupatenKota.nama}</option>)}</select></label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground sm:col-span-2">Pembangkit tujuan<select className={selectClass} value={tujuanId} onChange={(event) => setTujuanId(event.target.value)} required><option value="">Pilih pembangkit tujuan</option>{items.map((item) => <option key={item.id} value={item.id} disabled={String(item.id) === asalId}>{item.nama} · {item.kabupatenKota.nama}</option>)}</select></label>
          </div>

          {optionsQuery.isError ? <p className="rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-xs text-destructive">Daftar pembangkit gagal dimuat.</p> : null}
          {items.length < 2 && !optionsQuery.isLoading ? <p className="rounded-lg border border-warning/30 bg-warning/15 p-3 text-xs text-warning-foreground">Tambahkan setidaknya dua pembangkit aktif sebelum membuat jalur transmisi.</p> : null}

          <div className="overflow-hidden rounded-xl border border-border">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary/50 px-3 py-2.5">
              <div><p className="text-xs font-bold text-card-foreground">Titik belokan jalur</p><p className="mt-0.5 text-[10px] text-muted-foreground">Klik peta dari titik awal menuju titik tujuan. Titik pembangkit menjadi endpoint otomatis.</p></div>
              <Button type="button" variant="outline" size="sm" disabled={!waypoints.length} onClick={() => setWaypoints((items) => items.slice(0, -1))}>Urungkan titik</Button>
            </div>
            <div className="h-[300px] sm:h-[360px]">
              <TransmisiRouteMap
                origin={origin ? { lat: origin.latitude, lng: origin.longitude } : null}
                destination={destination ? { lat: destination.latitude, lng: destination.longitude } : null}
                originSymbol={origin ? getPembangkitSymbolClass(origin.kelompokSimbol) : null}
                destinationSymbol={destination ? getPembangkitSymbolClass(destination.kelompokSimbol) : null}
                waypoints={waypoints}
                type={jenisJalur}
                onAddPoint={(point) => setWaypoints((items) => [...items, point])}
              />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Sumber data<Input value={sumber} onChange={(event) => setSumber(event.target.value)} maxLength={200} required /></label>
            <label className="space-y-1.5 text-xs font-semibold text-card-foreground">Tanggal data<Input type="date" value={tanggal} onChange={(event) => setTanggal(event.target.value)} required /></label>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={saveMutation.isPending}>Batal</Button>
            <Button type="submit" disabled={saveMutation.isPending || optionsQuery.isLoading || items.length < 2}>{saveMutation.isPending ? 'Menyimpan...' : record ? 'Simpan Perubahan' : 'Simpan Jalur'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
