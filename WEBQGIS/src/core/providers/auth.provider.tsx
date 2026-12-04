'use client';

import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import { useSelector } from 'react-redux';

import { useCurrentUserQuery } from '@/hooks/auth/useAuth';
import { useAppDispatch } from '@/hooks/dispatch/dispatch';
import { logout, setCurrentUser } from '@/stores/authSlice/authSlice';
import type { RootState } from '@/stores/store';

const AUTH_PAGES = ['/login', '/register', '/forgot-password', '/reset-password'];
const PUBLIC_PAGES = ['/home'];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const currentUser = useSelector((state: RootState) => state.auth.currentUser);

  const { data: serverUser, isFetched } = useCurrentUserQuery();

  React.useEffect(() => {
    if (!isFetched) return;

    if (serverUser) {
      dispatch(setCurrentUser(serverUser));
    } else if (currentUser) {
      dispatch(logout());
    }
  }, [isFetched, serverUser, currentUser, dispatch]);

  React.useEffect(() => {
    if (!isFetched || !pathname) return;

    const isAuthPage = AUTH_PAGES.some((route) => pathname.startsWith(route));
    const isPublicPage = PUBLIC_PAGES.some((route) => pathname.startsWith(route));
    const isAuthenticated = Boolean(serverUser);

    if (!isAuthenticated && !isAuthPage && !isPublicPage) {
      router.replace('/login');
      return;
    }

    if (isAuthenticated && (pathname.startsWith('/login') || pathname.startsWith('/register'))) {
      router.replace('/home');
    }
  }, [isFetched, pathname, serverUser, router]);

  return <>{children}</>;
}
