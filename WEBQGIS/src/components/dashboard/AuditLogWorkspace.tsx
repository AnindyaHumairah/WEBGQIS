'use client';

import { useQuery } from '@tanstack/react-query';
import { ClipboardList, Eye, Search } from 'lucide-react';
import { useEffect, useState } from 'react';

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
import { axiosClient } from '@/lib/http/axios-client';

type AuditLogRecord = {
  id: number;
  penggunaId: number | null;
  aksi: string;
  entitas: string;
  entitasId: number | null;
  nilaiLama: unknown;
  nilaiBaru: unknown;
  ipAddress: string | null;
  waktu: string;
  pengguna: { id: number; nama: string; email: string } | null;
};

type AuditListResult = {
  items: AuditLogRecord[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
};

const inputClass =
  'border-input bg-background text-foreground focus-visible:ring-ring/50 h-9 rounded-md border px-3 text-sm outline-none focus-visible:ring-[3px]';
const actionLabels: Record<string, string> = {
  CREATE: 'Tambah data',
  UPDATE: 'Ubah data',
  DELETE: 'Hapus data',
  LOGIN: 'Login',
  LOGIN_FAILED: 'Login gagal',
  LOGIN_BLOCKED_INACTIVE: 'Login akun nonaktif',
  LOGOUT: 'Logout',
  REGISTER: 'Pendaftaran',
  EMAIL_VERIFIED: 'Verifikasi email',
  FORGOT_PASSWORD: 'Permintaan reset sandi',
  RESET_PASSWORD: 'Reset sandi',
  CHANGE_PASSWORD: 'Ubah kata sandi',
  CONFIG_UPDATE: 'Ubah konfigurasi',
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Jakarta',
  }).format(new Date(value));
}

function prettyJson(value: unknown) {
  return value === null || value === undefined
    ? 'Tidak ada detail perubahan.'
    : JSON.stringify(value, null, 2);
}

export function AuditLogWorkspace() {
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [aksi, setAksi] = useState('');
  const [entitas, setEntitas] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<AuditLogRecord | null>(null);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [searchInput]);
  useEffect(() => setPage(1), [aksi, entitas, from, to]);

  const listQuery = useQuery({
    queryKey: ['audit-log', { search, aksi, entitas, from, to, page }],
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page), pageSize: '10' });
      if (search) params.set('search', search);
      if (aksi.trim()) params.set('aksi', aksi.trim());
      if (entitas.trim()) params.set('entitas', entitas.trim());
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      return (await axiosClient.get<{ data: AuditListResult }>(`/audit-log?${params.toString()}`))
        .data.data;
    },
  });

  const items = listQuery.data?.items ?? [];
  const pagination = listQuery.data?.pagination;

  return (
    <section className="space-y-4" aria-label="Riwayat Audit Sistem">
      <DashboardSurface className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div>
          <h2 className="text-sm font-bold text-card-foreground">Riwayat Aktivitas</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Catatan perubahan dan aktivitas sistem tersimpan sebagai riwayat baca-saja.
          </p>
        </div>
        <Badge variant="secondary">{pagination?.total ?? 0} catatan</Badge>
      </DashboardSurface>

      <DashboardSurface className="space-y-3 p-4 sm:p-5">
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1.3fr)_repeat(4,minmax(130px,0.7fr))]">
          <label className="relative sm:col-span-2 xl:col-span-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              className="pl-9"
              placeholder="Cari pengguna, aksi, entitas, IP..."
              aria-label="Cari audit log"
            />
          </label>
          <Input
            value={aksi}
            onChange={(event) => setAksi(event.target.value)}
            className={inputClass}
            placeholder="Filter aksi"
            aria-label="Filter aksi"
          />
          <Input
            value={entitas}
            onChange={(event) => setEntitas(event.target.value)}
            className={inputClass}
            placeholder="Filter entitas"
            aria-label="Filter entitas"
          />
          <Input
            type="date"
            value={from}
            onChange={(event) => setFrom(event.target.value)}
            className={inputClass}
            aria-label="Tanggal mulai"
          />
          <Input
            type="date"
            value={to}
            onChange={(event) => setTo(event.target.value)}
            className={inputClass}
            aria-label="Tanggal akhir"
          />
        </div>

        {listQuery.isError ? (
          <div className="rounded-xl border border-destructive/25 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            Audit Log gagal dimuat. Periksa koneksi lalu coba lagi.
          </div>
        ) : null}
        <DashboardTableViewport>
          <table className="apm-data-table min-w-[900px]">
            <thead>
              <tr>
                <th className="px-4 py-3 font-bold">Waktu</th>
                <th className="px-4 py-3 font-bold">Pengguna</th>
                <th className="px-4 py-3 font-bold">Aksi</th>
                <th className="px-4 py-3 font-bold">Entitas</th>
                <th className="px-4 py-3 font-bold">IP</th>
                <th className="px-4 py-3 text-right font-bold">Detail</th>
              </tr>
            </thead>
            <tbody>
              {listQuery.isLoading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    Memuat riwayat audit...
                  </td>
                </tr>
              ) : listQuery.isError ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">
                    Riwayat belum dapat ditampilkan.
                  </td>
                </tr>
              ) : items.length ? (
                items.map((item) => (
                  <tr key={item.id} className="text-card-foreground">
                    <td className="px-4 py-3 whitespace-nowrap">{formatDate(item.waktu)}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{item.pengguna?.nama ?? 'Sistem'}</p>
                      {item.pengguna?.email ? (
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {item.pengguna.email}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={
                          item.aksi === 'DELETE'
                            ? 'destructive'
                            : item.aksi === 'CREATE'
                              ? 'default'
                              : 'secondary'
                        }
                      >
                        {actionLabels[item.aksi] ?? item.aksi.replaceAll('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold">{item.entitas}</p>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        ID: {item.entitasId ?? '—'}
                      </p>
                    </td>
                    <td className="px-4 py-3 tabular-nums">{item.ipAddress ?? '—'}</td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSelected(item)}
                        aria-label={`Lihat detail catatan ${item.id}`}
                      >
                        <Eye className="size-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center">
                    <ClipboardList className="mx-auto size-6 text-muted-foreground" />
                    <p className="mt-2 font-semibold text-card-foreground">
                      Tidak ada catatan audit
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Ubah pencarian atau rentang tanggal untuk melihat catatan lainnya.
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
              ? `${pagination.total} catatan · Halaman ${pagination.page} dari ${Math.max(1, pagination.totalPages)}`
              : 'Riwayat Audit'}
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

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-3xl">
          <DialogHeader>
            <DialogTitle>Detail Catatan Audit</DialogTitle>
            <DialogDescription>
              {selected
                ? `${formatDate(selected.waktu)} · ${selected.pengguna?.nama ?? 'Sistem'} · ${selected.aksi} ${selected.entitas}`
                : ''}
            </DialogDescription>
          </DialogHeader>
          {selected ? (
            <div className="grid gap-4 md:grid-cols-2">
              <section className="min-w-0">
                <h3 className="mb-2 text-xs font-bold text-card-foreground">Nilai lama</h3>
                <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-border bg-secondary/50 p-3 text-[10px] leading-relaxed text-card-foreground">
                  {prettyJson(selected.nilaiLama)}
                </pre>
              </section>
              <section className="min-w-0">
                <h3 className="mb-2 text-xs font-bold text-card-foreground">Nilai baru</h3>
                <pre className="max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-border bg-secondary/50 p-3 text-[10px] leading-relaxed text-card-foreground">
                  {prettyJson(selected.nilaiBaru)}
                </pre>
              </section>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Tutup
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
