import { redirect } from 'next/navigation';

import { DashboardShell } from '@/components/dashboard/DashboardShell';
import {
  DashboardWelcome,
  GenerationMix,
  StatCards,
} from '@/components/dashboard/DashboardWidgets';
import { InfrastructureMapPreview } from '@/components/dashboard/InfrastructureMapPreview';
import { getAuthenticatedUser } from '@/lib/auth/rbac';
import { getAdminDashboardData } from '@/lib/dashboard/dashboard-data';

export default async function AdminDashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');
  if (user.role !== 'ADMIN') redirect('/dashboard/petugas');

  const data = await getAdminDashboardData();
  const currentDate = new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'full',
    timeZone: 'Asia/Jakarta',
  }).format(new Date());

  return (
    <DashboardShell user={user} role="ADMIN">
      <div className="min-w-0 space-y-4 sm:space-y-5">
        <DashboardWelcome name={user.nama} role="ADMIN" date={currentDate} />

        <StatCards stats={data.stats} />

        <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <InfrastructureMapPreview />
          <GenerationMix kinds={data.kinds} />
        </div>
      </div>
    </DashboardShell>
  );
}
