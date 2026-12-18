'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Building2, Eye, Gauge, MapPin, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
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
import {
  dashboardFilterClass,
  DashboardSurface,
  DashboardTableViewport,
} from '@/components/dashboard/DashboardUi';
import { GarduIndukFormDialog } from '@/components/dashboard/GarduIndukFormDialog';
import type { DashboardRole } from '@/configs/dashboard-sections';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { GarduIndukOptions, GarduIndukRecord } from '@/types/api/gardu-induk';

type GarduIndukListResult = {
  items: GarduIndukRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(value));
}

export function GarduIndukWorkspace({ role }: { role: DashboardRole }) {
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [kabupatenKotaId, setKabupatenKotaId] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<GarduIndukRecord | null>(null);
  const [detail, setDetail] = useState<GarduIndukRecord | null>(null);
  const [deleting, setDeleting] = useState<GarduIndukRecord | null>(null);
  const optionsQuery = useQuery({
    queryKey: ['gardu-induk', 'options'],
    queryFn: async () =>
      (await axiosClient.get<{ data: GarduIndukOptions }>('/gardu-induk/options')).data.data,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  useEffect(() => setPage(1), [kabupatenKotaId]);

  const listQuery = useQuery({
    queryKey: ['gardu-induk', 'list', { search, kabupatenKotaId, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      if (kabupatenKotaId) params.set('kabupatenKotaId', kabupatenKotaId);
      return (
        await axiosClient.get<{ data: GarduIndukListResult }>(`/gardu-induk?${params.toString()}`)
      ).data.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => axiosClient.delete(`/gardu-induk/${id}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['gardu-induk'] });
      toast.success('Gardu Induk berhasil dihapus.');
      setDeleting(null);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Gardu Induk gagal dihapus.');
    },
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;
  const options = optionsQuery.data;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(item: GarduIndukRecord) {
    setEditing(item);
    setFormOpen(true);
  }

  return (
    <section className="space-y-4" aria-label="Data Gardu Induk">
      <DashboardSurface className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Data Gardu Induk</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Kelola atribut dan lokasi Gardu Induk pada peta Aceh.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          Tambah Gardu Induk
        </Button>
      </DashboardSurface>

      <DashboardSurface className="space-y-3 p-4 sm:p-5">
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(240px,1fr)_minmax(220px,0.7fr)]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="pl-9"
              placeholder="Cari nama atau kabupaten/kota..."
              aria-label="Cari Gardu Induk"
            />
          </label>
          <select
            value={kabupatenKotaId}
            onChange={(event) => setKabupatenKotaId(event.target.value)}
            className={dashboardFilterClass}
            aria-label="Filter kabupaten/kota"
          >
            <option value="">Semua kabupaten/kota</option>
            {options?.kabupatenKota.map((item) => (
              <option key={item.id} value={item.id}>
                {item.nama}
              </option>
            ))}
          </select>
        </div>

        {listQuery.isError || optionsQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Data Gardu Induk gagal dimuat. Periksa koneksi dan coba muat ulang halaman.
          </div>
        ) : null}

        <DashboardTableViewport>
          <table className="apm-data-table min-w-[980px]">
            <thead>
              <tr>
                <th className="px-4 py-3 font-bold">Nama Gardu Induk</th>
                <th className="px-4 py-3 font-bold">UP3</th>
                <th className="px-4 py-3 font-bold">Kabupaten/Kota</th>
                <th className="px-4 py-3 font-bold">Kapasitas</th>
                <th className="px-4 py-3 font-bold">Beban</th>
                <th className="px-4 py-3 font-bold">Koordinat</th>
                <th className="px-4 py-3 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    Memuat data Gardu Induk...
                  </td>
                </tr>
              ) : listQuery.isError ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    Daftar belum dapat ditampilkan.
                  </td>
                </tr>
              ) : items.length ? (
                items.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3">
                      <span className="font-semibold">{item.nama}</span>
                    </td>
                    <td className="px-4 py-3">{item.up3 || '—'}</td>
                    <td className="px-4 py-3">{item.kabupatenKota.nama}</td>
                    <td className="px-4 py-3 tabular-nums">
                      {item.kapasitas === null
                        ? '—'
                        : `${item.kapasitas.toLocaleString('id-ID')} MVA`}
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {item.bebanMw === null ? '—' : `${item.bebanMw.toLocaleString('id-ID')} MW`}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">
                      {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDetail(item)}
                          aria-label={`Lihat ${item.nama}`}
                          title="Detail"
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(item)}
                          aria-label={`Ubah ${item.nama}`}
                          title="Ubah"
                        >
                          <Pencil className="size-4" />
                        </Button>
                        {role === 'ADMIN' ? (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => setDeleting(item)}
                            aria-label={`Hapus ${item.nama}`}
                            title="Hapus"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <MapPin className="mx-auto size-5 text-muted-foreground" />
                    <p className="mt-2 text-sm font-semibold text-card-foreground">
                      Belum ada Gardu Induk
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Tambahkan GI pertama dengan memilih lokasinya pada peta.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </DashboardTableViewport>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>
            {pagination
              ? `${pagination.total} Gardu Induk · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}`
              : '—'}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={!pagination || page <= 1 || listQuery.isFetching}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!pagination || page >= pagination.totalPages || listQuery.isFetching}
              onClick={() => setPage((current) => current + 1)}
            >
              Berikutnya
            </Button>
          </div>
        </div>
      </DashboardSurface>

      <GarduIndukFormDialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditing(null);
        }}
        record={editing}
      />

      <Dialog
        open={detail !== null}
        onOpenChange={(open) => {
          if (!open) setDetail(null);
        }}
      >
        <DialogContent
          className="flex max-h-[85dvh] flex-col gap-0 overflow-hidden p-0"
          style={{ width: 'calc(100vw - 2rem)', maxWidth: '760px' }}
        >
          <DialogHeader className="shrink-0 border-b border-border px-5 py-4 pr-12 text-left sm:px-6">
            <DialogTitle className="text-lg font-bold">Detail Gardu Induk</DialogTitle>
            <DialogDescription>Informasi sesuai data Gardu Induk yang tercatat.</DialogDescription>
          </DialogHeader>
          {detail ? (
            <div className="min-h-0 flex-1 grid grid-cols-1 gap-4 overflow-y-auto overscroll-y-contain px-5 py-5 sm:px-6 md:grid-cols-2">
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-info/10 p-4 md:col-span-2">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-info text-info-foreground">
                  <Building2 className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">Gardu Induk</p>
                  <h3 className="truncate text-lg font-bold text-card-foreground">{detail.nama}</h3>
                </div>
              </div>

              <section className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-info/15 text-info-foreground">
                    <Building2 className="size-4" />
                  </span>
                  <h3 className="text-sm font-bold text-card-foreground">Informasi umum</h3>
                </div>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">UP3</dt>
                    <dd className="mt-1 text-sm font-semibold text-card-foreground">
                      {detail.up3 || 'Belum tersedia'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Kabupaten/Kota</dt>
                    <dd className="mt-1 text-sm font-semibold text-card-foreground">
                      {detail.kabupatenKota.nama}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-xl border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-warning/20 text-warning-foreground">
                    <Gauge className="size-4" />
                  </span>
                  <h3 className="text-sm font-bold text-card-foreground">Data teknis</h3>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-3">
                  <div className="min-w-0 rounded-lg bg-muted/60 p-3">
                    <dt className="text-xs text-muted-foreground">Kapasitas GI</dt>
                    <dd className="mt-1 text-base font-bold tabular-nums text-card-foreground">
                      {detail.kapasitas === null
                        ? 'Belum tersedia'
                        : `${detail.kapasitas.toLocaleString('id-ID')} MVA`}
                    </dd>
                  </div>
                  <div className="min-w-0 rounded-lg bg-muted/60 p-3">
                    <dt className="text-xs text-muted-foreground">Beban GI</dt>
                    <dd className="mt-1 text-base font-bold tabular-nums text-card-foreground">
                      {detail.bebanMw === null
                        ? 'Belum tersedia'
                        : `${detail.bebanMw.toLocaleString('id-ID')} MW`}
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-xl border border-border bg-card p-4 md:col-span-2">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 place-items-center rounded-lg bg-info/15 text-info-foreground">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-card-foreground">Lokasi</h3>
                    <p className="text-xs text-muted-foreground">Koordinat WGS84</p>
                  </div>
                </div>
                <dl className="mt-4 grid gap-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                  <div className="rounded-lg bg-info/10 p-3">
                    <dt className="text-xs text-muted-foreground">Koordinat</dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-card-foreground">
                      {detail.latitude.toFixed(6)}, {detail.longitude.toFixed(6)}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-muted/60 p-3">
                    <dt className="text-xs text-muted-foreground">Keterangan lokasi</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words text-sm font-medium text-card-foreground">
                      {detail.keteranganLokasi || 'Belum tersedia'}
                    </dd>
                  </div>
                </dl>
              </section>

              <p className="text-xs text-muted-foreground md:col-span-2">
                Diperbarui oleh {detail.diperbaruiOleh?.nama ?? 'Belum tersedia'} ·{' '}
                {formatDate(detail.diperbaruiPada)}
              </p>
            </div>
          ) : null}
          <DialogFooter className="shrink-0 border-t border-border bg-card px-5 py-3 sm:px-6">
            <Button variant="outline" onClick={() => setDetail(null)}>
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open && !deleteMutation.isPending) setDeleting(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hapus Gardu Induk?</DialogTitle>
            <DialogDescription>
              {deleting
                ? `${deleting.nama} akan disembunyikan dari daftar dan peta. Data tetap tersimpan sebagai arsip.`
                : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleting(null)}
              disabled={deleteMutation.isPending}
            >
              Batal
            </Button>
            <Button
              variant="destructive"
              onClick={() => deleting && deleteMutation.mutate(deleting.id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Menghapus...' : 'Hapus GI'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
