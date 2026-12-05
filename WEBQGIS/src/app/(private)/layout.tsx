import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import PrivateProviders from '@/core/providers/private.provider';
import { APP_SESSION_COOKIE_REFRESH } from '@/configs/cookies.config';
import { getAuthenticatedUser } from '@/lib/auth/rbac';

export default async function PrivateLayout({ children }: { children: React.ReactNode }) {
  const user = await getAuthenticatedUser();
  if (!user) {
    const refreshCookie = (await cookies()).get(APP_SESSION_COOKIE_REFRESH)?.value;
    if (refreshCookie) redirect('/session-renew?next=%2Fdashboard');
    redirect('/login');
  }

  return <PrivateProviders>{children}</PrivateProviders>;
}
