import { renderToMarkdown } from 'fumadocs-core/server';
import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import type { MDXProps } from 'mdx/types';
import { createElement, type FC } from 'react';
import { markdownComponents } from '@/components/docs/kit/markdown';
import { absoluteLinks, withoutHeadingIds } from '@/components/docs/kit/markdown-text';
import site from '@/registry/site.json';
import { docs } from './docs';
import { absoluteUrl } from './meta';
import { docsRoute } from './shared';

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  plugins: [lucideIconsPlugin()],
  pageTree: { sort: { by: 'name' } },
});

const scenesLine = (slugs: readonly string[]) => {
  const scenes = source.getPage(['scenes', ...slugs]);
  return scenes ? `\nScenes: ${absoluteUrl(scenes.url)}.md` : '';
};

const agentMarkdown = (text: string) => withoutHeadingIds(absoluteLinks(text, site.url));

type Page = ReturnType<typeof source.getPages>[number];

const markdownOf = async ({ data }: Page) => {
  const { _exports: parts } = await data.load();
  const { _markdown: Markdown } = parts as { _markdown: FC<MDXProps> };
  return renderToMarkdown(createElement(Markdown, { components: markdownComponents }));
};

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title}

${page.data.description ?? ''}

Page: ${absoluteUrl(page.url)}${scenesLine(page.slugs)}

${agentMarkdown(await markdownOf(page))}`,
});
