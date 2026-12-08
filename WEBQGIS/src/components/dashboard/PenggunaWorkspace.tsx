'use client';

import { useQuery } from '@tanstack/react-query';
import { Search, Users } from 'lucide-react';
import { useEffect, useState } from 'react';

import { Badge, Button, Input } from '@/components/atoms';
import { axiosClient } from '@/lib/http/axios-client';

type PetugasRecord = {
  id: number;
  nama: string;
  email: string;
  aktif: boolean;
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
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value));
}

export function PenggunaWorkspace() {
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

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
      return (await axiosClient.get<{ data: PetugasListResult }>(`/pengguna?${params.toString()}`)).data.data;
    },
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;

  return (
    <section className="space-y-4" aria-label="Daftar Petugas">
      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Petugas Terdaftar</h2>
          <p className="mt-1 text-xs text-muted-foreground">Daftar mencakup semua petugas, termasuk akun yang menunggu verifikasi atau sedang nonaktif.</p>
        </div>
        <Badge variant="secondary">{pagination?.total ?? 0} petugas</Badge>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} className="pl-9" placeholder="Cari nama atau email petugas..." aria-label="Cari petugas" />
        </label>

        {listQuery.isError ? <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">Daftar petugas gagal dimuat. Coba muat ulang halaman.</div> : null}

        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead className="bg-secondary text-secondary-foreground">
              <tr>
                <th className="px-4 py-3 font-bold">Nama / email</th>
                <th className="px-4 py-3 font-bold">Status akun</th>
                <th className="px-4 py-3 font-bold">Verifikasi email</th>
                <th className="px-4 py-3 font-bold">Terdaftar</th>
                <th className="px-4 py-3 font-bold">Login terakhir</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {listQuery.isLoading ? (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">Memuat daftar petugas...</td></tr>
              ) : listQuery.isError ? (
                <tr><td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">Daftar belum dapat ditampilkan.</td></tr>
              ) : items.length ? items.map((item) => (
                <tr key={item.id} className="text-card-foreground">
                  <td className="px-4 py-3"><p className="font-bold">{item.nama}</p><p className="mt-1 text-[10px] text-muted-foreground">{item.email}</p></td>
                  <td className="px-4 py-3"><Badge variant={item.aktif ? 'default' : 'outline'}>{item.aktif ? 'Aktif' : 'Nonaktif'}</Badge></td>
                  <td className="px-4 py-3"><Badge variant={item.emailTerverifikasiPada ? 'secondary' : 'outline'}>{item.emailTerverifikasiPada ? 'Terverifikasi' : 'Menunggu verifikasi'}</Badge></td>
                  <td className="px-4 py-3">{formatDate(item.dibuatPada)}</td>
                  <td className="px-4 py-3">{formatDate(item.loginTerakhirPada)}</td>
                </tr>
              )) : (
                <tr><td colSpan={5} className="px-4 py-12 text-center">
                  <Users className="mx-auto size-6 text-muted-foreground" />
                  <p className="mt-2 font-semibold text-card-foreground">{search ? 'Petugas tidak ditemukan' : 'Belum ada petugas terdaftar'}</p>
                  <p className="mt-1 text-muted-foreground">{search ? 'Coba kata kunci nama atau email yang lain.' : 'Akun dengan role Petugas akan muncul di daftar ini.'}</p>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>{pagination ? `${pagination.total} petugas · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}` : 'Daftar Petugas'}</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={!pagination || page <= 1 || listQuery.isFetching} onClick={() => setPage((current) => Math.max(1, current - 1))}>Sebelumnya</Button>
            <Button variant="outline" size="sm" disabled={!pagination || page >= pagination.totalPages || listQuery.isFetching} onClick={() => setPage((current) => current + 1)}>Berikutnya</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
