'use client';

import { Zap } from 'lucide-react';
import React from 'react';

import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';

export interface AuthBrandHeaderProps {
  title: string;
  description: string;
}

export function AuthBrandHeader({ title, description }: AuthBrandHeaderProps) {
  const { settings } = usePublicSystemSettings();
  return (
    <div className="flex flex-col gap-2 text-left">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
        <Zap className="size-3.5" />
        <span>{settings.appName} · PLN UID ACEH</span>
      </div>
      <h1 className="text-foreground text-2xl font-bold tracking-tight">{title}</h1>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
}
