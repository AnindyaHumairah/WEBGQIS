import { MapPin, ShieldCheck, Zap } from 'lucide-react';
import React from 'react';

import { Card, CardContent } from '@/components/atoms';

export interface AuthTemplateProps {
  children: React.ReactNode;
}

export function AuthTemplate({ children }: AuthTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-slate-50 lg:grid lg:grid-cols-12">
      {/* Left Brand Panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#003E7E] via-[#005EB8] to-[#0284C7] p-10 text-white lg:col-span-5 lg:flex">
        <div className="relative z-10 flex flex-col gap-3">
          <div className="inline-flex w-fit items-center gap-2 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold tracking-wide backdrop-blur-sm">
            <Zap className="size-4 text-amber-300" />
            <span>PT PLN (PERSERO) UID ACEH</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">ACEH POWER MAP</h2>
          <p className="max-w-md text-sm leading-relaxed text-sky-100">
            Sistem Informasi Geografis (WebGIS) terpadu untuk pemetaan dan pengelolaan infrastruktur
            ketenagalistrikan di wilayah Provinsi Aceh.
          </p>
        </div>

        <div className="relative z-10 flex flex-col gap-4 rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-5 shrink-0 text-amber-300" />
            <div>
              <p className="text-sm font-semibold">Pemetaan Infrastruktur Spasial</p>
              <p className="text-xs text-sky-100/90">
                Gardu Induk, Pembangkit Listrik, dan Jaringan Transmisi berbasis GeoJSON.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-300" />
            <div>
              <p className="text-sm font-semibold">Kontrol Akses Berbasis Peran</p>
              <p className="text-xs text-sky-100/90">
                Pemisahan hak akses Admin, Petugas, dan Viewer dengan pencatatan audit.
              </p>
            </div>
          </div>
        </div>

        <p className="relative z-10 text-xs text-sky-100/80">
          © {new Date().getFullYear()} ACEH POWER MAP · PT PLN (Persero) UID Aceh
        </p>
      </aside>

      {/* Right Form Panel */}
      <section className="flex min-h-screen items-center justify-center p-4 sm:p-8 lg:col-span-7">
        <Card className="w-full max-w-md border-slate-200 bg-white shadow-sm">
          <CardContent className="pt-2">{children}</CardContent>
        </Card>
      </section>
    </div>
  );
}
