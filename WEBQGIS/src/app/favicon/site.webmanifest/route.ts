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
          src: '/favicon/web-app-manifest-192x192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable',
        },
        {
          src: '/favicon/web-app-manifest-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    { headers: { 'Cache-Control': 'no-store' } },
  );
}
