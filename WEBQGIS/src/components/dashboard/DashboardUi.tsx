import { ArrowLeft, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';

import { cn } from '@/utils/classname';

export function DashboardPageHeader({
  title,
  description,
  icon: Icon,
  eyebrow,
  backHref,
  backLabel,
  actions,
  className,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  eyebrow?: string;
  backHref?: string;
  backLabel?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn('apm-page-heading', className)}>
      {backHref ? (
        <Link href={backHref} className="apm-page-back-link">
          <ArrowLeft className="size-4" />
          {backLabel ?? 'Kembali'}
        </Link>
      ) : null}
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-start gap-3 sm:gap-4">
          <span className="apm-page-icon">
            <Icon className="size-5 sm:size-6" />
          </span>
          <div className="min-w-0">
            {eyebrow ? <p className="apm-page-eyebrow">{eyebrow}</p> : null}
            <h1 className="apm-page-title">{title}</h1>
            <p className="apm-page-description">{description}</p>
          </div>
        </div>
        {actions ? <div className="shrink-0 sm:pl-4">{actions}</div> : null}
      </div>
    </header>
  );
}

export function DashboardSurface({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('apm-surface', className)} {...props} />;
}

export function DashboardTableViewport({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('apm-table-viewport', className)} {...props} />;
}

export const dashboardFormControlClass = 'apm-form-control';
export const dashboardSelectClass = 'apm-form-control apm-select-control';
export const dashboardFilterClass = 'apm-filter-control';
