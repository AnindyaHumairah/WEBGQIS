import { AuditLogWorkspace } from '@/components/dashboard/AuditLogWorkspace';
import { DashboardPageHeader } from '@/components/dashboard/DashboardUi';
import { DashboardShell } from '@/components/dashboard/DashboardShell';
import { GarduIndukWorkspace } from '@/components/dashboard/GarduIndukWorkspace';
import { PembangkitWorkspace } from '@/components/dashboard/PembangkitWorkspace';
import { PenggunaWorkspace } from '@/components/dashboard/PenggunaWorkspace';
import { ProfileWorkspace } from '@/components/dashboard/ProfileWorkspace';
import { TransmisiWorkspace } from '@/components/dashboard/TransmisiWorkspace';
import { WebGISMapWorkspace } from '@/components/dashboard/WebGISMapWorkspace';
import type { DashboardRole, DashboardSectionDefinition } from '@/configs/dashboard-sections';
import type { AuthUser } from '@/types/api';

export function DashboardSectionView({
  user,
  role,
  section,
}: {
  user: AuthUser;
  role: DashboardRole;
  section: DashboardSectionDefinition;
}) {
  const dashboardHref = role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/petugas';

  return (
    <DashboardShell user={user} role={role}>
      <div className="mx-auto w-full min-w-0 space-y-4 sm:space-y-5">
        <DashboardPageHeader
          title={section.label}
          description={section.description}
          icon={section.icon}
          eyebrow={role === 'ADMIN' ? 'Administrasi' : 'Area Petugas'}
          backHref={dashboardHref}
          backLabel="Kembali ke dashboard"
        />

        {section.slug === 'peta-webgis' ? (
          <WebGISMapWorkspace />
        ) : section.slug === 'gardu-induk' ? (
          <GarduIndukWorkspace role={role} />
        ) : section.slug === 'pembangkit' ? (
          <PembangkitWorkspace role={role} />
        ) : section.slug === 'jaringan-transmisi' ? (
          <TransmisiWorkspace role={role} />
        ) : section.slug === 'pengguna' ? (
          <PenggunaWorkspace />
        ) : section.slug === 'audit-log' ? (
          <AuditLogWorkspace />
        ) : section.slug === 'profil' ? (
          <ProfileWorkspace user={user} role={role} />
        ) : null}
      </div>
    </DashboardShell>
  );
}
