'use client';

import { ChevronRight, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/atoms';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { type DashboardRole,getDashboardSection } from '@/configs/dashboard-sections';
import ThemeToggle from '@/core/components/theme-toggle';
import { useLogoutMutation } from '@/hooks/auth/useAuth';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { AuthUser } from '@/types/api';
import { cn } from '@/utils/classname';

export function DashboardShell({
  user,
  role,
  children,
}: {
  user: AuthUser;
  role: DashboardRole;
  children: React.ReactNode;
}) {
  const logoutMutation = useLogoutMutation();
  const { settings } = usePublicSystemSettings();
  const pathname = usePathname();
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';
  const routeSegment = pathname.split('/')[2];
  const currentSection = routeSegment ? getDashboardSection(routeSegment) : undefined;
  const isChangePassword = pathname.endsWith('/ubah-kata-sandi');
  const breadcrumbItems: { label: string; href?: string }[] = [
    { label: 'Dashboard', href: dashboardHref },
    ...(isChangePassword
      ? [{ label: 'Profil Saya', href: '/dashboard/profil' }, { label: 'Ubah Kata Sandi' }]
      : currentSection
        ? [{ label: currentSection.label }]
        : [{ label: role === 'ADMIN' ? 'Administrator' : 'Petugas' }]),
  ];
  const initials = user.nama
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <SidebarProvider defaultOpen style={{ '--sidebar-width': '17rem' } as React.CSSProperties}>
      <div className="bg-background text-foreground flex min-h-svh w-full min-w-0">
        <DashboardSidebar
          role={role}
          appName={settings.appName}
          onLogout={() => logoutMutation.mutate()}
          isLoggingOut={logoutMutation.isPending}
        />

        <SidebarInset className="bg-background min-h-svh min-w-0">
          <header className="bg-card border-border sticky top-0 z-20 flex h-16 min-w-0 items-center justify-between gap-2 border-b px-3 sm:h-[72px] sm:px-5 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 sm:gap-4">
              <SidebarTrigger className="size-9 shrink-0 rounded-xl border border-border bg-card text-foreground shadow-none hover:bg-secondary" />
              <nav
                aria-label="Breadcrumb"
                className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground sm:gap-2 sm:text-sm"
              >
                {breadcrumbItems.map((item, index) => {
                  const isLast = index === breadcrumbItems.length - 1;
                  return (
                    <span
                      key={`${item.label}-${index}`}
                      className="flex min-w-0 items-center gap-1 sm:gap-2"
                    >
                      {item.href && !isLast ? (
                        <Link
                          href={item.href}
                          className="truncate transition-colors hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className={cn('truncate', isLast && 'font-semibold text-foreground')}>
                          {item.label}
                        </span>
                      )}
                      {!isLast ? (
                        <ChevronRight className="size-3 shrink-0" aria-hidden="true" />
                      ) : null}
                    </span>
                  );
                })}
              </nav>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              <ThemeToggle />
              <Link
                href="/dashboard/profil"
                aria-label={`Buka profil ${user.nama}`}
                title="Buka profil saya"
                className="flex min-w-0 items-center gap-2 rounded-xl border border-border bg-card py-1 pl-1 pr-2 transition-colors hover:bg-secondary sm:gap-3 sm:pr-3"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                  {initials}
                </span>
                <span className="hidden min-w-0 sm:block">
                  <span className="text-foreground block max-w-36 truncate text-xs font-bold">
                    {user.nama}
                  </span>
                  <span className="text-muted-foreground block text-[10px]">
                    {role === 'ADMIN' ? 'Administrator' : 'Petugas'}
                  </span>
                </span>
              </Link>
              <button
                onClick={() => logoutMutation.mutate()}
                disabled={logoutMutation.isPending}
                aria-label="Keluar dari akun"
                title="Keluar"
                className="text-destructive dark:text-destructive-foreground grid size-9 shrink-0 place-items-center rounded-xl border border-destructive/25 bg-destructive/10 hover:bg-destructive/20 sm:hidden"
              >
                <LogOut className="size-4" />
              </button>
            </div>
          </header>
          <div className="min-w-0 w-full flex-1">
            <div className="mx-auto w-full min-w-0 max-w-[1600px] px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
              {children}
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
