import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';

import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';

type RetryableRequestConfig = InternalAxiosRequestConfig & { _retry?: boolean };

export const axiosClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

let refreshRequest: Promise<void> | null = null;

const REFRESH_LOCK_NAME = 'aceh-power-map-session-refresh';

export function refreshSession(): Promise<void> {
  if (!refreshRequest) {
    refreshRequest = (async () => {
      const request = () => axiosClient.post('/auth/refresh').then(() => undefined);

      if (typeof navigator !== 'undefined' && navigator.locks) {
        await navigator.locks.request(REFRESH_LOCK_NAME, request);
        return;
      }

      await request();
    })().finally(() => {
      refreshRequest = null;
    });
  }

  return refreshRequest;
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<TResponse<null>>) => {
    const config = error.config as RetryableRequestConfig | undefined;
    const url = config?.url ?? '';
    const isAuthFlow = [
      '/auth/login',
      '/auth/register',
      '/auth/refresh',
      '/auth/logout',
      '/auth/forgot-password',
      '/auth/reset-password',
      '/auth/resend-verification',
    ].some((path) => url.includes(path));

    if (error.response?.status === 401 && config && !config._retry && !isAuthFlow) {
      config._retry = true;
      try {
        await refreshSession();
        return axiosClient.request(config);
      } catch {
        if (typeof window !== 'undefined') {
          const publicRoutes = ['/login', '/register', '/forgot-password', '/reset-password', '/session-renew', '/home'];
          if (!publicRoutes.some((route) => window.location.pathname.startsWith(route))) {
            window.location.assign('/login?expired=1');
          }
        }
      }
    }

    const serverPayload = error.response?.data;
    const normalizedError: TResponse<null> = serverPayload ?? {
      data: null,
      message: error.message || 'Terjadi kesalahan jaringan. Silakan coba lagi.',
      code: error.response?.status ?? 500,
      status: 'error',
      errors: null,
    };
    return Promise.reject(normalizedError);
  },
);
