import { loader } from 'fumadocs-core/source';
import { pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';

const docs = defineDocs({
  dir: 'content',
  docs: {
    schema: pageSchema.extend({
      title: z.string(),
      heading: z.string().optional(),
    }),
  },
});

export const source = loader({
  baseUrl: '/',
  source: docs.toFumadocsSource(),
});
