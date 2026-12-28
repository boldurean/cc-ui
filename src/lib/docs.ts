import { mdxPreset } from 'fumadocs-core/content/mdx/preset-bundler';
import { rehypeCodeFromHighlighter } from 'fumadocs-core/mdx-plugins/rehype-code.core';
import { defineDocs } from 'fumadocs-mdx/macro';
import { docsHighlighter } from '@/components/docs/kit/highlighter';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    mdxOptions: () =>
      mdxPreset({
        rehypeCodeOptions: false,
        rehypePlugins: [
          [rehypeCodeFromHighlighter, docsHighlighter.override({ defaultColor: false })],
        ],
      }),
    postprocess: {
      includeProcessedMarkdown: { output: 'function' },
    },
  },
});
