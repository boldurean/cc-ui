import { renderToMarkdown } from 'fumadocs-core/server';
import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import type { MDXProps } from 'mdx/types';
import { createElement, type FC } from 'react';
import { markdownComponents } from '@/components/docs/kit/markdown';
import { absoluteLinks, withoutHeadingIds } from '@/components/docs/kit/markdown-text';
import { patternsWith } from '@/components/docs/kit/patterns';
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

const sceneDepth = 3;
const scenesLine = async (slugs: readonly string[]) => {
  const scenes = source.getPage(['scenes', ...slugs]);
  if (!scenes) return '';
  const { toc } = await scenes.data.load();
  const titles = toc.filter(({ depth }) => depth === sceneDepth).map(({ title }) => title);
  const names = await Promise.all(titles.map((title) => renderToMarkdown(title)));
  return `\nScenes: ${absoluteUrl(scenes.url)}.md (${names.map((name) => name.trim()).join(', ')})`;
};

const patternsLine = (slugs: readonly string[]) => {
  const links = patternsWith(slugs.at(0) ?? '').map(
    ({ name, slug }) => `${name} (${absoluteUrl(`${docsRoute}/${slug}`)}.md)`
  );
  return links.length === 0 ? '' : `\nWorks in: ${links.join(', ')}`;
};

const agentMarkdown = (text: string) => withoutHeadingIds(absoluteLinks(text, site.url));

type Page = ReturnType<typeof source.getPages>[number];

const markdownOf = async ({ data }: Page) => {
  const { _exports: parts } = await data.load();
  const { _markdown: Markdown } = parts as { _markdown: FC<MDXProps> };
  return renderToMarkdown(createElement(Markdown, { components: markdownComponents }));
};

export const docsLlms = llms(source, {
  renderUrl: ({ url }) => absoluteUrl(url),
  renderPage: async (page) => `# ${page.data.title}

${page.data.description ?? ''}

Page: ${absoluteUrl(page.url)}${patternsLine(page.slugs)}${await scenesLine(page.slugs)}

${agentMarkdown(await markdownOf(page))}`,
});
