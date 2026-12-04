import { NextRequest } from 'next/server';

import { apiError, apiSuccess } from '@/lib/api-response';
import { clearSessionCookies, getSessionPayloadFromCookie } from '@/lib/auth/jwt';
import { getClientIp } from '@/lib/http/request-utils';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const payload = await getSessionPayloadFromCookie();
    const ipAddress = getClientIp(req);

    if (payload?.sub) {
      const userId = Number(payload.sub);
      if (Number.isInteger(userId) && userId > 0) {
        await prisma.auditLog
          .create({
            data: {
              penggunaId: userId,
              aksi: 'LOGOUT',
              entitas: 'PENGGUNA',
              entitasId: userId,
              ipAddress,
            },
          })
          .catch((err) => {
            console.warn('[POST /api/auth/logout] Audit log failed:', err);
          });
      }
    }

    await clearSessionCookies();

    return apiSuccess({ loggedOut: true }, 'Anda telah keluar dari sistem.');
  } catch (error) {
    console.error('[POST /api/auth/logout] Error:', error);
    await clearSessionCookies().catch(() => undefined);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Gagal mengakhiri sesi dengan sempurna.',
      status: 500,
    });
  }
}
