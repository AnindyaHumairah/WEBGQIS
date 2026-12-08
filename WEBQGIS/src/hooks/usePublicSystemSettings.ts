'use client';

import { useQuery } from '@tanstack/react-query';

import { axiosClient } from '@/lib/http/axios-client';
import { DEFAULT_SYSTEM_SETTINGS, type PublicSystemSettings } from '@/lib/system-settings/config';

export function usePublicSystemSettings() {
  const query = useQuery({
    queryKey: ['system-settings', 'public'],
    queryFn: async () => (await axiosClient.get<{ data: PublicSystemSettings }>('/pengaturan/public')).data.data,
    staleTime: 30_000,
    retry: 1,
  });

  return { ...query, settings: query.data ?? DEFAULT_SYSTEM_SETTINGS };
}
