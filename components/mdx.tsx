import defaultComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';

const MdxLink = defaultComponents.a;

export const mdxComponents = {
  ...defaultComponents,
  a: (props) => <MdxLink {...props} />,
} satisfies MDXComponents;
