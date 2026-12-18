import { themeConfig } from '@/configs/theme.config';
import { DEFAULT_SYSTEM_SETTINGS, type PublicSystemSettings } from '@/lib/system-settings/config';
import { getPublicSystemSettings } from '@/lib/system-settings/data';

export async function GET() {
  const theme = themeConfig.light;
  let settings: PublicSystemSettings = DEFAULT_SYSTEM_SETTINGS;
  try {
    settings = await getPublicSystemSettings();
  } catch (error) {
    console.error('[GET /favicon/site.webmanifest] Failed to load app settings:', error);
  }

  return Response.json(
    {
      name: settings.appName,
      short_name: settings.appName,
      description: settings.appDescription,
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      theme_color: theme.primary.background,
      background_color: theme.background,
      icons: [
        {
          src: '/images/aceh-power-map-logo.png',
          sizes: '1254x1254',
          type: 'image/png',
          purpose: 'any',
        },
      ],
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
