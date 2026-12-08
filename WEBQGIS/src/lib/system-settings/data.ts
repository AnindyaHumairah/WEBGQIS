import { prisma } from '@/lib/prisma';

import { DEFAULT_SYSTEM_SETTINGS, type PublicSystemSettings, SYSTEM_SETTING_KEYS, type SystemSettings } from './config';

function readNumber(value: string | null | undefined, fallback: number) {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function mapRows(rows: Array<{ kunci: string; nilai: string | null }>) {
  return new Map(rows.map((row) => [row.kunci, row.nilai]));
}

export function parseSystemSettings(rows: Array<{ kunci: string; nilai: string | null }>): SystemSettings {
  const values = mapRows(rows);
  const latitude = readNumber(values.get(SYSTEM_SETTING_KEYS.mapCenterLat.key), DEFAULT_SYSTEM_SETTINGS.mapCenterLat);
  const longitude = readNumber(values.get(SYSTEM_SETTING_KEYS.mapCenterLng.key), DEFAULT_SYSTEM_SETTINGS.mapCenterLng);
  const zoom = readNumber(values.get(SYSTEM_SETTING_KEYS.mapDefaultZoom.key), DEFAULT_SYSTEM_SETTINGS.mapDefaultZoom);

  return {
    appName: values.get(SYSTEM_SETTING_KEYS.appName.key)?.trim() || DEFAULT_SYSTEM_SETTINGS.appName,
    appDescription: values.get(SYSTEM_SETTING_KEYS.appDescription.key)?.trim() || DEFAULT_SYSTEM_SETTINGS.appDescription,
    mapCenterLat: latitude >= -90 && latitude <= 90 ? latitude : DEFAULT_SYSTEM_SETTINGS.mapCenterLat,
    mapCenterLng: longitude >= -180 && longitude <= 180 ? longitude : DEFAULT_SYSTEM_SETTINGS.mapCenterLng,
    mapDefaultZoom: Number.isInteger(zoom) && zoom >= 1 && zoom <= 18 ? zoom : DEFAULT_SYSTEM_SETTINGS.mapDefaultZoom,
    maintenanceMode: values.get(SYSTEM_SETTING_KEYS.maintenanceMode.key)?.toLowerCase() === 'true',
  };
}

export async function getSystemSettings(): Promise<SystemSettings> {
  const rows = await prisma.pengaturan.findMany({
    where: { kunci: { in: Object.values(SYSTEM_SETTING_KEYS).map((item) => item.key) } },
    select: { kunci: true, nilai: true },
  });
  return parseSystemSettings(rows);
}

export async function getPublicSystemSettings(): Promise<PublicSystemSettings> {
  const { appName, appDescription, mapCenterLat, mapCenterLng, mapDefaultZoom } = await getSystemSettings();
  return { appName, appDescription, mapCenterLat, mapCenterLng, mapDefaultZoom };
}

export async function isMaintenanceModeEnabled() {
  try {
    return (await getSystemSettings()).maintenanceMode;
  } catch (error) {
    console.error('[system-settings] Failed to read maintenance mode:', error);
    return false;
  }
}
