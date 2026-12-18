import type { Metadata } from 'next';

import { themeConfig } from '@/configs/theme.config';
import { DEFAULT_SYSTEM_SETTINGS, type PublicSystemSettings } from '@/lib/system-settings/config';

const powerMapLogo = '/images/aceh-power-map-logo.png';

export const siteConfig = {
  name: 'Next.js Shadcn Base',
  description: 'Aplikasi berbasis Next.js dengan UI yang modern',
  url: 'https://your-domain.com',
  locale: 'id-ID',
  keywords: ['next.js', 'react', 'aplikasi web', 'indonesia', 'modern ui', 'shadcn'],
};

export function createSiteMetadata(settings: PublicSystemSettings): Metadata {
  return {
    title: {
      default: settings.appName,
      template: `%s | ${settings.appName}`,
    },
    description: settings.appDescription,
    keywords: siteConfig.keywords,
    icons: {
      icon: [{ url: powerMapLogo, type: 'image/png' }],
      shortcut: powerMapLogo,
      apple: [{ url: powerMapLogo, sizes: '1254x1254', type: 'image/png' }],
    },
    manifest: '/favicon/site.webmanifest',
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      alternateLocale: 'en_US',
      url: siteConfig.url,
      title: settings.appName,
      description: settings.appDescription,
      siteName: settings.appName,
      images: [
        {
          url: powerMapLogo,
          width: 1254,
          height: 1254,
          alt: settings.appName,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.appName,
      description: settings.appDescription,
      images: [powerMapLogo],
    },
    other: {
      'google-site-verification': 'your-verification-code',
      'msvalidate.01': 'your-verification-code',
      'msapplication-TileColor': themeConfig.light.primary.background,
      'apple-mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'default',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
      },
    },
    appleWebApp: {
      title: settings.appName,
      statusBarStyle: 'default',
      capable: true,
    },
  };
}

export const metadata = createSiteMetadata(DEFAULT_SYSTEM_SETTINGS);
