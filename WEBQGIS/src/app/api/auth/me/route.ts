import { apiError, apiSuccess } from '@/lib/api-response';
import { requireAuth } from '@/lib/auth/rbac';

export async function GET() {
  try {
    const auth = await requireAuth();
    if (auth.response || !auth.user) {
      return auth.response;
    }

    return apiSuccess({ user: auth.user }, 'Data pengguna aktif berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/auth/me] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Terjadi kesalahan pada server. Silakan coba beberapa saat lagi.',
      status: 500,
    });
  }
}
