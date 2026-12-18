'use client';

import React from 'react';

import { BrandMark } from '@/components/brand/BrandMark';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';

export interface AuthBrandHeaderProps {
  title: string;
  description: string;
}

export function AuthBrandHeader({ title, description }: AuthBrandHeaderProps) {
  const { settings } = usePublicSystemSettings();
  return (
    <div className="flex flex-col gap-3 text-left">
      <div className="inline-flex w-fit max-w-full min-w-0 items-center gap-2.5 overflow-hidden rounded-full border border-border bg-background/75 px-3 py-2 shadow-sm sm:gap-3 sm:px-4">
        <BrandMark type="power-map" size={28} className="size-6 sm:size-7" />
        <span className="h-7 w-px shrink-0 bg-border" aria-hidden="true" />
        <BrandMark type="pln" size={28} className="size-6 sm:size-7" />
        <span className="min-w-0 truncate text-[0.65rem] font-extrabold tracking-wide text-foreground sm:text-xs">
          {settings.appName} · PLN UID ACEH
        </span>
      </div>
      <h1 className="text-foreground text-2xl font-extrabold tracking-tight sm:text-3xl">
        {title}
      </h1>
      <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
    </div>
  );
}
