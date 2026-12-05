'use client';

import { useQueryClient } from '@tanstack/react-query';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';

import { queryKey } from '@/configs/query-key';
import { useCurrentUserQuery } from '@/hooks/auth/useAuth';
import { useAppDispatch } from '@/hooks/dispatch/dispatch';
import { refreshSession } from '@/lib/http/axios-client';
import { logout, setCurrentUser } from '@/stores/authSlice/authSlice';
import type { RootState } from '@/stores/store';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);

  const { data: serverUser, isFetched } = useCurrentUserQuery(pathname !== '/session-renew');

  React.useEffect(() => {
    if (!isFetched) return;

    if (serverUser) {
      dispatch(setCurrentUser(serverUser));
    } else if (currentUser) {
      dispatch(logout());
    }
  }, [isFetched, serverUser, currentUser, dispatch]);

  React.useEffect(() => {
    if (!serverUser) return;

    const refreshTimer = window.setInterval(() => {
      void refreshSession().catch((error: { code?: number }) => {
        if (error.code === 401) {
          dispatch(logout());
          queryClient.setQueryData(queryKey.auth.me(), null);
          const publicRoute = ['/login', '/register', '/forgot-password', '/reset-password', '/session-renew', '/home']
            .some((route) => window.location.pathname.startsWith(route));
          if (!publicRoute) router.replace('/login?expired=1');
        }
      });
    }, 12 * 60 * 1000);

    return () => window.clearInterval(refreshTimer);
  }, [serverUser, dispatch, queryClient, router]);

  return <>{children}</>;
}
