import { AnchorProvider, type TOCItemType, TOCItem } from 'fumadocs-core/toc';
import { type ReactNode, useState } from 'react';
import { GlassDots } from '@/components/brand/glass-mark';
import { groupToc, shortenApiParts, type TocGroup } from '@/components/docs/toc-groups';
import { cn } from 'cn';
import { absoluteUrl } from '@/lib/meta';
import { githubRepo } from '@/lib/shared';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Separator } from '@/registry/default/ui/separator';
import { SidebarTrigger } from '@/registry/default/ui/sidebar';

const plotters = import.meta.glob<string>('/src/plotter/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});

const firstMatch = (slug: string, patterns: readonly RegExp[]) =>
  patterns
    .map((pattern) =>
      Object.keys(plotters).find(
        (file) => file.startsWith(`/src/plotter/${slug}/`) && pattern.test(file)
      )
    )
    .find((file) => file !== undefined);

export type Plotter = { compact: string; hero: string };

export const plotterFor = (slug: string): Plotter | undefined => {
  const compact = firstMatch(slug, [/compact.*anim|anim.*compact/, /anim/]);
  if (compact === undefined) return undefined;
  const hero = firstMatch(slug, [/hero\.animated/]) ?? compact;
  return { compact: plotters[compact] ?? '', hero: plotters[hero] ?? '' };
};

const copyMarkdown = async (url: string) => {
  const text = await fetch(url).then((response) => response.text());
  await navigator.clipboard.writeText(text);
};

const CopyPage = ({ markdownUrl }: { markdownUrl: string }) => {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    await copyMarkdown(markdownUrl);
    setCopied(true);
  };

  return (
    <Button variant="outline" size="sm" onClick={handleClick}>
      {copied ? 'Copied' : 'Copy page'}
    </Button>
  );
};

// Opens the bug form in the public feedback repo with this page already filled in.
const reportUrl = (pageUrl: string) =>
  `${githubRepo}/issues/new?${new URLSearchParams({ template: 'bug.yml', page: absoluteUrl(pageUrl) })}`;

const ReportIssue = ({ pageUrl }: { pageUrl: string }) => (
  <Button
    variant="ghost"
    size="sm"
    nativeButton={false}
    render={({ children, ...props }) => (
      <a {...props} href={reportUrl(pageUrl)} target="_blank" rel="noreferrer">
        {children}
      </a>
    )}
  >
    Report an issue
  </Button>
);

type PageBarProps = { section?: ReactNode; title: ReactNode; markdownUrl: string };

export const PageBar = ({ section, title, markdownUrl }: PageBarProps) => (
  <div className="flex h-10 items-center justify-between gap-3 pr-3 pl-1">
    <div className="flex min-w-0 items-center gap-2">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-4" />
      <Breadcrumb className="min-w-0">
        <BreadcrumbList className="flex-nowrap">
          {section ? (
            <>
              {/* A phone has room for the page's name only. */}
              <BreadcrumbItem className="shrink-0 max-sm:hidden">{section}</BreadcrumbItem>
              <BreadcrumbSeparator className="max-sm:hidden" />
            </>
          ) : null}
          <BreadcrumbItem className="min-w-0">
            <BreadcrumbPage className="truncate">{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </div>
    <div className="flex shrink-0 gap-1.5">
      <ReportIssue pageUrl={markdownUrl.replace(/\.md$/, '')} />
      <CopyPage markdownUrl={markdownUrl} />
    </div>
  </div>
);

/** The one reading column: article (740) + gap (48) + contents (180), centered on wide screens. */
export const pageColumn = 'mx-auto w-full max-w-242';

// The drawings are ink lines on a clear ground. On the sheet they turn white, as on a blueprint. Their
// faint guides would drown in the blue, so a copy under each line makes the faint ones twice as strong.
const Drawing = ({ compact, hero }: Plotter) => (
  <picture className="contents">
    <source media="(min-width: 1024px)" srcSet={hero} />
    <img
      src={compact}
      alt=""
      className="h-full w-full object-contain p-4 brightness-0 drop-shadow-[0_0_0_white] invert lg:p-3"
    />
  </picture>
);

type HeroProps = { title: ReactNode; description?: ReactNode; plotter?: Plotter };

/** The header stays neutral, so any color can live on the page. The one blue thing on it is the
 *  drawing's own sheet, a blueprint. A page without a drawing shows the mark's dots there. */
export const Hero = ({ title, description, plotter }: HeroProps) => (
  <header className="rounded-xl bg-muted p-5 lg:py-8 lg:pr-8 lg:pl-10">
    <div className={cn(pageColumn, 'flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10')}>
      {/* In a narrow window the sheet gives way first, so a long title keeps its words whole. */}
      <div className="flex flex-1 flex-col gap-3 lg:min-w-80">
        <h1 className="text-4xl leading-10 font-bold tracking-[-0.01em] text-foreground lg:text-5xl lg:leading-[52px]">
          {title}
        </h1>
        {description ? (
          <p className="max-w-md text-base leading-6 text-muted-foreground lg:text-lg lg:leading-[26px]">
            {description}
          </p>
        ) : null}
      </div>
      <div className="flex h-32 items-center justify-center rounded-lg bg-linear-to-b from-blueprint-top to-blueprint-bottom lg:h-[258px] lg:w-[480px] lg:min-w-0">
        {plotter ? <Drawing {...plotter} /> : <GlassDots className="w-32 lg:w-60" />}
      </div>
    </div>
  </header>
);

const TocGroupView = ({ label, items }: TocGroup) => (
  <div className="flex flex-col gap-0.5">
    {label ? (
      <p className="px-2.5 pb-1 text-[13px] leading-5 font-semibold text-foreground">{label}</p>
    ) : null}
    {items.map((item) => (
      <TOCItem
        key={item.url}
        href={item.url}
        style={{ paddingInlineStart: `${10 + Math.max(0, item.depth - 2) * 12}px` }}
        className="flex min-h-7 items-center rounded-md pr-2.5 text-sm leading-5 text-muted-foreground hover:text-foreground data-[active=true]:bg-accent data-[active=true]:font-semibold data-[active=true]:text-docs-ink"
      >
        {item.title}
      </TOCItem>
    ))}
  </div>
);

export const Toc = ({ toc }: { toc: TOCItemType[] }) => (
  <AnchorProvider toc={toc} single>
    <nav
      aria-label="On this page"
      className="sticky top-6 hidden max-h-[calc(100dvh-48px)] w-45 shrink-0 scroll-fade-y flex-col gap-5 self-start overflow-y-auto xl:flex"
    >
      {groupToc(shortenApiParts(toc)).map((group) => (
        <TocGroupView key={group.items.at(0)?.url} {...group} />
      ))}
    </nav>
  </AnchorProvider>
);
