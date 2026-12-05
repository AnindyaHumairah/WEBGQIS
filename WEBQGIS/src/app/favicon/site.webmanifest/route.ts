import { themeConfig } from '@/configs/theme.config';

export function GET() {
  const theme = themeConfig.light;

  return Response.json(
    {
      name: 'ACEH POWER MAP',
      short_name: 'ACEH POWER MAP',
      description: 'WebGIS Infrastruktur Kelistrikan PT PLN (Persero) UID Aceh',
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
    { headers: { 'Cache-Control': 'public, max-age=3600' } },
  );
}
