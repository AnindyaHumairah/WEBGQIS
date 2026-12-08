import { NextResponse } from 'next/server';

import { DEFAULT_SYSTEM_SETTINGS } from '@/lib/system-settings/config';
import { getPublicSystemSettings } from '@/lib/system-settings/data';

export async function GET() {
  try {
    return NextResponse.json({ status: 'ok', data: await getPublicSystemSettings() }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('[GET /api/pengaturan/public] Error:', error);
    return NextResponse.json({ status: 'ok', data: {
      appName: DEFAULT_SYSTEM_SETTINGS.appName,
      appDescription: DEFAULT_SYSTEM_SETTINGS.appDescription,
      mapCenterLat: DEFAULT_SYSTEM_SETTINGS.mapCenterLat,
      mapCenterLng: DEFAULT_SYSTEM_SETTINGS.mapCenterLng,
      mapDefaultZoom: DEFAULT_SYSTEM_SETTINGS.mapDefaultZoom,
    } }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
