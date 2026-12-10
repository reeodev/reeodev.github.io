import type { Metadata } from 'next';

export const siteName = 'Reeodev';
export const siteDescription = 'For your design and development references.';
export const repositoryUrl = 'https://github.com/reeodev/reeodev.github.io';
const siteOrigin = process.env.SITE_URL || 'https://reeodev.github.io';

export function siteUrl(path: string) {
  return new URL(path, siteOrigin);
}

export function pageMetadata(path: string, title?: string): Metadata {
  return {
    title: title ?? { absolute: siteName },
    description: siteDescription,
    alternates: { canonical: siteUrl(path) },
    openGraph: {
      type: 'website',
      title: title ? `${siteName} | ${title}` : siteName,
      description: siteDescription,
      locale: 'en_GB',
      images: [{ url: siteUrl('/img/reelogo.ico'), alt: 'Studio logo' }],
      url: siteUrl(path),
    },
  };
}
