'use client';

import { MapPin, ShieldCheck, Zap } from 'lucide-react';
import React from 'react';

import { Card, CardContent } from '@/components/atoms';
import ThemeToggle from '@/core/components/theme-toggle';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';

export interface AuthTemplateProps {
  children: React.ReactNode;
}

export function AuthTemplate({ children }: AuthTemplateProps) {
  const { settings } = usePublicSystemSettings();
  return (
    <div className="relative min-h-screen w-full bg-background lg:grid lg:grid-cols-12">
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggle />
      </div>
      {/* Left Brand Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground lg:col-span-5 lg:flex">
        <div className="relative z-10 flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary-foreground/15 px-3 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            <Zap className="size-4 text-primary-foreground" />
            <span>PT PLN (PERSERO) UID ACEH</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">{settings.appName}</h2>
          <p className="max-w-md text-sm leading-relaxed text-primary-foreground">
            {settings.appDescription}
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-4 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-5 backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-primary-foreground" />
            <div>
              <p className="text-sm font-semibold">Pemetaan Infrastruktur Spasial</p>
              <p className="text-primary-foreground text-xs">
                Gardu Induk, Pembangkit Listrik, dan Jaringan Transmisi berbasis GeoJSON.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary-foreground" />
            <div>
              <p className="text-sm font-semibold">Kontrol Akses Berbasis Peran</p>
              <p className="text-primary-foreground text-xs">
                Pemisahan hak akses Admin dan Petugas dengan pencatatan audit.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-primary-foreground text-xs">
          © {new Date().getFullYear()} {settings.appName} · PT PLN (Persero) UID Aceh
        </p>
      </aside>

      {/* Right Form Panel */}
      <section className="flex min-h-screen items-center justify-center p-4 sm:p-8 lg:col-span-7">
        <Card className="w-full max-w-md border-border bg-card text-card-foreground shadow-sm">
          <CardContent className="pt-2">{children}</CardContent>
        </Card>
      </section>
    </div>
  );
}
