import { Zap } from 'lucide-react';
import React from 'react';

export interface AuthBrandHeaderProps {
  title: string;
  description: string;
}

export function AuthBrandHeader({ title, description }: AuthBrandHeaderProps) {
  return (
    <div className="flex flex-col gap-2 text-left">
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#005EB8]/20 bg-[#005EB8]/5 px-3 py-1 text-xs font-semibold text-[#005EB8]">
        <Zap className="size-3.5" />
        <span>ACEH POWER MAP · PLN UID ACEH</span>
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
