'use client';

import Link from 'next/link';
import React from 'react';

import { Card, CardContent } from '@/components/atoms';
import { BrandMark } from '@/components/brand/BrandMark';
import ThemeToggle from '@/core/components/theme-toggle';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';

export interface AuthTemplateProps {
  children: React.ReactNode;
}

function AcehMosqueSilhouette() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 440 180"
      className="pointer-events-none absolute bottom-5 left-1/2 hidden w-[min(90%,30rem)] -translate-x-1/2 text-primary opacity-[0.13] lg:block"
      fill="currentColor"
    >
      <path d="M44 104h352v76H44z" />
      <path d="M72 104c0-25 17-43 39-56 22 13 39 31 39 56zm109 0c0-34 18-59 39-75 21 16 39 41 39 75zm109 0c0-25 17-43 39-56 22 13 39 31 39 56z" />
      <path d="M105 44c-2-8-1-14 6-19 7 5 8 11 6 19zm101-15c-2-9 0-16 14-25 14 9 16 16 14 25zm101 15c-2-8-1-14 6-19 7 5 8 11 6 19z" />
      <path d="M18 180V96h17v84zm387 0V96h17v84zM211 180v-51h18v51z" />
      <path
        d="M81 119h16v25H81zm38 0h16v25h-16zm92 0h18v25h-18zm92 0h16v25h-16zm38 0h16v25h-16z"
        fill="var(--card)"
      />
    </svg>
  );
}

function DecorativeWaves() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1600 260"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-36 w-full sm:h-48 lg:h-56"
    >
      <path
        d="M0 110c220 35 358 104 600 91 235-13 326-112 551-96 195 14 307 96 449 96v59H0z"
        fill="var(--info)"
        fillOpacity=".55"
      />
      <path
        d="M0 176c204 5 361 56 590 44 220-12 350-76 567-61 180 12 303 72 443 72v29H0z"
        fill="var(--primary)"
        fillOpacity=".2"
      />
      <path d="M700 238c226-18 360-91 543-79 157 10 247 54 357 63v38H700z" fill="var(--primary)" />
      <path d="M1002 260c185-48 293-125 427-120 68 3 124 22 171 40v80z" fill="var(--accent)" />
    </svg>
  );
}

export function AuthTemplate({ children }: AuthTemplateProps) {
  const { settings } = usePublicSystemSettings();

  return (
    <div className="relative isolate min-h-svh overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-64 z-0 hidden size-[44rem] rounded-bl-[100%] bg-info/50 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 -top-52 z-0 hidden size-[39rem] rounded-bl-[100%] bg-primary/15 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-44 z-0 hidden size-[32rem] rounded-bl-[100%] bg-accent lg:block"
      />
      <DecorativeWaves />

      <header className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8 sm:py-6 lg:px-12">
        <Link
          href="/home"
          className="inline-flex min-w-0 items-center gap-2.5"
          aria-label="PLN UID Aceh"
        >
          <BrandMark type="pln" size={54} priority className="size-11 sm:size-[54px]" />
          <span className="text-xs font-black tracking-[0.15em] text-primary sm:text-xl sm:tracking-[0.2em]">
            PLN
          </span>
          <span className="h-9 w-px bg-border" aria-hidden="true" />
          <span className="whitespace-nowrap text-sm font-semibold text-foreground sm:text-base">
            UID Aceh
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-7 px-5 pb-16 pt-4 sm:px-8 sm:pb-20 lg:min-h-[calc(100svh-6.5rem)] lg:grid-cols-[0.88fr_1.12fr] lg:gap-8 lg:px-12 lg:pb-24 lg:pt-0 xl:grid-cols-[0.92fr_1.08fr] xl:gap-12">
        <section className="relative flex flex-col items-center justify-center py-2 text-center lg:min-h-[38rem] lg:pb-24">
          <div className="relative z-10 grid size-48 place-items-center sm:size-56 lg:size-[17rem] xl:size-[19rem]">
            <BrandMark type="power-map" size={304} priority className="size-full drop-shadow-lg" />
          </div>
          <h1 className="relative z-10 mt-1 text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-3xl xl:text-4xl">
            {settings.appName}
          </h1>
          <span className="relative z-10 mt-4 h-1 w-32 rounded-full bg-accent sm:w-40" />
          <p className="relative z-10 mt-5 max-w-md text-base leading-relaxed text-foreground/90 sm:text-lg lg:text-xl">
            Sistem Pemetaan dan Monitoring Infrastruktur Kelistrikan PLN UID Aceh
          </p>
          <AcehMosqueSilhouette />
        </section>

        <section className="flex w-full items-center justify-center lg:py-8">
          <Card className="w-full max-w-[700px] overflow-hidden rounded-[2rem] border-border/70 bg-card/95 text-card-foreground shadow-2xl shadow-primary/10 backdrop-blur-sm">
            <CardContent className="p-6 sm:p-8 lg:p-10">{children}</CardContent>
          </Card>
        </section>
      </main>

      <footer className="relative z-10 mx-auto hidden w-full max-w-[1600px] px-12 pb-4 text-xs text-muted-foreground lg:block">
        © {new Date().getFullYear()} {settings.appName} · PT PLN (Persero) UID Aceh
      </footer>
    </div>
  );
}
