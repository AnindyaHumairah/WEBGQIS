'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Check, ChevronsUpDown, MapPin } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';

import {
  Button,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Input,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/atoms';
import { dashboardFormControlClass } from '@/components/dashboard/DashboardUi';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type {
  GarduIndukDistrictOption,
  GarduIndukInput,
  GarduIndukOptions,
  GarduIndukRecord,
} from '@/types/api/gardu-induk';

const GarduIndukLocationMap = dynamic(() => import('./GarduIndukLocationMap'), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-72 place-items-center bg-muted text-xs text-muted-foreground">
      Memuat peta...
    </div>
  ),
});

type FormState = {
  nama: string;
  up3: string;
  kabupatenKotaId: string;
  keteranganLokasi: string;
  latitude: string;
  longitude: string;
  kapasitas: string;
  bebanMw: string;
};

type MapPoint = { lat: number; lng: number };

const emptyForm = (point?: MapPoint | null): FormState => ({
  nama: '',
  up3: '',
  kabupatenKotaId: '',
  keteranganLokasi: '',
  latitude: point ? String(point.lat) : '',
  longitude: point ? String(point.lng) : '',
  kapasitas: '',
  bebanMw: '',
});

const fieldClass = dashboardFormControlClass;

function toFormState(record?: GarduIndukRecord, point?: MapPoint | null): FormState {
  if (!record) return emptyForm(point);

  return {
    nama: record.nama,
    up3: record.up3 ?? '',
    kabupatenKotaId: String(record.kabupatenKotaId),
    keteranganLokasi: record.keteranganLokasi ?? '',
    latitude: String(record.latitude),
    longitude: String(record.longitude),
    kapasitas: record.kapasitas === null ? '' : String(record.kapasitas),
    bebanMw: record.bebanMw === null ? '' : String(record.bebanMw),
  };
}

function districtLabel(option: GarduIndukDistrictOption) {
  return option.nama.replace(/^(Kabupaten|Kota)\s+/i, '');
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
  initialPoint?: MapPoint | null;
}) {
  const queryClient = useQueryClient();
  const recordQuery = useQuery({
    queryKey: ['gardu-induk', 'detail', recordId],
    queryFn: async () =>
      (await axiosClient.get<{ data: { item: GarduIndukRecord } }>(`/gardu-induk/${recordId}`)).data
        .data.item,
    enabled: open && recordId !== undefined && recordId !== null && !record,
  });
  const activeRecord = record ?? recordQuery.data ?? null;
  const [form, setForm] = useState<FormState>(() => toFormState(record ?? undefined, initialPoint));
  const [focusSequence, setFocusSequence] = useState(0);
  const [districtPickerOpen, setDistrictPickerOpen] = useState(false);
  const optionsQuery = useQuery({
    queryKey: ['gardu-induk', 'options'],
    queryFn: async () =>
      (await axiosClient.get<{ data: GarduIndukOptions }>('/gardu-induk/options')).data.data,
    enabled: open,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (open) {
      setForm(toFormState(activeRecord ?? undefined, initialPoint));
      setDistrictPickerOpen(false);
      setFocusSequence((current) => current + 1);
    }
  }, [activeRecord, initialPoint, open]);

  const point = useMemo((): [number, number] | null => {
    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (
      !form.latitude ||
      !form.longitude ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      return null;
    }
    if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) return null;
    return [latitude, longitude];
  }, [form.latitude, form.longitude]);

  const districtGroups = useMemo(() => {
    const groups = new Map<string, GarduIndukDistrictOption[]>();
    optionsQuery.data?.kabupatenKota.forEach((option) => {
      groups.set(option.provinsi, [...(groups.get(option.provinsi) ?? []), option]);
    });
    return [...groups.entries()];
  }, [optionsQuery.data?.kabupatenKota]);
  const selectedDistrict = optionsQuery.data?.kabupatenKota.find(
    (option) => String(option.id) === form.kabupatenKotaId
  );
  const defaultStatusId = optionsQuery.data?.status.find((item) => item.nama === 'Beroperasi')?.id;
  const mutation = useMutation({
    mutationFn: async (payload: GarduIndukInput) => {
      if (activeRecord) return axiosClient.patch(`/gardu-induk/${activeRecord.id}`, payload);
      return axiosClient.post('/gardu-induk', payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['gardu-induk'] });
      toast.success(
        activeRecord ? 'Gardu Induk berhasil diperbarui.' : 'Gardu Induk berhasil ditambahkan.'
      );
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
    setForm((current) => ({
      ...current,
      latitude: latitude.toFixed(7),
      longitude: longitude.toFixed(7),
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.kabupatenKotaId) {
      toast.error('Pilih kabupaten atau kota lokasi Gardu Induk.');
      return;
    }
    if (!point) {
      toast.error(
        'Tentukan koordinat Gardu Induk pada peta atau isi latitude dan longitude yang valid.'
      );
      return;
    }

    const optionalNumber = (value: string) => (value.trim() === '' ? null : Number(value));
    const kapasitas = optionalNumber(form.kapasitas);
    const bebanMw = optionalNumber(form.bebanMw);
    if (
      [kapasitas, bebanMw].some((value) => value !== null && (!Number.isFinite(value) || value < 0))
    ) {
      toast.error('Kapasitas dan beban harus berupa angka nol atau lebih.');
      return;
    }

    const payload: GarduIndukInput = {
      nama: form.nama.trim(),
      up3: form.up3.trim() || null,
      kabupatenKotaId: Number(form.kabupatenKotaId),
      keteranganLokasi: form.keteranganLokasi.trim() || null,
      latitude: point[0],
      longitude: point[1],
      kapasitas,
      bebanMw,
      statusId: activeRecord?.statusId ?? Number(defaultStatusId),
    };

    mutation.mutate(payload);
  }

  const isLoadingRecord = Boolean(recordId && recordQuery.isLoading);

  return (
    <Dialog
      modal
      open={open}
      onOpenChange={(nextOpen) => {
        if (!mutation.isPending) onOpenChange(nextOpen);
      }}
    >
      <DialogContent
        className="flex h-[90dvh] max-h-[90dvh] flex-col gap-0 overflow-hidden p-0"
        style={{ width: 'calc(100vw - 2rem)', maxWidth: '1000px' }}
      >
        <DialogHeader className="shrink-0 border-b border-border px-4 py-4 pr-12 text-left sm:px-6">
          <DialogTitle className="text-lg font-bold sm:text-xl">
            {recordId || activeRecord ? 'Ubah Gardu Induk' : 'Tambah Gardu Induk'}
          </DialogTitle>
          <DialogDescription>
            Lengkapi informasi yang tersedia dan tentukan lokasi Gardu Induk pada peta.
          </DialogDescription>
        </DialogHeader>

        {isLoadingRecord ? (
          <div className="px-5 py-8 text-center text-sm text-muted-foreground">
            Memuat data Gardu Induk...
          </div>
        ) : null}

        {recordQuery.isError || optionsQuery.isError ? (
          <div className="m-4 rounded-lg border border-destructive/25 bg-destructive/10 p-3 text-sm text-destructive sm:mx-6">
            Pilihan formulir gagal dimuat. Muat ulang halaman dan coba kembali.
          </div>
        ) : null}

        {!isLoadingRecord && !recordQuery.isError ? (
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col overflow-hidden">
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 py-4 sm:px-6 sm:py-5">
              <div className="grid items-start gap-4 min-[1100px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)]">
                <section className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5 min-[1100px]:col-start-1 min-[1100px]:row-start-1">
                  <div>
                    <h3 className="text-sm font-bold text-card-foreground">Informasi umum</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Isi identitas dan wilayah GI yang diketahui.
                    </p>
                  </div>
                  <div className="grid gap-3 min-[1100px]:grid-cols-2">
                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground min-[1100px]:col-span-2">
                      <span>
                        Nama Gardu Induk <span className="text-destructive">*</span>
                      </span>
                      <Input
                        value={form.nama}
                        onChange={(event) => changeField('nama', event.target.value)}
                        maxLength={150}
                        required
                        placeholder="Nama Gardu Induk"
                      />
                    </label>

                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      <span>
                        UP3 <span className="font-normal text-muted-foreground">(Opsional)</span>
                      </span>
                      <Input
                        value={form.up3}
                        onChange={(event) => changeField('up3', event.target.value)}
                        maxLength={120}
                        placeholder="Masukkan jika tersedia"
                      />
                    </label>

                    <div className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      <span className="block">
                        Kabupaten/Kota <span className="text-destructive">*</span>
                      </span>
                      <Popover open={districtPickerOpen} onOpenChange={setDistrictPickerOpen}>
                        <PopoverTrigger asChild>
                          <Button
                            type="button"
                            variant="outline"
                            role="combobox"
                            aria-expanded={districtPickerOpen}
                            aria-label="Pilih Kabupaten atau Kota"
                            className="h-10 w-full min-w-0 justify-between px-3 text-left text-sm font-normal"
                            disabled={!optionsQuery.data}
                          >
                            <span
                              className={
                                selectedDistrict ? 'truncate' : 'truncate text-muted-foreground'
                              }
                            >
                              {selectedDistrict
                                ? `${districtLabel(selectedDistrict)} · ${selectedDistrict.provinsi}`
                                : 'Cari kabupaten/kota'}
                            </span>
                            <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          align="start"
                          className="w-[var(--radix-popover-trigger-width)] p-0"
                        >
                          <Command>
                            <CommandInput placeholder="Cari kabupaten atau kota..." />
                            <CommandList>
                              <CommandEmpty>Wilayah tidak ditemukan.</CommandEmpty>
                              {districtGroups.map(([province, districts]) => (
                                <CommandGroup key={province} heading={province}>
                                  {districts.map((district) => {
                                    const label = districtLabel(district);
                                    const selected = form.kabupatenKotaId === String(district.id);
                                    return (
                                      <CommandItem
                                        key={district.id}
                                        value={`${label} ${district.nama} ${province}`}
                                        onSelect={() => {
                                          changeField('kabupatenKotaId', String(district.id));
                                          setDistrictPickerOpen(false);
                                        }}
                                      >
                                        <Check
                                          className={`size-4 ${selected ? 'opacity-100' : 'opacity-0'}`}
                                        />
                                        <span>{label}</span>
                                      </CommandItem>
                                    );
                                  })}
                                </CommandGroup>
                              ))}
                            </CommandList>
                          </Command>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </section>

                <section className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5 min-[1100px]:col-start-1 min-[1100px]:row-start-2">
                  <div>
                    <h3 className="text-sm font-bold text-card-foreground">Data teknis</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Semua nilai bersifat opsional. Kosongkan jika belum tersedia.
                    </p>
                  </div>
                  <div className="grid gap-3 min-[640px]:grid-cols-2">
                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      <span>Kapasitas (MVA)</span>
                      <Input
                        type="number"
                        min="0"
                        max="99999999.99"
                        step="0.01"
                        value={form.kapasitas}
                        onChange={(event) => changeField('kapasitas', event.target.value)}
                        className={fieldClass}
                        placeholder="Contoh: 60"
                      />
                    </label>
                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      <span>Beban (MW)</span>
                      <Input
                        type="number"
                        min="0"
                        max="99999999.99"
                        step="0.01"
                        value={form.bebanMw}
                        onChange={(event) => changeField('bebanMw', event.target.value)}
                        className={fieldClass}
                        placeholder="Contoh: 42.5"
                      />
                    </label>
                  </div>
                </section>

                <section className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5 min-[1100px]:col-start-2 min-[1100px]:row-span-3 min-[1100px]:row-start-1">
                  <div className="flex flex-col items-start gap-3">
                    <div className="flex items-center gap-2">
                      <span className="grid size-9 place-items-center rounded-lg bg-info text-info-foreground">
                        <MapPin className="size-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-card-foreground">
                          Lokasi Gardu Induk <span className="text-destructive">*</span>
                        </h3>
                        <p className="text-xs text-muted-foreground">Klik peta atau geser marker</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                      WGS84 · EPSG:4326
                    </span>
                  </div>

                  <div className="h-[280px] overflow-hidden rounded-xl border border-border bg-muted sm:h-[300px] xl:h-[320px]">
                    <GarduIndukLocationMap
                      point={point}
                      onChange={handleMapChange}
                      focusSequence={focusSequence}
                      scrollWheelZoom={false}
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    Koordinat akan mengikuti posisi marker. Anda juga dapat mengisi latitude dan
                    longitude secara langsung.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      Latitude <span className="text-destructive">*</span>
                      <Input
                        type="number"
                        min="-90"
                        max="90"
                        step="any"
                        value={form.latitude}
                        onChange={(event) => changeField('latitude', event.target.value)}
                        onBlur={() => setFocusSequence((current) => current + 1)}
                        required
                        placeholder="-90 sampai 90"
                        className="apm-form-control tabular-nums"
                      />
                    </label>
                    <label className="min-w-0 space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                      Longitude <span className="text-destructive">*</span>
                      <Input
                        type="number"
                        min="-180"
                        max="180"
                        step="any"
                        value={form.longitude}
                        onChange={(event) => changeField('longitude', event.target.value)}
                        onBlur={() => setFocusSequence((current) => current + 1)}
                        required
                        placeholder="-180 sampai 180"
                        className="apm-form-control tabular-nums"
                      />
                    </label>
                  </div>
                </section>

                <section className="min-w-0 space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5 min-[1100px]:col-start-1 min-[1100px]:row-start-3">
                  <div>
                    <h3 className="text-sm font-bold text-card-foreground">Keterangan</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Tambahkan petunjuk atau catatan lokasi bila diperlukan.
                    </p>
                  </div>
                  <label className="block space-y-1.5 text-sm font-medium leading-5 text-card-foreground">
                    <span>
                      Keterangan lokasi{' '}
                      <span className="font-normal text-muted-foreground">(Opsional)</span>
                    </span>
                    <textarea
                      value={form.keteranganLokasi}
                      onChange={(event) => changeField('keteranganLokasi', event.target.value)}
                      maxLength={5000}
                      rows={4}
                      className={`${fieldClass} min-h-[100px] resize-y`}
                      placeholder="Petunjuk atau catatan lokasi"
                    />
                  </label>
                </section>
              </div>
            </div>

            <DialogFooter className="shrink-0 flex-row gap-2 border-t border-border bg-card px-4 py-3 sm:px-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={mutation.isPending}
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={
                  mutation.isPending ||
                  optionsQuery.isError ||
                  !optionsQuery.data ||
                  (!activeRecord && !defaultStatusId)
                }
              >
                {mutation.isPending ? 'Menyimpan...' : activeRecord ? 'Simpan perubahan' : 'Simpan'}
              </Button>
            </DialogFooter>
          </form>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
