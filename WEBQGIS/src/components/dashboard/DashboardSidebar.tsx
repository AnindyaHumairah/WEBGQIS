'use client';

import { House, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from '@/components/atoms';
import { BrandMark } from '@/components/brand/BrandMark';
import { type DashboardRole, getDashboardSectionsForRole } from '@/configs/dashboard-sections';

function NavigationLinks({ role }: { role: DashboardRole }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';
  const isCurrentRoute = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const items = [
    { label: 'Dashboard', href: dashboardHref, icon: House, active: pathname === dashboardHref },
    ...getDashboardSectionsForRole(role).map((section) => ({
      label: section.label,
      href: `/dashboard/${section.slug}`,
      icon: section.icon,
      active: isCurrentRoute(`/dashboard/${section.slug}`),
    })),
  ];

  return (
    <SidebarMenu>
      {items.map(({ label, href, icon: Icon, active }) => (
        <SidebarMenuItem key={href}>
          <SidebarMenuButton
            asChild
            isActive={active}
            tooltip={label}
            className={
              active
                ? 'mx-1 h-11 gap-3 rounded-xl bg-sidebar-primary px-3 text-sm font-semibold text-sidebar-primary-foreground shadow-sm data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground'
                : 'mx-1 h-11 gap-3 rounded-xl px-3 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }
          >
            <Link href={href} onClick={() => setOpenMobile(false)}>
              <Icon className="size-5" />
              <span>{label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}

export function DashboardSidebar({
  role,
  appName,
  onLogout,
  isLoggingOut,
}: {
  role: DashboardRole;
  appName: string;
  onLogout: () => void;
  isLoggingOut: boolean;
}) {
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="min-h-24 shrink-0 border-b border-sidebar-border bg-sidebar px-4 py-4 group-data-[collapsible=icon]:min-h-16 group-data-[collapsible=icon]:px-2 group-data-[collapsible=icon]:py-3">
        <Link
          href={dashboardHref}
          aria-label="Aceh Power Map, dashboard"
          className="flex min-w-0 items-center gap-3 group-data-[collapsible=icon]:justify-center"
        >
          <BrandMark
            type="power-map"
            size={56}
            priority
            className="size-14 shrink-0 group-data-[collapsible=icon]:size-9"
          />
          <span className="min-w-0 text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            <span className="block text-base font-bold leading-tight tracking-tight">
              {appName}
            </span>
            <span className="mt-1 block text-xs font-medium text-sidebar-foreground/70">
              PLN UID Aceh
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="min-h-0 flex-1 bg-sidebar px-3 py-5">
        <SidebarGroup className="gap-2">
          <SidebarGroupLabel className="mb-2 h-auto px-3 text-xs font-semibold uppercase tracking-[0.16em] text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden">
            Menu utama
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <NavigationLinks role={role} />
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className="mx-5 w-auto bg-sidebar-border" />
      <SidebarFooter className="shrink-0 bg-sidebar p-3 group-data-[collapsible=icon]:p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Keluar"
              onClick={onLogout}
              disabled={isLoggingOut}
              className="mx-1 h-11 gap-3 rounded-xl px-3 text-sm font-semibold text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="size-5 text-destructive" />
              <span>{isLoggingOut ? 'Keluar...' : 'Keluar'}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
