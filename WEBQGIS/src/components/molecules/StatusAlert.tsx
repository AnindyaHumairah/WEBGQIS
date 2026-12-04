import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import React from 'react';

import { cn } from '@/utils/classname';

export interface StatusAlertProps {
  variant: 'success' | 'error' | 'info';
  message: string;
  className?: string;
}

const variantStyles: Record<StatusAlertProps['variant'], string> = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  error: 'border-red-200 bg-red-50 text-red-800',
  info: 'border-sky-200 bg-sky-50 text-sky-800',
};

const variantIcons: Record<StatusAlertProps['variant'], React.ReactNode> = {
  success: <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />,
  error: <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" />,
  info: <Info className="mt-0.5 size-4 shrink-0 text-sky-600" />,
};

export function StatusAlert({ variant, message, className }: StatusAlertProps) {
  return (
    <div
      role="status"
      className={cn(
        'flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm',
        variantStyles[variant],
        className
      )}
    >
      {variantIcons[variant]}
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
