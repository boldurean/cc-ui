import { AnchorProvider, ScrollProvider, type TOCItemType, TOCItem } from 'fumadocs-core/toc';
import { Link } from '@tanstack/react-router';
import { BugIcon } from 'lucide-react';
import {
  type ComponentType,
  type ReactNode,
  type RefObject,
  use,
  useEffect,
  useRef,
  useState,
} from 'react';
import { GlassMark } from '@/components/brand/glass-mark';
import { groupToc, shortenApiParts, type TocGroup } from '@/components/docs/toc-groups';
import { cn } from 'cn';
import { absoluteUrl } from '@/lib/meta';
import { once } from '@/lib/once';
import { githubRepo } from '@/lib/shared';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { Separator } from '@/registry/default/ui/separator';
import { SidebarTrigger } from '@/registry/default/ui/sidebar';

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
    {/* On a phone the words would leave no room for the page's name. */}
    <BugIcon className="sm:hidden" />
    <span className="max-sm:sr-only">Report an issue</span>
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

// A page's drawing is inline SVG, so it takes the theme's colors and our fonts, and follows the theme
// switch at once. Each page loads only its own.
type DrawingModule = { Hero: ComponentType; Compact: ComponentType };
const drawingModules = import.meta.glob<DrawingModule>('/src/drawings/pages/*.tsx');

/** Loads the drawing before the page shows, so it never pops in on a click. */
export const preloadDrawing = once((slug) =>
  Promise.resolve(drawingModules[`/src/drawings/pages/${slug}.tsx`]?.())
);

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

/** The header sits on the page itself: the name in ink, and the component drawn beside it in its
 *  own colors (owner, 15 December 2026, Paper boards "Docs header · A Color in the drawing"). */
export const Hero = ({ slug, title, description }: HeroProps) => (
  <header className="px-3 pt-4 lg:flex lg:min-h-64 lg:items-center lg:pr-8 lg:pl-10">
    <div className={cn(pageColumn, 'flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12')}>
      {/* In a narrow window the drawing gives way first, so a long title keeps its words whole. */}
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
      {/* The small drawing also stands in wherever the large one would shrink past reading. */}
      <div className="@container flex w-full max-w-[480px] lg:min-w-0 lg:justify-end">
        <Art slug={slug} />
      </div>
    </div>
  </header>
);

type ViewProps = { to: string; current: boolean; children: ReactNode };

const View = ({ to, current, children }: ViewProps) => (
  <Link
    to="/docs/$"
    params={{ _splat: to }}
    // The header stays the same on both, so the page must not jump to its top.
    resetScroll={false}
    activeOptions={{ exact: true }}
    aria-current={current ? 'page' : undefined}
    className="-mb-px flex items-center gap-2 rounded-t-sm border-b-2 border-transparent px-0.5 pb-2.5 text-base leading-5 font-medium text-muted-foreground outline-hidden transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[current=page]:border-primary aria-[current=page]:text-docs-ink dark:aria-[current=page]:border-docs-ink"
  >
    {children}
  </Link>
);

type ViewsProps = { component: string; title: string; scenes: number; inScenes: boolean };

/** A component has two pages under one header: how to use it, and where it is at work. */
export const Views = ({ component, title, scenes, inScenes }: ViewsProps) => (
  <div className="px-3 pt-6 lg:pr-8 lg:pl-10">
    <nav aria-label={title} className={cn(pageColumn, 'flex gap-6 border-b')}>
      <View to={component} current={!inScenes}>
        Guide
      </View>
      <View to={`scenes/${component}`} current={inScenes}>
        Scenes
        <span className="text-sm font-normal text-muted-foreground tabular-nums">{scenes}</span>
      </View>
    </nav>
  </div>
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

const stuckAt = 24;

// At the top of a page the contents start under the title, not at the top of the window. The list
// takes only the room that is left below that point, so its last link is never under the edge.
const useStartOf = (nav: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const element = nav.current;
    if (!element) return;

    const measure = () => {
      const top = Math.max(stuckAt, Math.round(element.getBoundingClientRect().top));
      element.style.setProperty('--contents-top', `${top}px`);
    };
    // The page grows when its drawing or a part of it arrives late, and that moves the contents too.
    const page = new ResizeObserver(measure);

    page.observe(document.body);
    window.addEventListener('scroll', measure, { passive: true });
    return () => {
      page.disconnect();
      window.removeEventListener('scroll', measure);
    };
  }, [nav]);
};

// The list scrolls on its own and keeps the section people read in view. It hides its scrollbar, as
// the sidebar does, and fades at the edges instead.
export const Toc = ({ toc }: { toc: TOCItemType[] }) => {
  const list = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  useStartOf(nav);

  return (
    <AnchorProvider toc={toc} single>
      <ScrollProvider containerRef={list}>
        <nav
          ref={nav}
          aria-label="On this page"
          className="sticky top-6 hidden w-45 shrink-0 self-start xl:block"
        >
          <ScrollArea
            ref={list}
            className="flex h-auto max-h-[calc(100dvh-var(--contents-top,14rem)-24px)] flex-col **:data-[slot=scroll-area-scrollbar]:hidden"
            overscrollContain
            scrollFade
          >
            <div className="flex flex-col gap-5">
              {groupToc(shortenApiParts(toc)).map((group) => (
                <TocGroupView key={group.items.at(0)?.url} {...group} />
              ))}
            </div>
          </ScrollArea>
        </nav>
      </ScrollProvider>
    </AnchorProvider>
  );
};
