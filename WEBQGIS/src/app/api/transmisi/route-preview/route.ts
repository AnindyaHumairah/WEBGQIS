import { z } from 'zod';

import { RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { calculateRouteLengthKm } from '@/lib/transmisi/data';
import { generateHybridRoute, type RouteCoordinate } from '@/lib/transmisi/land-route';

const pointSchema = z.object({
  lat: z.number().finite().min(-90).max(90),
  lng: z.number().finite().min(-180).max(180),
});

const previewSchema = z.object({
  origin: pointSchema,
  destination: pointSchema,
  waypoints: z.array(pointSchema).max(20),
});

export async function POST(request: Request) {
  try {
    const auth = await requireRole([RoleName.ADMIN, RoleName.PETUGAS]);
    if (auth.response || !auth.user) return auth.response;

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Format permintaan rute tidak valid.',
        status: 400,
      });
    }

    const parsed = previewSchema.safeParse(body);
    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Koordinat rute tidak valid.',
        status: 400,
        rincian: parsed.error.issues.map((issue) => ({
          field: issue.path.map(String).join('.'),
          message: issue.message,
        })),
      });
    }

    const { origin, destination, waypoints } = parsed.data;
    const anchors: RouteCoordinate[] = [
      [origin.lng, origin.lat],
      ...waypoints.map((point) => [point.lng, point.lat] as RouteCoordinate),
      [destination.lng, destination.lat],
    ];
    const route = await generateHybridRoute(anchors);
    if (!route) {
      return apiError({
        kode: 'TIDAK_DITEMUKAN',
        pesan:
          'Tidak ditemukan jalur daratan yang tersambung untuk menghindari laut. Jalur tidak dibuat; periksa lokasi GI atau tentukan waypoint manual.',
        status: 422,
      });
    }

    return apiSuccess(
      {
        coordinates: route.coordinates,
        coordinateCount: route.coordinates.length,
        distanceKm: calculateRouteLengthKm(route.coordinates),
        source: route.source,
        estimated: true,
      },
      route.source === 'STRAIGHT'
        ? 'Garis lurus berada di daratan.'
        : 'Rute geografis estimasi berhasil menghindari laut.'
    );
  } catch (error) {
    console.error('[POST /api/transmisi/route-preview] Error:', error);
    return apiError({
      kode: 'KESALAHAN_SERVER',
      pesan: 'Rute geografis gagal diproses. Coba kembali atau sesuaikan waypoint.',
      status: 503,
    });
  }
}
