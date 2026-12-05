import { redirect, notFound } from 'next/navigation';

import { DashboardSectionView } from '@/components/dashboard/DashboardSectionView';
import { getDashboardSection } from '@/configs/dashboard-sections';
import { getAuthenticatedUser } from '@/lib/auth/rbac';

export default async function DashboardSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const [{ section: slug }, user] = await Promise.all([params, getAuthenticatedUser()]);
  if (!user) redirect('/login');

  const section = getDashboardSection(slug);
  if (!section) notFound();
  if (!section.roles.some((allowedRole) => allowedRole === user.role)) {
    redirect(user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas');
  }

  return <DashboardSectionView user={user} role={user.role} section={section} />;
}
