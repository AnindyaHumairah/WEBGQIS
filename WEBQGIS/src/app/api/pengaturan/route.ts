import { NextRequest } from 'next/server';

import { Prisma, RoleName } from '@/generated/prisma/client';
import { apiError, apiSuccess } from '@/lib/api-response';
import { requireRole } from '@/lib/auth/rbac';
import { prisma } from '@/lib/prisma';
import { SYSTEM_SETTING_KEYS } from '@/lib/system-settings/config';
import { getSystemSettings, parseSystemSettings } from '@/lib/system-settings/data';
import { systemSettingsInputSchema } from '@/lib/validations/system-settings.schema';

export async function GET() {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;
    return apiSuccess({ settings: await getSystemSettings() }, 'Konfigurasi sistem berhasil dimuat.');
  } catch (error) {
    console.error('[GET /api/pengaturan] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Konfigurasi sistem gagal dimuat.', status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const auth = await requireRole([RoleName.ADMIN]);
    if (auth.response || !auth.user) return auth.response;

    let body: unknown;
    try { body = await request.json(); } catch { return apiError({ kode: 'VALIDASI_GAGAL', pesan: 'Format permintaan tidak valid.', status: 400 }); }
    const parsed = systemSettingsInputSchema.safeParse(body);
    if (!parsed.success) {
      return apiError({
        kode: 'VALIDASI_GAGAL',
        pesan: 'Periksa kembali nilai konfigurasi sistem.',
        status: 400,
        rincian: parsed.error.issues.map((issue) => ({ field: issue.path.map(String).join('.'), message: issue.message })),
      });
    }

    const settings = parsed.data;
    const settingValues = [
      { ...SYSTEM_SETTING_KEYS.appName, value: settings.appName },
      { ...SYSTEM_SETTING_KEYS.appDescription, value: settings.appDescription },
      { ...SYSTEM_SETTING_KEYS.mapCenterLat, value: String(settings.mapCenterLat) },
      { ...SYSTEM_SETTING_KEYS.mapCenterLng, value: String(settings.mapCenterLng) },
      { ...SYSTEM_SETTING_KEYS.mapDefaultZoom, value: String(settings.mapDefaultZoom) },
      { ...SYSTEM_SETTING_KEYS.maintenanceMode, value: String(settings.maintenanceMode) },
    ];

    await prisma.$transaction(async (tx) => {
      const oldRows = await tx.pengaturan.findMany({
        where: { kunci: { in: settingValues.map((item) => item.key) } },
        select: { kunci: true, nilai: true },
      });
      const oldSettings = parseSystemSettings(oldRows);
      const changedKeys = (Object.keys(settings) as Array<keyof typeof settings>).filter((key) => oldSettings[key] !== settings[key]);

      for (const item of settingValues) {
        await tx.pengaturan.upsert({
          where: { kunci: item.key },
          update: { nilai: item.value, kelompok: item.group },
          create: { kunci: item.key, nilai: item.value, kelompok: item.group },
        });
      }

      if (changedKeys.length) {
        const oldValues = Object.fromEntries(changedKeys.map((key) => [key, oldSettings[key]]));
        const newValues = Object.fromEntries(changedKeys.map((key) => [key, settings[key]]));
        await tx.auditLog.create({
          data: {
            penggunaId: auth.user.id,
            aksi: 'CONFIG_UPDATE',
            entitas: 'PENGATURAN',
            nilaiLama: oldValues as Prisma.InputJsonValue,
            nilaiBaru: newValues as Prisma.InputJsonValue,
          },
        });
      }
    });

    return apiSuccess({ settings }, 'Konfigurasi sistem berhasil disimpan.');
  } catch (error) {
    console.error('[PATCH /api/pengaturan] Error:', error);
    return apiError({ kode: 'KESALAHAN_SERVER', pesan: 'Konfigurasi sistem gagal disimpan.', status: 500 });
  }
}
