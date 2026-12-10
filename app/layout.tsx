import { ColorSchemeScript, mantineHtmlProps } from '@mantine/core';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SiteProvider } from '@/components/SiteProvider';
import { siteDescription, siteName, siteUrl } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: siteUrl('/'),
  title: { default: siteName, template: `${siteName} | %s` },
  description: siteDescription,
  icons: { icon: { url: '/img/reelogo.ico', type: 'image/x-icon' } },
  verification: { google: 'ZjKwH4Y06oZBJxZFRbUfuSlxseG-qkijElmiTJqDXB4' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="auto" />
        <link rel="mask-icon" href="/img/reelogo.ico" color="#5bbad5" />
      </head>
      <body className="flex min-h-screen flex-col">
        <SiteProvider>{children}</SiteProvider>
        <footer className="border-t border-fd-border p-6 text-center text-sm text-fd-muted-foreground">
          Copyright © Reeodev {new Date().getFullYear()} - All Rights Reserved
        </footer>
      </body>
    </html>
  );
}
