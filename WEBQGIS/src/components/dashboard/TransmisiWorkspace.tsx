'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import {
  Badge,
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
import { TransmisiFormDialog } from '@/components/dashboard/TransmisiFormDialog';
import type { DashboardRole } from '@/configs/dashboard-sections';
import { getTransmissionStyle, TRANSMISSION_TYPES } from '@/configs/transmisi.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { TransmisiRecord } from '@/types/api/transmisi';

type TransmisiListResult = {
  items: TransmisiRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};
function dateLabel(value: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(value));
}

export function TransmisiWorkspace({ role }: { role: DashboardRole }) {
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [jenisJalur, setJenisJalur] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<TransmisiRecord | null>(null);
  const [detail, setDetail] = useState<TransmisiRecord | null>(null);
  const [deleting, setDeleting] = useState<TransmisiRecord | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);
  useEffect(() => setPage(1), [jenisJalur]);

  const listQuery = useQuery({
    queryKey: ['transmisi', 'list', { search, jenisJalur, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      if (jenisJalur) params.set('jenisJalur', jenisJalur);
      return (
        await axiosClient.get<{ data: TransmisiListResult }>(`/transmisi?${params.toString()}`)
      ).data.data;
    },
  });
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => axiosClient.delete(`/transmisi/${id}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['transmisi'] });
      toast.success('Jalur transmisi berhasil dihapus.');
      setDeleting(null);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) =>
      toast.error(error.message || 'Jalur transmisi gagal dihapus.'),
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }
  function openEdit(item: TransmisiRecord) {
    setEditing(item);
    setFormOpen(true);
  }

  return (
    <section className="space-y-4" aria-label="Data Jaringan Transmisi">
      <DashboardSurface className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Rute antar Gardu Induk</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Gambar jalur dari Gardu Induk asal menuju Gardu Induk tujuan. Tegangan dan warna
            mengikuti tipe SUTET atau SUTT.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          Tambah Jalur
        </Button>
      </DashboardSurface>

      <DashboardSurface className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        {TRANSMISSION_TYPES.map((item) => (
          <div key={item.value} className="flex items-center gap-2 text-xs text-card-foreground">
            <span className={`h-1 w-8 rounded-full ${item.colorClass}`} />
            <span className="font-bold">{item.label}</span>
            <span className="text-muted-foreground">{item.voltage}</span>
          </div>
        ))}
        <p className="ml-auto text-[10px] text-muted-foreground">
          Hanya Admin yang dapat menghapus jalur.
        </p>
      </DashboardSurface>

      <DashboardSurface className="space-y-3 p-4 sm:p-5">
        <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_minmax(160px,0.35fr)]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="pl-9"
              placeholder="Cari nama jalur atau Gardu Induk..."
              aria-label="Cari jalur transmisi"
            />
          </label>
          <select
            value={jenisJalur}
            onChange={(event) => setJenisJalur(event.target.value)}
            className={dashboardFilterClass}
            aria-label="Filter tipe transmisi"
          >
            <option value="">Semua tipe</option>
            {TRANSMISSION_TYPES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label} · {item.voltage}
              </option>
            ))}
          </select>
        </div>

        {listQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Data transmisi gagal dimuat. Coba muat ulang halaman.
          </div>
        ) : null}
        <DashboardTableViewport>
          <table className="apm-data-table min-w-[820px]">
            <thead>
              <tr>
                <th>Nama / kode jalur</th>
                <th>Rute Gardu Induk</th>
                <th>Tipe / tegangan</th>
                <th>Panjang</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                    Memuat jalur transmisi...
                  </td>
                </tr>
              ) : listQuery.isError ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                    Daftar belum dapat ditampilkan.
                  </td>
                </tr>
              ) : items.length ? (
                items.map((item) => {
                  const typeInfo = item.jenisJalur ? getTransmissionStyle(item.jenisJalur) : null;
                  return (
                    <tr key={item.id} className="text-card-foreground">
                      <td className="px-4 py-3">
                        <p className="font-bold">{item.namaAtauIdentitas}</p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {item.kodeAset ?? 'Kode aset belum diisi'}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold">
                          {item.giAsal?.nama ?? 'Gardu Induk tidak tersedia'}
                        </p>
                        <p className="my-1 text-[10px] text-muted-foreground">↓</p>
                        <p className="font-semibold">
                          {item.giTujuan?.nama ?? 'Gardu Induk tidak tersedia'}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        {typeInfo ? (
                          <Badge variant={item.jenisJalur === 'SUTT' ? 'destructive' : 'default'}>
                            {typeInfo.label} · {typeInfo.voltage}
                          </Badge>
                        ) : (
                          <Badge variant="outline">Tipe belum tersedia</Badge>
                        )}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {item.panjangJalur === null
                          ? '—'
                          : `${item.panjangJalur.toLocaleString('id-ID')} km`}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDetail(item)}
                            aria-label={`Lihat ${item.namaAtauIdentitas}`}
                          >
                            <Eye className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEdit(item)}
                            aria-label={`Ubah ${item.namaAtauIdentitas}`}
                          >
                            <Pencil className="size-4" />
                          </Button>
                          {role === 'ADMIN' ? (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="text-destructive hover:text-destructive"
                              onClick={() => setDeleting(item)}
                              aria-label={`Hapus ${item.namaAtauIdentitas}`}
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <p className="font-semibold text-card-foreground">Belum ada jalur transmisi</p>
                    <p className="mt-1 text-muted-foreground">
                      Tambahkan rute yang menghubungkan dua Gardu Induk berstatus Beroperasi.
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
              ? `${pagination.total} jalur · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}`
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

      <TransmisiFormDialog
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
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Detail Jalur Transmisi</DialogTitle>
            <DialogDescription>
              Jalur disimpan sebagai geometri garis dan ditampilkan di Peta WebGIS.
            </DialogDescription>
          </DialogHeader>
          {detail ? (
            <dl className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Nama / kode</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.namaAtauIdentitas} · {detail.kodeAset ?? '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tipe / tegangan</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.jenisJalur
                    ? `${detail.jenisJalur} · ${getTransmissionStyle(detail.jenisJalur).voltage}`
                    : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Gardu Induk asal</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.giAsal?.nama ?? '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Gardu Induk tujuan</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.giTujuan?.nama ?? '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Panjang jalur</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.panjangJalur === null
                    ? '—'
                    : `${detail.panjangJalur.toLocaleString('id-ID')} km`}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Sumber rute</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.geometri.estimated
                    ? 'Estimasi jaringan jalan OpenStreetMap (bukan rute resmi PLN)'
                    : 'Sumber rute belum tercatat'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Sumber data</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.sumber.namaSumber} · {dateLabel(detail.sumber.tanggalData)}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Titik belokan</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {Math.max(0, detail.geometri.coordinates.length - 2)} titik
                </dd>
              </div>
            </dl>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetail(null)}>
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {role === 'ADMIN' ? (
        <Dialog
          open={deleting !== null}
          onOpenChange={(open) => {
            if (!open && !deleteMutation.isPending) setDeleting(null);
          }}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Hapus Jalur Transmisi?</DialogTitle>
              <DialogDescription>
                {deleting
                  ? `${deleting.namaAtauIdentitas} akan disembunyikan dari daftar dan peta. Data tetap tersimpan sebagai arsip.`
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
                {deleteMutation.isPending ? 'Menghapus...' : 'Hapus Jalur'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ) : null}
    </section>
  );
}
