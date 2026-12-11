import { llms, loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { markdownComponents } from '@/components/docs/kit/markdown';
import { absoluteLinks, withoutHeadingIds } from '@/components/docs/kit/markdown-text';
import site from '@/registry/site.json';
import { absoluteUrl } from './meta';
import { docsRoute } from './shared';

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

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  plugins: [lucideIconsPlugin()],
  // Sort by page name, so Alert comes before Alert dialog. By file name the dash sorts first.
  pageTree: { sort: { by: 'name' } },
});

const agentMarkdown = (text: string) => withoutHeadingIds(absoluteLinks(text, site.url));

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title}

${page.data.description ?? ''}

Page: ${absoluteUrl(page.url)}

${agentMarkdown(await page.data.getText('processed', { components: markdownComponents }))}`,
});
