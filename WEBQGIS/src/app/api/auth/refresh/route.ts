import { APP_SESSION_COOKIE_EXPIRES_IN } from '@/configs/cookies.config';
import { apiError, apiSuccess } from '@/lib/api-response';
import { clearSessionCookies, getRefreshTokenFromCookie, setSessionCookies } from '@/lib/auth/jwt';
import { rotateSession } from '@/lib/auth/session';

export async function POST() {
  try {
    const currentRefreshToken = await getRefreshTokenFromCookie();
    if (!currentRefreshToken) {
      await clearSessionCookies();
      return apiError({ kode: 'TIDAK_TERAUTENTIKASI', pesan: 'Refresh token tidak tersedia. Silakan masuk kembali.', status: 401 });
    }

    const session = await rotateSession(currentRefreshToken);
    if (!session) {
      await clearSessionCookies();
      return apiError({ kode: 'TIDAK_TERAUTENTIKASI', pesan: 'Sesi telah berakhir. Silakan masuk kembali.', status: 401 });
    }

    await setSessionCookies(session.accessToken, session.refreshToken, session.role);
    return apiSuccess({ expiresIn: APP_SESSION_COOKIE_EXPIRES_IN }, 'Sesi berhasil diperpanjang.');
  } catch (error) {
    console.error('[POST /api/auth/refresh] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Gagal memperpanjang sesi.', status: 500 });
  }
}
