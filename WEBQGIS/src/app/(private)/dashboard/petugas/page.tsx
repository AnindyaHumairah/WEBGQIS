import { redirect } from 'next/navigation';

import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { DashboardWelcome, StatCards } from '@/components/dashboard/DashboardWidgets';
import { PetugasDashboardOverview } from '@/components/dashboard/PetugasDashboardOverview';
import { getAuthenticatedUser } from '@/lib/auth/rbac';
import { getPetugasDashboardData } from '@/lib/dashboard/dashboard-data';

export default async function PetugasDashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');
  if (user.role !== 'PETUGAS') redirect('/dashboard/admin');

  const data = await getPetugasDashboardData(user.id);
  const currentDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'full',
    timeZone: 'Asia/Jakarta',
  }).format(new Date());

  return (
    <DashboardShell user={user} role="PETUGAS">
      <div className="min-w-0 space-y-4 sm:space-y-5">
        <DashboardWelcome name={user.nama} role="PETUGAS" date={currentDate} />

        <StatCards stats={data.stats} />

        <PetugasDashboardOverview
          profile={data.profile}
        />
      </div>
    </DashboardShell>
  );
}
