import { AnchorProvider, ScrollProvider, type TOCItemType, TOCItem } from 'fumadocs-core/toc';
import { Link } from '@tanstack/react-router';
import { BugIcon, CheckIcon, CopyIcon } from 'lucide-react';
import { type ReactNode, type RefObject, use, useEffect, useRef, useState } from 'react';
import { GlassMark } from '@/components/brand/glass-mark';
import { WorksIn } from '@/components/docs/kit/pattern-links';
import type { TocGroup } from '@/components/docs/toc-groups';
import { nameUnder } from '@/components/docs/tree';
import { cn } from 'cn';
import { absoluteUrl } from '@/lib/meta';
import { preloadDrawing } from '@/drawings/load';
import { githubRepo } from '@/lib/shared';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Separator } from '@/registry/default/ui/separator';
import { SidebarTrigger } from '@/registry/default/ui/sidebar';

const copyMarkdown = async (url: string) => {
  const text = await fetch(url).then((response) => response.text());
  await navigator.clipboard.writeText(text);
};

const onNarrowBar = '@2xl:hidden';
const onWideBar = '@max-2xl:sr-only';

const CopyPage = ({ markdownUrl }: { markdownUrl: string }) => {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    await copyMarkdown(markdownUrl);
    setCopied(true);
  };

  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <Button variant="outline" size="sm" onClick={handleClick}>
      <Icon className={onNarrowBar} />
      <span className={onWideBar}>{copied ? 'Copied' : 'Copy page'}</span>
    </Button>
  );
};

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
    <BugIcon className={onNarrowBar} />
    <span className={onWideBar}>Report an issue</span>
  </Button>
);

type PlaceProps = { section?: ReactNode; title: ReactNode; className?: string };

const Place = ({ section, title, className }: PlaceProps) => (
  <Breadcrumb className={cn('min-w-0', className)}>
    <BreadcrumbList className="flex-nowrap">
      {section ? (
        <>
          <BreadcrumbItem className="shrink-0 @max-[60rem]:hidden">{section}</BreadcrumbItem>
          <BreadcrumbSeparator className="@max-[60rem]:hidden" />
        </>
      ) : null}
      <BreadcrumbItem className="min-w-0">
        <BreadcrumbPage className="truncate">{nameUnder(section, title)}</BreadcrumbPage>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

type PageBarProps = {
  section?: ReactNode;
  title: ReactNode;
  markdownUrl: string;
  children?: ReactNode;
};

const barClass =
  '@container sticky top-0 z-10 -m-2 bg-background p-2 **:-scroll-mt-14 after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-4 after:bg-linear-to-b after:from-background after:to-background/0 md:rounded-t-3xl';

const inTheMiddle =
  '@max-md:grid-cols-[minmax(0,1fr)_auto_minmax(min-content,1fr)] @2xl:grid-cols-[minmax(0,1fr)_auto_minmax(min-content,1fr)]';

export const PageBar = ({ section, title, markdownUrl, children }: PageBarProps) => (
  <div className={barClass} data-slot="page-bar">
    <div
      className={cn(
        'grid min-h-10 grid-cols-[minmax(0,1fr)_auto_min-content] items-center gap-3 pr-3 pl-1',
        children && inTheMiddle
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger />
        <Separator orientation="vertical" className={cn('h-4', children && '@max-md:hidden')} />
        <Place section={section} title={title} className={cn(children && '@max-md:hidden')} />
      </div>
      {children}
      <div className="col-start-3 flex shrink-0 justify-end gap-1.5">
        <ReportIssue pageUrl={markdownUrl.replace(/\.md$/, '')} />
        <CopyPage markdownUrl={markdownUrl} />
      </div>
    </div>
  </div>
);

export const pageColumn = 'mx-auto w-full max-w-242';

const Art = ({ slug }: { slug: string }) => {
  const drawing = use(preloadDrawing(slug));
  if (drawing)
    return (
      <>
        <div className="w-full max-w-sm @md:hidden">
          <drawing.Compact />
        </div>
        <div className="w-full @max-md:hidden">
          <drawing.Hero />
        </div>
      </>
    );
  return <GlassMark className="size-28 lg:size-42" />;
};

type HeroProps = { slug: string; title: ReactNode; description?: ReactNode };

const HeroWords = ({ title, description }: Omit<HeroProps, 'slug'>) => (
  <>
    <h1 className="text-4xl leading-10 font-bold tracking-[-0.01em] text-foreground lg:text-5xl lg:leading-[52px]">
      {title}
    </h1>
    {description ? (
      <p className="text-base leading-6 text-muted-foreground lg:text-lg lg:leading-[26px]">
        {description}
      </p>
    ) : null}
  </>
);

export const ToolHero = (words: Omit<HeroProps, 'slug'>) => (
  <header className="px-3 pt-6 lg:pt-10 lg:pr-8 lg:pl-10">
    <div className={cn(pageColumn, 'flex flex-col gap-3')}>
      <HeroWords {...words} />
    </div>
  </header>
);

export const Hero = ({ slug, title, description }: HeroProps) => (
  <header className="px-3 pt-4 lg:flex lg:min-h-64 lg:items-center lg:pr-8 lg:pl-10">
    <div className={cn(pageColumn, 'flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12')}>
      <div className="flex flex-1 flex-col gap-3 lg:min-w-80 [&>p]:max-w-md">
        <HeroWords title={title} description={description} />
        <WorksIn component={slug} />
      </div>
      <div className="@container flex w-full max-w-[480px] lg:min-w-0 lg:justify-end">
        <Art slug={slug} />
      </div>
    </div>
  </header>
);

type ViewProps = { to: string; current: boolean; children: ReactNode };

const View = ({ to, current, children }: ViewProps) => (
  <SegmentedControlItem
    className="@2xl:w-31"
    render={({ children: name, ...props }) => (
      <Link
        {...props}
        to="/docs/$"
        params={{ _splat: to }}
        activeOptions={{ exact: true }}
        aria-current={current ? 'page' : undefined}
      >
        {name}
      </Link>
    )}
  >
    {children}
  </SegmentedControlItem>
);

type ViewsProps = { component: string; scenes: number; inScenes: boolean };

export const Views = ({ component, scenes, inScenes }: ViewsProps) => (
  <SegmentedControl aria-label="Guide and scenes" render={<nav />} size="lg">
    <View to={component} current={!inScenes}>
      Guide
    </View>
    <View to={`scenes/${component}`} current={inScenes}>
      Scenes
      <Badge className="@max-xs:hidden" variant="secondary">
        {scenes}
      </Badge>
    </View>
  </SegmentedControl>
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
        className="flex items-center rounded-md py-1 pr-2.5 text-sm leading-5 text-muted-foreground hover:text-foreground data-[active=true]:bg-accent data-[active=true]:font-semibold data-[active=true]:text-docs-ink"
      >
        {item.title}
      </TOCItem>
    ))}
  </div>
);

const stuckAt = 80;

const useStartOf = (nav: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const element = nav.current;
    if (!element) return;

    const measure = () => {
      const top = Math.max(stuckAt, Math.round(element.getBoundingClientRect().top));
      element.style.setProperty('--contents-top', `${top}px`);
    };
    const page = new ResizeObserver(measure);

    page.observe(document.body);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      page.disconnect();
      window.removeEventListener('scroll', measure);
    };
  }, [nav]);
};

type TocProps = { className: string; groups: readonly TocGroup[]; toc: TOCItemType[] };

export const Toc = ({ className, groups, toc }: TocProps) => {
  const list = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  useStartOf(nav);

  return (
    <AnchorProvider toc={toc} single>
      <ScrollProvider containerRef={list}>
        <div className={cn('shrink-0', className)}>
          <nav ref={nav} aria-label="On this page" className="sticky top-20">
            <ScrollArea
              ref={list}
              className="flex h-auto max-h-[calc(100dvh-var(--contents-top,14rem)-24px)] flex-col **:data-[slot=scroll-area-scrollbar]:hidden"
              overscrollContain
              scrollFade
            >
              <div className="flex flex-col gap-5">
                {groups.map((group) => (
                  <TocGroupView key={group.items.at(0)?.url} {...group} />
                ))}
              </div>
            </ScrollArea>
          </nav>
        </div>
      </ScrollProvider>
    </AnchorProvider>
  );
};
