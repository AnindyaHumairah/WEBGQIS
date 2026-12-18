import type { Metadata } from 'next';
import { KeyRound } from 'lucide-react';
import { redirect } from 'next/navigation';

import { ChangePasswordForm } from '@/components/dashboard/ChangePasswordForm';
import { DashboardPageHeader, DashboardSurface } from '@/components/dashboard/DashboardUi';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { getAuthenticatedUser } from '@/lib/auth/rbac';

export const metadata: Metadata = {
  title: 'Ubah Kata Sandi',
};

export default async function ChangePasswordPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');

  return (
    <DashboardShell user={user} role={user.role}>
      <main className="mx-auto w-full max-w-3xl space-y-5">
        <DashboardPageHeader
          title="Ubah Kata Sandi"
          description={`Perbarui kata sandi akun ${user.email}. Anda akan tetap berada di dashboard setelah menyimpan perubahan.`}
          icon={KeyRound}
          eyebrow="Keamanan akun"
          backHref="/dashboard/profil"
          backLabel="Kembali ke profil"
        />

        <DashboardSurface className="p-5 sm:p-7">
          <ChangePasswordForm />
        </DashboardSurface>
      </main>
    </DashboardShell>
  );
}
