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
import { DashboardSurface, DashboardTableViewport } from '@/components/dashboard/DashboardUi';
import { PembangkitFormDialog } from '@/components/dashboard/PembangkitFormDialog';
import type { DashboardRole } from '@/configs/dashboard-sections';
import { getPembangkitSymbolClass, getPembangkitSymbolLabel } from '@/configs/pembangkit.config';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { PembangkitRecord } from '@/types/api/pembangkit';

type PembangkitListResult = {
  items: PembangkitRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(value));
}

function symbolBadgeClass(group: string | null) {
  switch (getPembangkitSymbolClass(group)) {
    case 'kit':
      return 'bg-destructive/10 text-destructive';
    case 'pltd':
      return 'bg-foreground text-background';
    case 'ebt':
      return 'bg-success/15 text-success-foreground';
    default:
      return 'bg-secondary text-secondary-foreground';
  }
}

export function PembangkitWorkspace({ role }: { role: DashboardRole }) {
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<PembangkitRecord | null>(null);
  const [detail, setDetail] = useState<PembangkitRecord | null>(null);
  const [deleting, setDeleting] = useState<PembangkitRecord | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  const listQuery = useQuery({
    queryKey: ['pembangkit', 'list', { search, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      return (await axiosClient.get<{ data: PembangkitListResult }>(`/pembangkit?${params.toString()}`))
        .data.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => axiosClient.delete(`/pembangkit/${id}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pembangkit'] });
      toast.success('Pembangkit berhasil dihapus.');
      setDeleting(null);
    },
    onError: (error: AxiosError<TResponse<null>> | TResponse<null>) => {
      toast.error(error.message || 'Pembangkit gagal dihapus.');
    },
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(item: PembangkitRecord) {
    setEditing(item);
    setFormOpen(true);
  }

  return (
    <section className="space-y-4" aria-label="Data Pembangkit">
      <DashboardSurface className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Data Pembangkit</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Kelola inventaris pembangkit, simbol, daya mampu, keterangan, dan lokasinya.
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="size-4" />
          Tambah Pembangkit
        </Button>
      </DashboardSurface>

      <DashboardSurface className="space-y-3 p-4 sm:p-5">
        <label className="relative block max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="pl-9"
            placeholder="Cari nama atau pemilik/operator..."
            aria-label="Cari pembangkit"
          />
        </label>

        {listQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Data pembangkit gagal dimuat. Periksa koneksi dan coba muat ulang halaman.
          </div>
        ) : null}

        <DashboardTableViewport>
          <table className="apm-data-table min-w-[760px]">
            <thead>
              <tr>
                <th className="px-4 py-3 font-bold">Pembangkit / Pemilik</th>
                <th className="px-4 py-3 font-bold">Kelompok simbol</th>
                <th className="px-4 py-3 font-bold">Daya mampu</th>
                <th className="px-4 py-3 font-bold">Koordinat WGS84</th>
                <th className="px-4 py-3 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                    Memuat data pembangkit...
                  </td>
                </tr>
              ) : listQuery.isError ? (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                    Daftar belum dapat ditampilkan.
                  </td>
                </tr>
              ) : items.length ? (
                items.map((item) => (
                  <tr key={item.id} className="text-card-foreground">
                    <td className="px-4 py-3">
                      <p className="font-bold">{item.nama}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {item.operator ?? 'Pemilik/operator belum tersedia'}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <Badge className={symbolBadgeClass(item.kelompokSimbol)}>
                        {getPembangkitSymbolLabel(item.kelompokSimbol)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 tabular-nums">
                      {item.kapasitasTerpasang === null ? '—' : `${item.kapasitasTerpasang} MW`}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs tabular-nums">
                      {item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDetail(item)}
                          aria-label={`Lihat ${item.nama}`}
                        >
                          <Eye className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEdit(item)}
                          aria-label={`Ubah ${item.nama}`}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        {role === 'ADMIN' ? (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-destructive hover:text-destructive"
                            onClick={() => setDeleting(item)}
                            aria-label={`Hapus ${item.nama}`}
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
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <p className="font-semibold text-card-foreground">Belum ada data pembangkit</p>
                    <p className="mt-1 text-muted-foreground">
                      Tambahkan data dan tentukan lokasinya pada peta.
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
              ? `${pagination.total} pembangkit · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}`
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

      <PembangkitFormDialog
        open={formOpen}
        onOpenChange={(open) => {
          setFormOpen(open);
          if (!open) setEditing(null);
        }}
        record={editing}
      />

      <Dialog open={detail !== null} onOpenChange={(open) => { if (!open) setDetail(null); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Pembangkit</DialogTitle>
            <DialogDescription>Data inventaris pembangkit yang tercatat.</DialogDescription>
          </DialogHeader>
          {detail ? (
            <dl className="grid grid-cols-1 gap-x-5 gap-y-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-secondary/30 p-4 sm:col-span-2">
                <dt className="text-xs font-medium text-muted-foreground">Nama Pembangkit</dt>
                <dd className="mt-1 text-lg font-bold text-card-foreground">{detail.nama}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Kelompok simbol</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {getPembangkitSymbolLabel(detail.kelompokSimbol)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Daya mampu</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.kapasitasTerpasang === null ? 'Belum tersedia' : `${detail.kapasitasTerpasang} MW`}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Pemilik/operator</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.operator ?? 'Belum tersedia'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Koordinat WGS84</dt>
                <dd className="mt-1 font-mono text-xs font-semibold tabular-nums text-card-foreground">
                  {detail.latitude}, {detail.longitude}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">Keterangan</dt>
                <dd className="mt-1 whitespace-pre-wrap font-medium text-card-foreground">
                  {detail.keteranganLokasi || 'Belum tersedia'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Diperbarui oleh</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {detail.diperbaruiOleh?.nama ?? '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Pembaruan terakhir</dt>
                <dd className="mt-1 font-semibold text-card-foreground">
                  {formatDate(detail.diperbaruiPada)}
                </dd>
              </div>
            </dl>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDetail(null)}>Tutup</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {role === 'ADMIN' ? (
        <Dialog
          open={deleting !== null}
          onOpenChange={(open) => { if (!open && !deleteMutation.isPending) setDeleting(null); }}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Hapus Pembangkit?</DialogTitle>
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
                {deleteMutation.isPending ? 'Menghapus...' : 'Hapus Pembangkit'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ) : null}
    </section>
  );
}
