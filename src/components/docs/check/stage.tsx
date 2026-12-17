import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { Advice } from '@/components/docs/check/advice';
import { linkClassName } from '@/components/docs/kit/sections';
import { ScrollArea } from '@/registry/default/ui/scroll-area';
import { cn } from 'cn';

const signs = {
  dont: { word: 'Don’t', circle: 'bg-gray-400', path: 'M6.6 6.6l6.8 6.8M13.4 6.6l-6.8 6.8' },
  good: { word: 'Do', circle: 'bg-success', path: 'M5.8 10.3l2.8 2.8 5.6-5.8' },
};

const Picture = ({ kind, children }: { kind: keyof typeof signs; children: ReactNode }) => {
  const { word, circle, path } = signs[kind];

  return (
    <figure className="m-0 flex min-w-0 flex-1 flex-col gap-2.5">
      <div inert className="flex h-34 items-center justify-center rounded-xl bg-muted px-3">
        {children}
      </div>
      <figcaption className="flex items-center justify-center gap-2 text-sm font-medium text-foreground">
        <svg aria-hidden="true" viewBox="0 0 20 20" className={cn('size-4.5 rounded-full', circle)}>
          <path d={path} fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        {word}
      </figcaption>
    </figure>
  );
};

/** The guideline behind a fault, with a wrong and a right picture. */
export const Guideline = ({ rule, why, guide, dont, good }: Advice) => (
  <section className="grid gap-x-12 gap-y-6 @3xl:grid-cols-2 @3xl:px-4">
    <div className="flex flex-col items-start gap-2 @max-3xl:px-1">
      <h2 className="text-2xl leading-8 font-bold tracking-[-0.01em] text-foreground">{rule}</h2>
      <p className="text-base leading-6 text-muted-foreground">{why}</p>
      <Link
        to="/docs/$"
        params={{ _splat: guide.slug }}
        className={cn(linkClassName, 'mt-1 text-sm font-medium')}
      >
        From the guide of {guide.name}
      </Link>
    </div>
    <div className="flex gap-3 max-sm:flex-col">
      <Picture kind="dont">{dont}</Picture>
      <Picture kind="good">{good}</Picture>
    </div>
  </section>
);

type StageProps = { bar: ReactNode; code: ReactNode; side: ReactNode; under: ReactNode };

/** Code on the left, what it is about on the right, and the guideline below both. */
export const Stage = ({ bar, code, side, under }: StageProps) => (
  <div className="@container not-prose flex flex-col gap-8">
    <div className="rounded-3xl bg-muted p-1">
      <div className="flex min-h-12 flex-wrap items-center gap-x-3 gap-y-1 py-1.5 pr-2 pl-3">
        {bar}
      </div>
      <div className="grid @3xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <div className="h-[var(--code-height,--spacing(102))] overflow-hidden rounded-2xl border bg-background bg-clip-padding ring-ring/24 transition-shadow has-[textarea:focus]:border-ring has-[textarea:focus]:ring-[3px]">
          <ScrollArea>{code}</ScrollArea>
        </div>
        <div className="min-w-0 px-4 @max-3xl:pt-2">{side}</div>
      </div>
    </div>
    {under}
  </div>
);
