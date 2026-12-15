import { createFileRoute, getRouteApi, notFound, redirect } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { useFumadocsLoader } from 'fumadocs-core/source/client';
import { type ReactNode, Suspense, use } from 'react';
import { useMDXComponents } from '@/components/mdx';
import { preloadExamples } from '@/components/docs/kit/sources';
import { Hero, PageBar, pageColumn, preloadDrawing, Toc } from '@/components/docs/page';
import { cn } from 'cn';
import { PageEnd } from '@/components/docs/page-end';
import { DocsShell } from '@/components/docs/shell';
import { sectionOf } from '@/components/docs/tree';
import { docs } from '@/lib/docs';
import { source } from '@/lib/source';
import { absoluteUrl, pageTitle, shareMeta, siteDescription } from '@/lib/meta';

const serverLoader = createServerFn({
  method: 'GET',
})
  .validator((slugs: string[]) => slugs)
  .handler(async ({ data: slugs }) => {
    const page = source.getPage(slugs);
    if (!page) throw notFound();

    return {
      path: page.path,
      url: page.url,
      title: page.data.title,
      description: page.data.description ?? siteDescription,
      slug: slugs.at(-1) ?? 'index',
      markdownUrl: `${page.url}.md`,
      pageTree: await source.serializePageTree(source.getPageTree()),
    };
  });

type ContentProps = {
  path: string;
  slug: string;
  markdownUrl: string;
  section?: ReactNode;
  end?: ReactNode;
};

const Content = ({ path, slug, markdownUrl, section, end }: ContentProps) => {
  const page = docs.getPage(path);
  if (!page) throw new Error(`unknown page: ${path}`);

  void preloadExamples(slug);
  const { toc } = use(page.load());
  const MDX = page.body;

  return (
    <div className="flex flex-col gap-2">
      <PageBar section={section} title={page.title} markdownUrl={markdownUrl} />
      <Hero slug={slug} title={page.title} description={page.description} />
      <div className="px-3 pt-6 pb-8 lg:pr-8 lg:pl-10">
        <div className={cn(pageColumn, 'flex gap-12')}>
          <article className="max-w-185 min-w-0 flex-1 text-base leading-relaxed text-muted-foreground [&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-code-chip [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-px [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[13px] [&_:not(pre)>code]:text-code-chip-foreground [&>p]:my-3.5 [&>ul]:my-3.5 [&>ul]:flex [&>ul]:list-disc [&>ul]:flex-col [&>ul]:gap-2 [&>ul]:pl-5 [&>ul]:marker:text-muted-foreground/64 [&_strong]:font-semibold [&_strong]:text-foreground [&>:first-child]:mt-0">
            <MDX components={useMDXComponents()} />
            {end}
          </article>
          <Toc toc={toc} />
        </div>
      </div>
    </div>
  );
};

const routeApi = getRouteApi('/docs/$');

const Page = () => {
  const { path, url, slug, markdownUrl, pageTree } = useFumadocsLoader(routeApi.useLoaderData());

  return (
    <DocsShell tree={pageTree}>
      <Suspense>
        <Content
          path={path}
          slug={slug}
          markdownUrl={markdownUrl}
          section={sectionOf(pageTree.children, url)}
          end={<PageEnd tree={pageTree} url={url} />}
        />
      </Suspense>
    </DocsShell>
  );
};

// Pages that moved keep their old address working (American spelling, 10 December 2026).
const movedPages: Record<string, string> = { colours: 'colors' };

export const Route = createFileRoute('/docs/$')({
  component: Page,
  loader: async ({ params }) => {
    const target = movedPages[params._splat ?? ''];
    if (target) throw redirect({ to: '/docs/$', params: { _splat: target }, statusCode: 301 });
    const page = params._splat ?? '';
    // Everything starts at once. The address already names the page, so its files don't wait for
    // the answer of the server.
    const [data] = await Promise.all([
      serverLoader({ data: page.split('/') }),
      docs.getPage(`${page}.mdx`)?.preload(),
      preloadDrawing(page),
      preloadExamples(page),
    ]);
    await Promise.all([docs.getPage(data.path)?.preload(), preloadDrawing(data.slug)]);
    return data;
  },
  head: ({ loaderData }) =>
    loaderData
      ? {
          meta: shareMeta({
            title: pageTitle(loaderData.title),
            description: loaderData.description,
            path: loaderData.url,
          }),
          links: [{ rel: 'canonical', href: absoluteUrl(loaderData.url) }],
        }
      : {},
});
