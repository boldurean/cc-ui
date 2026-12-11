import { Link } from '@tanstack/react-router';
import { findNeighbour, type Item, type Root } from 'fumadocs-core/page-tree';
import type { ReactNode } from 'react';
import { sectionOf } from '@/components/docs/tree';
import { cn } from 'cn';

const ring =
  'outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background';

const toDocs = (item: Item) => ({ _splat: item.url.replace(/^\/docs\/?/, '') });

const icon = (path: string, className: string) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn('shrink-0', className)}
  >
    <path d={path} />
  </svg>
);

// Forward is what people want, so the next page is one wide, short bar.
const UpNext = ({ item, section }: { item: Item; section?: ReactNode }) => (
  <Link
    to="/docs/$"
    params={toDocs(item)}
    className={cn(
      'flex items-center gap-4 rounded-xl bg-muted px-5 py-4 transition-colors hover:bg-accent',
      ring
    )}
  >
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-xs text-muted-foreground">
        Up next
        {section ? <> · {section}</> : null}
      </span>
      <span className="truncate text-[17px] leading-[22px] font-medium text-foreground">
        {item.name}
      </span>
    </span>
    {icon('M4 10h12M11 5l5 5-5 5', 'size-5 text-foreground')}
  </Link>
);

// The page before stays a quiet line under the bar.
const Back = ({ item }: { item: Item }) => (
  <Link
    to="/docs/$"
    params={toDocs(item)}
    className={cn(
      'flex w-fit items-center gap-1.5 rounded-sm text-[13px] text-muted-foreground transition-colors hover:text-foreground',
      ring
    )}
  >
    {icon('M12.5 5 7.5 10l5 5', 'size-3.5')}
    <span>
      <span className="sr-only">Previous: </span>
      {item.name}
    </span>
  </Link>
);

// Owner's pick, 10 December 2026 (Paper "Page end · R2" D): the next page as a bar, the previous
// as a line under it, in sidebar order. When the next page starts a new group, the bar names it.
export const PageEnd = ({ tree, url }: { tree: Root; url: string }) => {
  const { previous, next } = findNeighbour(tree, url);
  if (!previous && !next) return null;

  const here = sectionOf(tree.children, url);
  const nextSection = next ? sectionOf(tree.children, next.url) : undefined;

  return (
    <nav aria-label="More pages" className="not-prose mt-16 flex flex-col gap-2.5">
      {next ? (
        <UpNext item={next} section={nextSection === here ? undefined : nextSection} />
      ) : null}
      {previous ? <Back item={previous} /> : null}
    </nav>
  );
};
