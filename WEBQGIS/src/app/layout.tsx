import '@/styles/globals.css';
import 'leaflet/dist/leaflet.css';

import { connection } from 'next/server';

import { getThemeCssVariables, themeConfig } from '@/configs/theme.config';
import { DEFAULT_SYSTEM_SETTINGS } from '@/lib/system-settings/config';
import { getPublicSystemSettings } from '@/lib/system-settings/data';

import { createSiteMetadata, siteConfig } from './metadata';
import { AppProviders } from './providers';

export async function generateMetadata() {
  await connection();
  try {
    return createSiteMetadata(await getPublicSystemSettings());
  } catch (error) {
    console.error('[metadata] Failed to load public application settings:', error);
    return createSiteMetadata(DEFAULT_SYSTEM_SETTINGS);
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.locale} suppressHydrationWarning style={getThemeCssVariables(themeConfig.light) as React.CSSProperties}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
