import { HomeLayout } from 'fumadocs-ui/layouts/home';
import type { ReactNode } from 'react';
import { layoutOptions } from '@/lib/navigation';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <HomeLayout {...layoutOptions}>{children}</HomeLayout>;
}
