import {
  type RoleName,
  StatusAkun,
  type StatusAkun as StatusAkunType,
} from '@/generated/prisma/client';
import { apiError } from '@/lib/api-response';
import { getSessionPayloadFromCookie } from '@/lib/auth/jwt';
import { prisma } from '@/lib/prisma';
import { isMaintenanceModeEnabled } from '@/lib/system-settings/data';

export interface AuthenticatedUser {
  id: number;
  nama: string;
  email: string;
  identitasLogin: string | null;
  role: RoleName;
  aktif: boolean;
  statusAkun: StatusAkunType;
  wajibGantiSandi: boolean;
}

export async function getAuthenticatedUser(): Promise<AuthenticatedUser | null> {
  const payload = await getSessionPayloadFromCookie();
  if (!payload) return null;

  const userId = Number(payload.sub);
  if (!Number.isInteger(userId) || userId <= 0) return null;

  const user = await prisma.pengguna.findUnique({
    where: { id: userId },
    select: {
      id: true,
      nama: true,
      email: true,
      identitasLogin: true,
      aktif: true,
      statusAkun: true,
      dihapusPada: true,
      emailTerverifikasiPada: true,
      wajibGantiSandi: true,
      peran: {
        select: { nama: true },
      },
    },
  });

  if (
    !user ||
    user.dihapusPada ||
    !user.aktif ||
    user.statusAkun !== StatusAkun.AKTIF ||
    !user.emailTerverifikasiPada
  ) {
    return null;
  }

  return {
    id: user.id,
    nama: user.nama,
    email: user.email,
    identitasLogin: user.identitasLogin,
    role: user.peran.nama,
    aktif: user.aktif,
    statusAkun: user.statusAkun,
    wajibGantiSandi: user.wajibGantiSandi,
  };
}

export async function requireAuth() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return {
      user: null,
      response: apiError({
        kode: 'TIDAK_TERAUTENTIKASI',
        pesan: 'Sesi Anda tidak valid atau telah berakhir. Silakan masuk kembali.',
        status: 401,
      }),
    };
  }

  return { user, response: null };
}

export async function requireRole(allowedRoles: RoleName[]) {
  const auth = await requireAuth();
  if (auth.response || !auth.user) {
    return auth;
  }

  if (!allowedRoles.includes(auth.user.role)) {
    return {
      user: null,
      response: apiError({
        kode: 'TIDAK_BERHAK',
        pesan: 'Anda tidak memiliki izin untuk mengakses sumber daya ini.',
        status: 403,
      }),
    };
  }

  if (auth.user.role === 'PETUGAS' && (await isMaintenanceModeEnabled())) {
    return {
      user: null,
      response: apiError({
        kode: 'MODE_PEMELIHARAAN',
        pesan: 'Sistem sedang dalam pemeliharaan. Silakan coba kembali nanti.',
        status: 503,
      }),
    };
  }

  return { user: auth.user, response: null };
}
