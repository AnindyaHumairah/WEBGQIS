import crypto from 'node:crypto';

import { APP_REFRESH_TOKEN_COOKIE_EXPIRES_IN } from '@/configs/cookies.config';
import { type RoleName,StatusAkun } from '@/generated/prisma/client';
import { setSessionCookies, signAuthToken } from '@/lib/auth/jwt';
import { hashResetToken } from '@/lib/auth/token';
import { prisma } from '@/lib/prisma';

type SessionUser = { id: number; email: string; role: RoleName };

function createOpaqueRefreshToken() {
  return crypto.randomBytes(48).toString('base64url');
}

export async function issueSession(user: SessionUser) {
  const refreshToken = createOpaqueRefreshToken();
  const accessToken = await signAuthToken({ userId: user.id, email: user.email, role: user.role });
  await prisma.refreshToken.create({
    data: {
      penggunaId: user.id,
      tokenHash: hashResetToken(refreshToken),
      expiresAt: new Date(Date.now() + APP_REFRESH_TOKEN_COOKIE_EXPIRES_IN * 1000),
    },
  });
  await setSessionCookies(accessToken, refreshToken, user.role);
}

export async function rotateSession(refreshToken: string) {
  const now = new Date();
  const tokenHash = hashResetToken(refreshToken);
  const existing = await prisma.refreshToken.findUnique({
    where: { tokenHash },
    include: {
      pengguna: {
        select: {
          id: true,
          email: true,
          aktif: true,
          statusAkun: true,
          dihapusPada: true,
          emailTerverifikasiPada: true,
          peran: { select: { nama: true } },
        },
      },
    },
  });

  if (
    !existing ||
    existing.revokedAt ||
    existing.expiresAt <= now ||
    !existing.pengguna.aktif ||
    existing.pengguna.statusAkun !== StatusAkun.AKTIF ||
    existing.pengguna.dihapusPada ||
    !existing.pengguna.emailTerverifikasiPada
  ) {
    return null;
  }

  const nextRefreshToken = createOpaqueRefreshToken();
  const nextTokenHash = hashResetToken(nextRefreshToken);
  const rotated = await prisma.$transaction(async (tx) => {
    const result = await tx.refreshToken.updateMany({
      where: { id: existing.id, revokedAt: null, expiresAt: { gt: now } },
      data: { revokedAt: now, lastUsedAt: now },
    });
    if (result.count !== 1) return false;

    await tx.refreshToken.create({
      data: {
        penggunaId: existing.pengguna.id,
        tokenHash: nextTokenHash,
        expiresAt: new Date(now.getTime() + APP_REFRESH_TOKEN_COOKIE_EXPIRES_IN * 1000),
      },
    });
    return true;
  });

  if (!rotated) return null;

  const user = existing.pengguna;
  const accessToken = await signAuthToken({
    userId: user.id,
    email: user.email,
    role: user.peran.nama,
  });
  return { accessToken, refreshToken: nextRefreshToken, role: user.peran.nama };
}
