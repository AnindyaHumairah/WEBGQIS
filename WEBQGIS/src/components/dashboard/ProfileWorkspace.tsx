'use client';

import { useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { BadgeCheck, KeyRound, Mail, Pencil, Save, UserRound, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

import { Badge, Button, Input, Label } from '@/components/atoms';
import { ChangePasswordForm } from '@/components/dashboard/ChangePasswordForm';
import type { DashboardRole } from '@/configs/dashboard-sections';
import { queryKey } from '@/configs/query-key';
import { useAppDispatch } from '@/hooks/dispatch/dispatch';
import { axiosClient } from '@/lib/http/axios-client';
import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';
import { setCurrentUser } from '@/stores/authSlice/authSlice';
import type { AuthUser } from '@/types/api';

function initialsFromName(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function ProfileWorkspace({ user, role }: { user: AuthUser; role: DashboardRole }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const [profile, setProfile] = useState(user);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.nama);
  const [email, setEmail] = useState(user.email);
  const [saving, setSaving] = useState(false);
  const [passwordFormOpen, setPasswordFormOpen] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(false);
  const roleLabel = role === 'ADMIN' ? 'Administrator' : 'Petugas';
  const accountStatus = profile.statusAkun ?? (profile.aktif ? 'AKTIF' : 'NONAKTIF');
  const accountStatusLabel =
    accountStatus === 'PENDING' ? 'Pending' : accountStatus === 'AKTIF' ? 'Aktif' : 'Nonaktif';

  useEffect(() => {
    setProfile(user);
    setName(user.nama);
    setEmail(user.email);
  }, [user]);

  function cancelEditing() {
    setName(profile.nama);
    setEmail(profile.email);
    setEditing(false);
  }

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedName.length < 2 || normalizedName.length > 150) {
      toast.error('Nama lengkap harus terdiri dari 2 sampai 150 karakter.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 150) {
      toast.error('Masukkan alamat email yang valid.');
      return;
    }

    setSaving(true);
    try {
      const response = await axiosClient.patch<TResponse<{ user: AuthUser }>>('/auth/profile', {
        nama: normalizedName,
        email: normalizedEmail,
      });
      const updatedUser = response.data.data?.user;
      if (!updatedUser) throw new Error('Data profil terbaru tidak diterima dari server.');

      setProfile(updatedUser);
      setName(updatedUser.nama);
      setEmail(updatedUser.email);
      setEditing(false);
      dispatch(setCurrentUser(updatedUser));
      queryClient.setQueryData(queryKey.auth.me(), updatedUser);
      router.refresh();
      toast.success(response.data.message || 'Profil berhasil diperbarui.');
    } catch (error) {
      const message =
        error instanceof AxiosError &&
        error.response?.data &&
        typeof error.response.data.message === 'string'
          ? error.response.data.message
          : error instanceof Error
            ? error.message
            : 'Profil gagal diperbarui. Silakan coba kembali.';
      toast.error(message);
    } finally {
      setSaving(false);
    }
  }

  const roleDescription =
    role === 'ADMIN'
      ? 'Anda dapat mengelola infrastruktur, akun petugas, dan aktivitas sistem.'
      : 'Anda dapat mengelola dan meninjau data infrastruktur sesuai hak akses saat ini.';

  return (
    <section className="space-y-4" aria-label="Profil pengguna">
      <div className="grid gap-4 lg:grid-cols-[minmax(260px,0.8fr)_minmax(0,1.2fr)]">
        <article className="apm-surface flex flex-col items-center p-6 text-center sm:p-8">
          <span className="grid size-20 place-items-center rounded-full border-4 border-card bg-primary text-2xl font-black text-primary-foreground shadow-lg shadow-primary/15 sm:size-24 sm:text-3xl">
            {initialsFromName(profile.nama)}
          </span>
          <h2 className="mt-4 break-words text-xl font-black text-foreground sm:text-2xl">
            {profile.nama}
          </h2>
          <p className="mt-1 break-all text-sm text-muted-foreground">{profile.email}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            <UserRound className="size-3.5" />
            {roleLabel}
          </span>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            {roleDescription}
          </p>
        </article>

        <article className="apm-surface p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                <UserRound className="size-5" />
              </span>
              <div>
                <h2 className="font-bold text-card-foreground">Informasi akun</h2>
                <p className="text-xs text-muted-foreground">Perbarui nama dan email akun Anda.</p>
              </div>
            </div>
            {!editing ? (
              <Button type="button" variant="outline" onClick={() => setEditing(true)}>
                <Pencil /> Edit Profil
              </Button>
            ) : null}
          </div>

          <form onSubmit={saveProfile} className="mt-2" noValidate>
            <div className="divide-y divide-border/70">
              <div className="grid gap-2 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                <Label htmlFor="profile-name" className="text-sm text-muted-foreground">
                  Nama lengkap
                </Label>
                {editing ? (
                  <Input
                    id="profile-name"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={150}
                    required
                    disabled={saving}
                  />
                ) : (
                  <p className="break-words text-sm font-semibold text-card-foreground">
                    {profile.nama}
                  </p>
                )}
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                <Label htmlFor="profile-email" className="text-sm text-muted-foreground">
                  Email
                </Label>
                {editing ? (
                  <Input
                    id="profile-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    maxLength={150}
                    required
                    disabled={saving}
                  />
                ) : (
                  <p className="break-all text-sm font-semibold text-card-foreground">
                    {profile.email}
                  </p>
                )}
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                <span className="text-sm text-muted-foreground">Username</span>
                <p className="break-all text-sm font-semibold text-card-foreground">
                  {profile.identitasLogin || 'Belum ditetapkan'}
                </p>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                <span className="text-sm text-muted-foreground">Role</span>
                <p className="text-sm font-semibold text-card-foreground">{roleLabel}</p>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-center">
                <span className="text-sm text-muted-foreground">Status akun</span>
                <p>
                  <Badge variant={accountStatus === 'AKTIF' ? 'default' : 'outline'}>
                    {accountStatusLabel}
                  </Badge>
                </p>
              </div>
            </div>
            {editing ? (
              <div className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={cancelEditing} disabled={saving}>
                  <X /> Batal
                </Button>
                <Button type="submit" disabled={saving}>
                  <Save /> {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
                </Button>
              </div>
            ) : null}
          </form>
        </article>
      </div>

      <article className="apm-surface p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-info/20 text-info-foreground">
              <KeyRound className="size-5" />
            </span>
            <div>
              <h2 className="font-bold text-card-foreground">Ganti Password</h2>
              <p className="text-xs text-muted-foreground">
                Buka form untuk memperbarui password akun Anda.
              </p>
            </div>
          </div>
          {!passwordFormOpen ? (
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setPasswordChanged(false);
                setPasswordFormOpen(true);
              }}
            >
              <KeyRound /> Ganti Password
            </Button>
          ) : null}
        </div>
        {passwordChanged ? (
          <p className="mt-4 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm font-medium text-success-foreground">
            Password berhasil diperbarui.
          </p>
        ) : null}
        {passwordFormOpen ? (
          <div className="mt-5 border-t border-border pt-5">
            <ChangePasswordForm
              onCancel={() => setPasswordFormOpen(false)}
              onSuccess={() => {
                setPasswordFormOpen(false);
                setPasswordChanged(true);
              }}
            />
          </div>
        ) : null}
      </article>

      <article className="flex items-start gap-3 rounded-2xl border border-info/30 bg-info/10 p-4 text-sm text-info-foreground">
        <Mail className="mt-0.5 size-4 shrink-0" />
        <p className="leading-relaxed">
          Email digunakan untuk masuk dan pemulihan akun. Username, role, dan status akun hanya
          dapat dikelola oleh sistem.
        </p>
        <BadgeCheck className="ml-auto size-4 shrink-0" aria-hidden="true" />
      </article>
    </section>
  );
}
