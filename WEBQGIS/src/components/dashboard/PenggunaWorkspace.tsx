'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { Check, Eye, Search, Trash2, UserRoundX, Users, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
} from '@/components/atoms';
import { DashboardSurface, DashboardTableViewport } from '@/components/dashboard/DashboardUi';
import { axiosClient } from '@/lib/http/axios-client';

type AccountStatus = 'PENDING' | 'AKTIF' | 'NONAKTIF';
type PetugasRecord = {
  id: number;
  nama: string;
  identitasLogin: string;
  email: string;
  role: 'PETUGAS';
  aktif: boolean;
  statusAkun: AccountStatus;
  emailTerverifikasiPada: string | null;
  dibuatPada: string;
  loginTerakhirPada: string | null;
};
type PetugasListResult = {
  items: PetugasRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};

function formatDate(value: string | null) {
  if (!value) return 'Belum pernah';
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(value));
}

function statusLabel(status: AccountStatus) {
  if (status === 'PENDING') return 'Pending';
  return status === 'AKTIF' ? 'Aktif' : 'Nonaktif';
}

function statusVariant(status: AccountStatus): 'default' | 'secondary' | 'outline' {
  if (status === 'AKTIF') return 'default';
  return status === 'PENDING' ? 'secondary' : 'outline';
}

function requestErrorMessage(error: unknown) {
  if (error instanceof AxiosError && typeof error.response?.data?.message === 'string') {
    return error.response.data.message;
  }
  return error instanceof Error ? error.message : 'Permintaan gagal. Silakan coba kembali.';
}

export function PenggunaWorkspace() {
  const queryClient = useQueryClient();
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<PetugasRecord | null>(null);
  const [deleteCandidate, setDeleteCandidate] = useState<PetugasRecord | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  const listQuery = useQuery({
    queryKey: ['pengguna', 'petugas', { search, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      return (await axiosClient.get<{ data: PetugasListResult }>(`/pengguna?${params.toString()}`))
        .data.data;
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({ id, statusAkun }: { id: number; statusAkun: 'AKTIF' | 'NONAKTIF' }) =>
      axiosClient.patch(`/pengguna/${id}`, { statusAkun }),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: ['pengguna', 'petugas'] });
      toast.success(
        variables.statusAkun === 'AKTIF'
          ? 'Akun petugas disetujui dan diaktifkan.'
          : 'Akun petugas dinonaktifkan.'
      );
    },
    onError: (error) => toast.error(requestErrorMessage(error)),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => axiosClient.delete(`/pengguna/${id}`),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['pengguna', 'petugas'] });
      toast.success('Akun dihapus dari daftar dan aksesnya dicabut.');
      setDeleteCandidate(null);
    },
    onError: (error) => toast.error(requestErrorMessage(error)),
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;

  return (
    <section className="space-y-4" aria-label="Manajemen pengguna petugas">
      <DashboardSurface className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Manajemen Pengguna</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Tinjau pendaftaran, atur akses, dan lihat informasi akun Petugas.
          </p>
        </div>
        <Badge variant="secondary">{pagination?.total ?? 0} petugas</Badge>
      </DashboardSurface>

      <DashboardSurface className="space-y-3 p-4 sm:p-5">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            className="pl-9"
            placeholder="Cari nama, username, atau email..."
            aria-label="Cari pengguna"
          />
        </label>

        {listQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Daftar pengguna gagal dimuat. Coba muat ulang halaman.
          </div>
        ) : null}

        <DashboardTableViewport>
          <table className="apm-data-table min-w-[1050px]">
            <thead>
              <tr>
                <th className="px-4 py-3 font-bold">Nama</th>
                <th className="px-4 py-3 font-bold">Username</th>
                <th className="px-4 py-3 font-bold">Email</th>
                <th className="px-4 py-3 font-bold">Role</th>
                <th className="px-4 py-3 font-bold">Status akun</th>
                <th className="px-4 py-3 font-bold">Tanggal pendaftaran</th>
                <th className="px-4 py-3 text-right font-bold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground">
                    Memuat daftar petugas...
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
                  <tr key={item.id} className="text-card-foreground">
                    <td className="px-4 py-3 font-semibold">{item.nama}</td>
                    <td className="px-4 py-3">{item.identitasLogin}</td>
                    <td className="px-4 py-3">{item.email}</td>
                    <td className="px-4 py-3">Petugas</td>
                    <td className="px-4 py-3">
                      <Badge variant={statusVariant(item.statusAkun)}>
                        {statusLabel(item.statusAkun)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">{formatDate(item.dibuatPada)}</td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          aria-label={`Lihat detail ${item.nama}`}
                          title="Lihat detail"
                          onClick={() => setSelected(item)}
                        >
                          <Eye />
                        </Button>
                        {item.statusAkun !== 'AKTIF' ? (
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label={`${item.statusAkun === 'PENDING' ? 'Setujui' : 'Aktifkan'} ${item.nama}`}
                            title={item.statusAkun === 'PENDING' ? 'Setujui akun' : 'Aktifkan akun'}
                            disabled={statusMutation.isPending}
                            onClick={() =>
                              statusMutation.mutate({ id: item.id, statusAkun: 'AKTIF' })
                            }
                          >
                            <Check className="text-success-foreground" />
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label={`Nonaktifkan ${item.nama}`}
                            title="Nonaktifkan akun"
                            disabled={statusMutation.isPending}
                            onClick={() =>
                              statusMutation.mutate({ id: item.id, statusAkun: 'NONAKTIF' })
                            }
                          >
                            <UserRoundX className="text-warning-foreground" />
                          </Button>
                        )}
                        {item.statusAkun === 'PENDING' ? (
                          <Button
                            type="button"
                            size="icon"
                            variant="ghost"
                            aria-label={`Tolak pendaftaran ${item.nama}`}
                            title="Tolak pendaftaran"
                            disabled={statusMutation.isPending}
                            onClick={() =>
                              statusMutation.mutate({ id: item.id, statusAkun: 'NONAKTIF' })
                            }
                          >
                            <X className="text-destructive" />
                          </Button>
                        ) : null}
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          aria-label={`Hapus ${item.nama}`}
                          title="Hapus akun"
                          onClick={() => setDeleteCandidate(item)}
                        >
                          <Trash2 className="text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center">
                    <Users className="mx-auto size-6 text-muted-foreground" />
                    <p className="mt-2 font-semibold text-card-foreground">
                      {search ? 'Petugas tidak ditemukan' : 'Belum ada petugas terdaftar'}
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {search
                        ? 'Coba kata kunci nama, username, atau email yang lain.'
                        : 'Akun dengan role Petugas akan muncul di daftar ini.'}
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
              ? `${pagination.total} petugas · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}`
              : 'Daftar Petugas'}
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

      <Dialog open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Detail Pengguna</DialogTitle>
            <DialogDescription>Informasi akun Petugas yang terdaftar.</DialogDescription>
          </DialogHeader>
          {selected ? (
            <dl className="grid gap-x-6 sm:grid-cols-2">
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Nama lengkap</dt>
                <dd className="mt-1 font-semibold">{selected.nama}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Username</dt>
                <dd className="mt-1 font-semibold">{selected.identitasLogin}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="mt-1 break-all font-semibold">{selected.email}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Role</dt>
                <dd className="mt-1 font-semibold">Petugas</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Status akun</dt>
                <dd className="mt-1">
                  <Badge variant={statusVariant(selected.statusAkun)}>
                    {statusLabel(selected.statusAkun)}
                  </Badge>
                </dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Tanggal pendaftaran</dt>
                <dd className="mt-1 font-semibold">{formatDate(selected.dibuatPada)}</dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Email</dt>
                <dd className="mt-1 font-semibold">
                  {selected.emailTerverifikasiPada ? 'Terverifikasi' : 'Belum diverifikasi'}
                </dd>
              </div>
              <div className="border-b border-border py-3">
                <dt className="text-xs text-muted-foreground">Login terakhir</dt>
                <dd className="mt-1 font-semibold">{formatDate(selected.loginTerakhirPada)}</dd>
              </div>
            </dl>
          ) : null}
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(deleteCandidate)}
        onOpenChange={(open) => !open && setDeleteCandidate(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus akun Petugas?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteCandidate?.nama} tidak dapat masuk lagi. Akun akan diarsipkan supaya riwayat
              audit dan relasi data tetap tersimpan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleteMutation.isPending}>Batal</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={deleteMutation.isPending || !deleteCandidate}
              onClick={(event) => {
                event.preventDefault();
                if (deleteCandidate) deleteMutation.mutate(deleteCandidate.id);
              }}
            >
              {deleteMutation.isPending ? 'Mengarsipkan...' : 'Hapus akun'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </section>
  );
}
