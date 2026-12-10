import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import { layoutOptions } from '@/lib/navigation';
import { source } from '@/lib/source';

export default function ResourcesLayout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      {...layoutOptions}
      nav={{ ...layoutOptions.nav, mode: 'top' }}
      sidebar={{ defaultOpenLevel: 1 }}
      tree={source.getPageTree()}
    >
      {children}
    </DocsLayout>
  );
}
