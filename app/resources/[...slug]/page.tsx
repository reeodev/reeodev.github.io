import { DocsBody, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import { notFound } from 'next/navigation';
import { mdxComponents } from '@/components/mdx';
import { pageMetadata } from '@/lib/site';
import { source } from '@/lib/source';

type PageProps = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return source.getPages()
    .filter((page) => page.slugs[0] === 'resources')
    .map((page) => ({ slug: page.slugs.slice(1) }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(['resources', ...slug]);
  if (!page) notFound();

  return pageMetadata(page.url, page.data.title);
}

export default async function ResourcePage({ params }: PageProps) {
  const { slug } = await params;
  const page = source.getPage(['resources', ...slug]);
  if (!page) notFound();

  const { body: Content, toc } = await page.data.load();

  return (
    <DocsPage toc={toc}>
      <DocsTitle>{page.data.heading ?? page.data.title}</DocsTitle>
      <DocsBody>
        <Content components={mdxComponents} />
      </DocsBody>
    </DocsPage>
  );
}
