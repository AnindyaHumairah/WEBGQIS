'use client';

import { LoaderCircle, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import { axiosClient } from '@/lib/http/axios-client';

export default function SessionRenewPage() {
  const router = useRouter();
  const { settings } = usePublicSystemSettings();
  const [message, setMessage] = React.useState('Memperbarui sesi aman Anda...');

  React.useEffect(() => {
    let active = true;
    const nextParam = new URLSearchParams(window.location.search).get('next');
    const next = nextParam?.startsWith('/') && !nextParam.startsWith('//') ? nextParam : '/dashboard';

    axiosClient.post('/auth/refresh')
      .then(() => {
        if (active) router.replace(next);
      })
      .catch(() => {
        if (!active) return;
        setMessage('Sesi Anda sudah berakhir. Silakan masuk kembali.');
        window.setTimeout(() => router.replace('/login?expired=1'), 900);
      });

    return () => { active = false; };
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 text-center text-card-foreground shadow-xl">
        <div className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
          {message.startsWith('Memperbarui') ? <LoaderCircle className="size-7 animate-spin" /> : <ShieldCheck className="size-7" />}
        </div>
        <h1 className="text-xl font-bold text-foreground">{settings.appName}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{message}</p>
      </div>
    </main>
  );
}
