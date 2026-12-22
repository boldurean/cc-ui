import { mdxPreset } from 'fumadocs-core/content/mdx/preset-bundler';
import { rehypeCodeFromHighlighter } from 'fumadocs-core/mdx-plugins/rehype-code.core';
import { defineDocs } from 'fumadocs-mdx/macro';
import { docsHighlighter } from '@/components/docs/kit/highlighter';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    // Fumadocs colors code with Highlights, which leaves a command in the terminal almost plain.
    // Shiki colors every word of it, and our own code blocks use it too.
    mdxOptions: () =>
      mdxPreset({
        rehypeCodeOptions: false,
        rehypePlugins: [
          [rehypeCodeFromHighlighter, docsHighlighter.override({ defaultColor: false })],
        ],
      }),
    postprocess: {
      // The Markdown for agents is a component: each docs tag renders its own Markdown form
      // (src/components/docs/kit/markdown.tsx), so examples come out as code and tables as tables.
      includeProcessedMarkdown: { output: 'function' },
    },
  },
});
