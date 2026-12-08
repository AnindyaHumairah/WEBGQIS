import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { APP_SESSION_COOKIE_REFRESH } from '@/configs/cookies.config';
import PrivateProviders from '@/core/providers/private.provider';
import { getAuthenticatedUser } from '@/lib/auth/rbac';
import { isMaintenanceModeEnabled } from '@/lib/system-settings/data';

export default async function PrivateLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();
  if (!user) {
    const refreshCookie = (await cookies()).get(APP_SESSION_COOKIE_REFRESH)?.value;
    if (refreshCookie) redirect('/session-renew?next=%2Fdashboard');
    redirect('/login');
  }
  if (user.role === 'PETUGAS' && await isMaintenanceModeEnabled()) redirect('/maintenance');

  return <PrivateProviders>{children}</PrivateProviders>;
}
