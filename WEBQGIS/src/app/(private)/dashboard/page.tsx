import { redirect } from 'next/navigation';

import { getAuthenticatedUser } from '@/lib/auth/rbac';

export default async function DashboardIndexPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect('/login');
  if (user.role === 'ADMIN') redirect('/dashboard/admin');
  redirect('/dashboard/petugas');
}
