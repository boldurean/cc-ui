import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { markdownComponents } from '@/components/docs/kit/markdown';
import { absoluteLinks, withoutHeadingIds } from '@/components/docs/kit/markdown-text';
import site from '@/registry/site.json';
import { docs } from './docs';
import { absoluteUrl } from './meta';
import { docsRoute } from './shared';

// Only the server reads this file. It knows every page and every icon by name, and a browser that
// loaded it would get all of them.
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
