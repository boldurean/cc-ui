import { defineDocs } from 'fumadocs-mdx/macro';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    postprocess: {
      // The Markdown for agents is a component: each docs tag renders its own Markdown form
      // (src/components/docs/kit/markdown.tsx), so examples come out as code and tables as tables.
      includeProcessedMarkdown: { output: 'function' },
    },
  },
});
