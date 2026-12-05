'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Eye, MapPin, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Badge, Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input } from '@/components/atoms';
import { GarduIndukFormDialog } from '@/components/dashboard/GarduIndukFormDialog';
import type { DashboardRole } from '@/configs/dashboard-sections';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import type { GarduIndukOptions, GarduIndukRecord } from '@/types/api/gardu-induk';

type GarduIndukListResult = {
  items: GarduIndukRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};

const filterClass = 'border-input bg-background text-foreground focus-visible:ring-ring/50 h-9 rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(new Date(value));
}

export function GarduIndukWorkspace({ role }: { role: DashboardRole }) {
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [kabupatenKotaId, setKabupatenKotaId] = useState('');
  const [statusId, setStatusId] = useState('');
  const [teganganId, setTeganganId] = useState('');
  const [page, setPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<GarduIndukRecord | null>(null);
  const [detail, setDetail] = useState<GarduIndukRecord | null>(null);
  const [deleting, setDeleting] = useState<GarduIndukRecord | null>(null);
  const optionsQuery = useQuery({
    queryKey: ['gardu-induk', 'options'],
    queryFn: async () => (await axiosClient.get<{ data: GarduIndukOptions }>('/gardu-induk/options')).data.data,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  useEffect(() => setPage(1), [kabupatenKotaId, statusId, teganganId]);

  const listQuery = useQuery({
    queryKey: ['gardu-induk', 'list', { search, kabupatenKotaId, statusId, teganganId, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      if (kabupatenKotaId) params.set('kabupatenKotaId', kabupatenKotaId);
      if (statusId) params.set('statusId', statusId);
      if (teganganId) params.set('teganganId', teganganId);
      return (await axiosClient.get<{ data: GarduIndukListResult }>(`/gardu-induk?${params.toString()}`)).data.data;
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
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Data Gardu Induk</h2>
          <p className="mt-1 text-xs text-muted-foreground">Kelola atribut dan lokasi Gardu Induk pada peta Aceh.</p>
        </div>
        <Button onClick={openCreate}><Plus className="size-4" />Tambah Gardu Induk</Button>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_repeat(3,minmax(160px,0.55fr))]">
          <label className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} className="pl-9" placeholder="Cari nama, kode, kabupaten..." aria-label="Cari Gardu Induk" />
          </label>
          <select value={kabupatenKotaId} onChange={(event) => setKabupatenKotaId(event.target.value)} className={filterClass} aria-label="Filter kabupaten/kota">
            <option value="">Semua kabupaten/kota</option>
            {options?.kabupatenKota.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
          </select>
          <select value={statusId} onChange={(event) => setStatusId(event.target.value)} className={filterClass} aria-label="Filter status">
            <option value="">Semua status</option>
            {options?.status.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
          </select>
          <select value={teganganId} onChange={(event) => setTeganganId(event.target.value)} className={filterClass} aria-label="Filter tegangan">
            <option value="">Semua tegangan</option>
            {options?.tegangan.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
          </select>
        </div>

        {listQuery.isError || optionsQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Data Gardu Induk gagal dimuat. Periksa koneksi dan coba muat ulang halaman.
          </div>
        ) : null}

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[840px] border-collapse text-left text-xs">
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                <th className="px-4 py-3 font-bold">Nama / Kode Aset</th>
                <th className="px-4 py-3 font-bold">Kabupaten/Kota</th>
                <th className="px-4 py-3 font-bold">Tegangan</th>
                <th className="px-4 py-3 font-bold">Status</th>
                <th className="px-4 py-3 font-bold">Koordinat</th>
                <th className="px-4 py-3 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {listQuery.isLoading ? (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">Memuat data Gardu Induk...</td></tr>
              ) : listQuery.isError ? (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">Daftar belum dapat ditampilkan.</td></tr>
              ) : items.length ? items.map((item) => (
                <tr key={item.id} className="bg-card text-card-foreground hover:bg-secondary/35">
                  <td className="px-4 py-3">
                    <span className="block font-semibold">{item.nama}</span>
                    <span className="mt-0.5 block text-[10px] text-muted-foreground">{item.kodeAset || 'Tanpa kode aset'}</span>
                  </td>
                  <td className="px-4 py-3">{item.kabupatenKota.nama}</td>
                  <td className="px-4 py-3">{item.tegangan?.nama ?? '—'}</td>
                  <td className="px-4 py-3"><Badge variant="secondary">{item.status.nama}</Badge></td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">{item.latitude.toFixed(5)}, {item.longitude.toFixed(5)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => setDetail(item)} aria-label={`Lihat ${item.nama}`} title="Detail"><Eye className="size-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => openEdit(item)} aria-label={`Ubah ${item.nama}`} title="Ubah"><Pencil className="size-4" /></Button>
                      {role === 'ADMIN' ? (
                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => setDeleting(item)} aria-label={`Hapus ${item.nama}`} title="Hapus"><Trash2 className="size-4" /></Button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <MapPin className="mx-auto size-5 text-muted-foreground" />
                    <p className="mt-2 text-sm font-semibold text-card-foreground">Belum ada Gardu Induk</p>
                    <p className="mt-1 text-xs text-muted-foreground">Tambahkan GI pertama dengan memilih lokasinya pada peta.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>{pagination ? `${pagination.total} Gardu Induk · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}` : '—'}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={!pagination || page <= 1 || listQuery.isFetching} onClick={() => setPage((current) => Math.max(1, current - 1))}>Sebelumnya</Button>
            <Button variant="outline" size="sm" disabled={!pagination || page >= pagination.totalPages || listQuery.isFetching} onClick={() => setPage((current) => current + 1)}>Berikutnya</Button>
          </div>
        </div>
      </div>

      <GarduIndukFormDialog
        open={formOpen}
        onOpenChange={(open) => { setFormOpen(open); if (!open) setEditing(null); }}
        record={editing}
      />

      <Dialog open={detail !== null} onOpenChange={(open) => { if (!open) setDetail(null); }}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Detail Gardu Induk</DialogTitle>
            <DialogDescription>Informasi aset dan sumber data yang tercatat.</DialogDescription>
          </DialogHeader>
          {detail ? (
            <dl className="grid grid-cols-1 gap-x-5 gap-y-4 text-xs sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Nama</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.nama}</dd></div>
              <div><dt className="text-muted-foreground">Kode aset</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.kodeAset || '—'}</dd></div>
              <div><dt className="text-muted-foreground">Kabupaten/kota</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.kabupatenKota.nama}</dd></div>
              <div><dt className="text-muted-foreground">Status</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.status.nama}</dd></div>
              <div><dt className="text-muted-foreground">Tegangan</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.tegangan?.nama ?? '—'}</dd></div>
              <div><dt className="text-muted-foreground">Kapasitas</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.kapasitas ?? '—'}</dd></div>
              <div><dt className="text-muted-foreground">Jumlah transformator</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.jumlahTransformator ?? '—'}</dd></div>
              <div><dt className="text-muted-foreground">Koordinat WGS84</dt><dd className="mt-1 font-semibold tabular-nums text-card-foreground">{detail.latitude}, {detail.longitude}</dd></div>
              <div className="sm:col-span-2"><dt className="text-muted-foreground">Keterangan lokasi</dt><dd className="mt-1 whitespace-pre-wrap font-semibold text-card-foreground">{detail.keteranganLokasi || '—'}</dd></div>
              <div><dt className="text-muted-foreground">Sumber data</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.sumber.namaSumber}</dd></div>
              <div><dt className="text-muted-foreground">Tanggal data</dt><dd className="mt-1 font-semibold text-card-foreground">{formatDate(detail.sumber.tanggalData)}</dd></div>
              <div><dt className="text-muted-foreground">Diperbarui oleh</dt><dd className="mt-1 font-semibold text-card-foreground">{detail.diperbaruiOleh?.nama ?? '—'}</dd></div>
              <div><dt className="text-muted-foreground">Pembaruan terakhir</dt><dd className="mt-1 font-semibold text-card-foreground">{formatDate(detail.diperbaruiPada)}</dd></div>
            </dl>
          ) : null}
          <DialogFooter><Button variant="outline" onClick={() => setDetail(null)}>Tutup</Button></DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={deleting !== null} onOpenChange={(open) => { if (!open && !deleteMutation.isPending) setDeleting(null); }}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Hapus Gardu Induk?</DialogTitle>
            <DialogDescription>
              {deleting ? `${deleting.nama} akan disembunyikan dari daftar dan peta. Data tetap tersimpan sebagai arsip.` : ''}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleting(null)} disabled={deleteMutation.isPending}>Batal</Button>
            <Button variant="destructive" onClick={() => deleting && deleteMutation.mutate(deleting.id)} disabled={deleteMutation.isPending}>
              {deleteMutation.isPending ? 'Menghapus...' : 'Hapus GI'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
