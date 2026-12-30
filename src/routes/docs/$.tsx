import { createFileRoute, getRouteApi, notFound, redirect } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { type ReactNode, Suspense, use, useRef } from 'react';
import { useMDXComponents } from '@/components/mdx';
import { useRememberLooks } from '@/components/docs/kit/last-visit';
import { preloadExamples, sceneCount } from '@/components/docs/kit/sources';
import { Hero, PageBar, pageColumn, Toc, ToolHero, Views } from '@/components/docs/page';
import { preloadDrawing } from '@/drawings/load';
import { cn } from 'cn';
import { PageEnd } from '@/components/docs/page-end';
import { preloadPage } from '@/components/docs/page-files';
import { DocsShell } from '@/components/docs/shell';
import { groupToc, shortenApiParts } from '@/components/docs/toc-groups';
import { sectionOf } from '@/components/docs/tree';
import { docs } from '@/lib/docs';
import { docsRoute } from '@/lib/shared';
import { source } from '@/lib/source';
import {
  absoluteUrl,
  breadcrumbs,
  componentDescription,
  componentShare,
  componentTitle,
  pageTitle,
  pictureMeta,
  shareMeta,
  siteDescription,
  siteName,
} from '@/lib/meta';

const serverLoader = createServerFn({
  method: 'GET',
})
  .validator((slugs: string[]) => slugs)
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs);
    if (!page) throw notFound();

    const inScenes = slugs.at(0) === 'scenes';
    const guide = inScenes ? source.getPage(slugs.slice(1)) : page;

    return {
      path: page.path,
      url: page.url,
      title: page.data.title,
      description: page.data.description ?? siteDescription,
      slug: page.url === docsRoute ? 'index' : (slugs.at(-1) ?? 'index'),
      inScenes,
      guide: {
        url: guide?.url ?? page.url,
        title: guide?.data.title ?? page.data.title,
        description: guide?.data.description,
      },
      markdownUrl: `${page.url}.md`,
      pageTree: await source.serializePageTree(source.getPageTree()),
    };
  });

const pageAt = (path: string) => {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);
  return page;
};

type ContentProps = {
  path: string;
  slug: string;
  title: string;
  description?: string;
  markdownUrl: string;
  inScenes: boolean;
  section?: ReactNode;
  end?: ReactNode;
};

const toolPages = new Set(['check', 'components']);
const toolClass = 'max-w-none [&>:is(p,ul,h2)]:max-w-185';

const Guide = ({ path, slug, end }: Pick<ContentProps, 'path' | 'slug' | 'end'>) => {
  const column = useRef<HTMLDivElement>(null);
  useRememberLooks(column);
  const isTool = toolPages.has(slug);
  const page = pageAt(path);
  const { toc } = use(page.load());
  const MDX = page.body;

  return (
    <div ref={column} className={cn(pageColumn, 'flex gap-12')}>
      <article
        className={cn(
          'max-w-185 min-w-0 flex-1 wrap-break-word text-base leading-relaxed text-muted-foreground [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-code-chip [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-px [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[13px] [&_:not(pre)>code]:text-code-chip-foreground [&>p]:my-3.5 [&>ul]:my-3.5 [&>ul]:flex [&>ul]:list-disc [&>ul]:flex-col [&>ul]:gap-2 [&>ul]:pl-5 [&>ul]:marker:text-muted-foreground/64 [&_strong]:font-semibold [&_strong]:text-foreground [&>:first-child]:mt-0',
          isTool && toolClass
        )}
      >
        <MDX components={useMDXComponents()} />
        {end}
      </article>
      {isTool ? null : (
        <Toc className="hidden w-45 xl:block" groups={groupToc(shortenApiParts(toc))} toc={toc} />
      )}
    </div>
  );
};

const ScenesPage = ({ path, end }: Pick<ContentProps, 'path' | 'end'>) => {
  const column = useRef<HTMLDivElement>(null);
  useRememberLooks(column);
  const MDX = pageAt(path).body;

  return (
    <div className="@container/page">
      <div ref={column} className={pageColumn}>
        <MDX components={useMDXComponents()} />
        {end}
      </div>
    </div>
  );
};

const Content = (props: ContentProps) => {
  const { path, slug, title, description, markdownUrl, inScenes, section, end } = props;
  const scenes = sceneCount(slug);
  const Body = inScenes ? ScenesPage : Guide;

  return (
    <div className="flex flex-col gap-2">
      <PageBar section={section} title={title} markdownUrl={markdownUrl} />
      {toolPages.has(slug) ? (
        <ToolHero title={title} description={description} />
      ) : (
        <Hero slug={slug} title={title} description={description} />
      )}
      {scenes > 0 ? (
        <Views component={slug} title={title} scenes={scenes} inScenes={inScenes} />
      ) : null}
      <div className="px-3 pt-6 pb-8 lg:pr-8 lg:pl-10">
        <Body key={path} path={path} slug={slug} end={end} />
      </div>
    </div>
  );
};

const routeApi = getRouteApi('/docs/$');

const Page = () => {
  const { path, slug, inScenes, guide, markdownUrl, pageTree } = useFumadocsLoader(
    routeApi.useLoaderData()
  );

  return (
    <DocsShell tree={pageTree}>
      <Suspense>
        <Content
          path={path}
          slug={slug}
          title={guide.title}
          description={guide.description}
          markdownUrl={markdownUrl}
          inScenes={inScenes}
          section={sectionOf(pageTree.children, guide.url)}
          end={<PageEnd tree={pageTree} url={guide.url} />}
        />
      </Suspense>
    </DocsShell>
  );
};

const movedPages: Record<string, string> = { colours: 'colors', 'which-component': 'patterns' };

type PageData = Awaited<ReturnType<typeof serverLoader>>;

const searchMeta = ({ slug, title, description, url, inScenes, guide }: PageData) => {
  const examples = sceneCount(slug);
  const component = {
    title: guide.title,
    description: guide.description ?? description,
    examples,
    inScenes,
  };
  return examples > 0
    ? {
        title: componentTitle(component),
        description: componentDescription(component),
        share: componentShare(component),
        path: url,
      }
    : { title: pageTitle(title), description, path: url };
};

const linkPicture = ({ slug, guide }: PageData) =>
  sceneCount(slug) > 0 ? pictureMeta({ slug, title: guide.title }) : [];

const crumbsOf = ({ url, guide, inScenes }: PageData) =>
  breadcrumbs([
    { name: siteName, path: '/docs' },
    ...(guide.url === '/docs' ? [] : [{ name: guide.title, path: guide.url }]),
    ...(inScenes ? [{ name: 'Examples', path: url }] : []),
  ]);

export const Route = createFileRoute('/docs/$')({
  component: Page,
  loader: async ({ params }) => {
    const target = movedPages[params._splat ?? ''];
    if (target) throw redirect({ to: '/docs/$', params: { _splat: target }, statusCode: 301 });
    const page = params._splat ?? '';
    const [data] = await Promise.all([
      serverLoader({ data: page.split('/') }),
      preloadPage(page),
      preloadExamples(page),
    ]);
    await Promise.all([docs.getPage(data.path)?.preload(), preloadDrawing(data.slug)]);
    return data;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: [...shareMeta(searchMeta(loaderData)), ...linkPicture(loaderData)],
          links: [{ rel: 'canonical', href: absoluteUrl(loaderData.url) }],
          scripts: [crumbsOf(loaderData)],
        }
      : {},
});
