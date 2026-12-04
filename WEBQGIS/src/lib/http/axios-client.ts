import axios, { AxiosError } from 'axios';

import type { TResponse } from '@/pkg/react-query/mutation-wrapper.type';

export const axiosClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<TResponse<null>>) => {
    const serverPayload = error.response?.data;

    const normalizedError: TResponse<null> = serverPayload ?? {
      data: null,
      message: error.message || 'Terjadi kesalahan jaringan. Silakan coba lagi.',
      code: error.response?.status ?? 500,
      status: 'error',
      errors: null,
    };

    return Promise.reject(normalizedError);
  }
);
