import { DocsBody, DocsTitle } from 'fumadocs-ui/layouts/notebook/page';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mdxComponents } from '@/components/mdx';
import { pageMetadata } from '@/lib/site';
import { source } from '@/lib/source';

export const metadata = pageMetadata('/about/yolo', 'About');

export default async function AboutPage() {
  const page = source.getPage(['about', 'yolo']);
  if (!page) notFound();

  const { body: Content } = await page.data.load();

  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-12">
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsBody>
        <Content components={mdxComponents} />
      </DocsBody>
      <Link className="mt-8 inline-block text-fd-primary underline" href="/resources/General_Elements/readings">
        📚 Readings &amp; Learning →
      </Link>
    </article>
  );
}
