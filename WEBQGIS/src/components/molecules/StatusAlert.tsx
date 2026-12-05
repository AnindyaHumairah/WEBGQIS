import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import React from 'react';

import { cn } from '@/utils/classname';

export interface StatusAlertProps {
  variant: 'success' | 'error' | 'info';
  message: string;
  className?: string;
}

const variantStyles: Record<StatusAlertProps['variant'], string> = {
  success: 'border-success/25 bg-success text-success-foreground',
  error: 'border-destructive/25 bg-destructive text-destructive-foreground',
  info: 'border-info/25 bg-info text-info-foreground',
};

const variantIcons: Record<StatusAlertProps['variant'], React.ReactNode> = {
  success: <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success-foreground" />,
  error: <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive-foreground" />,
  info: <Info className="mt-0.5 size-4 shrink-0 text-info-foreground" />,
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
