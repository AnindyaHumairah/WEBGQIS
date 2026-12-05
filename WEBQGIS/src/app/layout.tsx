import '@/styles/globals.css';
import 'leaflet/dist/leaflet.css';

import { getThemeCssVariables, themeConfig } from '@/configs/theme.config';

import { metadata, siteConfig } from './metadata';
import { AppProviders } from './providers';

export { metadata };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.locale} suppressHydrationWarning style={getThemeCssVariables(themeConfig.light) as React.CSSProperties}>
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
