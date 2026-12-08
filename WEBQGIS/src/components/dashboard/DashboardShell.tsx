'use client';

import { ChevronDown, LogOut, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarProvider, SidebarSeparator, SidebarTrigger, useSidebar,
} from '@/components/atoms';
import { type DashboardRole,getDashboardSectionsForRole } from '@/configs/dashboard-sections';
import ThemeToggle from '@/core/components/theme-toggle';
import { useLogoutMutation } from '@/hooks/auth/useAuth';
import { usePublicSystemSettings } from '@/hooks/usePublicSystemSettings';
import type { AuthUser } from '@/types/api';

function NavigationLinks({ role }: { role: DashboardRole }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';
  const items = [
    { label: 'Dashboard', href: dashboardHref, icon: Zap, active: pathname === dashboardHref },
    ...getDashboardSectionsForRole(role).map((section) => ({
      label: section.label,
      href: `/dashboard/${section.slug}`,
      icon: section.icon,
      active: pathname === `/dashboard/${section.slug}`,
    })),
  ];

  return (
    <SidebarMenu>
      {items.map(({ label, href, icon: Icon, active }) => (
        <SidebarMenuItem key={href}>
          <SidebarMenuButton asChild isActive={active} tooltip={label} className={active ? 'bg-sidebar-primary text-sidebar-primary-foreground data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground font-semibold hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground' : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}>
            <Link href={href} onClick={() => setOpenMobile(false)}>
              <Icon className={active ? 'text-sidebar-primary-foreground' : 'text-sidebar-foreground/80'} />
              <span>{label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function DashboardShell({ user, role, children }: {
  user: AuthUser;
  role: DashboardRole;
  children: React.ReactNode;
}) {
  const logoutMutation = useLogoutMutation();
  const { settings } = usePublicSystemSettings();
  const initials = user.nama.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();

  return (
    <SidebarProvider defaultOpen>
      <div className="bg-background text-foreground flex min-h-svh w-full min-w-0">
        <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
          <SidebarHeader className="border-b border-sidebar-border p-3">
            <div className="flex min-w-0 items-center gap-3 rounded-2xl bg-sidebar-accent/70 p-3 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-1">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground shadow-md"><Zap className="size-6 fill-current" /></span>
              <span className="min-w-0 group-data-[collapsible=icon]:hidden"><span className="text-sidebar-foreground block text-xl font-black tracking-[0.16em]">PLN</span><span className="text-sidebar-foreground/70 block text-[9px] font-bold uppercase tracking-[0.15em]">UID Aceh</span></span>
            </div>
            <div className="rounded-xl border border-sidebar-border bg-sidebar px-2 py-2.5 group-data-[collapsible=icon]:hidden">
              <p className="text-xs font-extrabold tracking-wide text-sidebar-foreground">{settings.appName}</p>
              <p className="mt-1 line-clamp-2 text-[10px] text-sidebar-foreground/75">{settings.appDescription}</p>
            </div>
          </SidebarHeader>

          <SidebarContent className="bg-sidebar">
            <SidebarGroup>
              <SidebarGroupLabel className="text-sidebar-foreground/60 px-2 text-[10px] font-bold uppercase tracking-[0.16em]">Menu utama</SidebarGroupLabel>
              <SidebarGroupContent><NavigationLinks role={role} /></SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarSeparator />
          <SidebarFooter className="bg-sidebar p-2">
            <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/70 p-3 group-data-[collapsible=icon]:hidden">
              <div className="text-sidebar-accent-foreground flex items-center gap-2"><ShieldCheck className="size-4" /><span className="text-[11px] font-bold">Sesi terlindungi</span></div>
              <p className="text-sidebar-foreground/70 mt-1 text-[10px] leading-relaxed">Sesi diperbarui otomatis saat Anda bekerja.</p>
            </div>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip="Keluar" className="text-sidebar-foreground/80 hover:bg-destructive/15 hover:text-destructive dark:hover:text-destructive-foreground">
                  <button onClick={() => logoutMutation.mutate()} disabled={logoutMutation.isPending}>
                    <LogOut className="size-4" /><span>{logoutMutation.isPending ? 'Keluar...' : 'Keluar'}</span>
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-background min-h-svh min-w-0">
          <header className="bg-card/90 border-border sticky top-0 z-20 flex h-[68px] min-w-0 items-center justify-between gap-2 border-b px-3 backdrop-blur-xl sm:h-[76px] sm:px-5 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <SidebarTrigger className="size-9 shrink-0 rounded-xl border border-border bg-card text-foreground shadow-sm hover:bg-secondary" />
              <div className="text-muted-foreground hidden min-w-0 items-center gap-2 text-xs sm:flex"><span className="truncate">{settings.appName}</span><span>/</span><span className="text-foreground font-semibold">{role === 'ADMIN' ? 'Admin' : 'Petugas'}</span></div>
            </div>
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <div className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-2 shadow-sm sm:gap-3 sm:pr-3">
                <span className="text-foreground grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-secondary text-xs font-extrabold">{initials}</span>
                <span className="hidden min-w-0 sm:block"><span className="text-foreground block max-w-36 truncate text-xs font-bold">{user.nama}</span><span className="text-muted-foreground block text-[10px]">{role === 'ADMIN' ? 'Administrator' : 'Petugas'}</span></span>
                <ChevronDown className="text-muted-foreground hidden size-4 shrink-0 sm:block" />
              </div>
              <button onClick={() => logoutMutation.mutate()} disabled={logoutMutation.isPending} aria-label="Keluar dari akun" title="Keluar" className="text-destructive dark:text-destructive-foreground grid size-9 shrink-0 place-items-center rounded-xl border border-destructive/25 bg-destructive/10 hover:bg-destructive/20 sm:hidden">
                <LogOut className="size-4" />
              </button>
            </div>
          </header>
          <div className="min-w-0 w-full flex-1">
            <div className="mx-auto w-full min-w-0 max-w-[1600px] px-3 py-4 sm:px-5 sm:py-6 lg:px-8 lg:py-8">{children}</div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
