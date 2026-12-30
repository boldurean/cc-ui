import { Link } from '@tanstack/react-router';
import { Fragment } from 'react';
import { isControl, patternAt, patternsWith } from '@/components/docs/kit/patterns';
import { linkClassName } from '@/components/docs/kit/sections';
import { slugOf } from '@/lib/shared';
import { cn } from 'cn';

type PageLink = { name: string; slug: string };

const PageLinks = ({ links }: { links: readonly PageLink[] }) =>
  links.map(({ name, slug }, index) => (
    <Fragment key={slug}>
      {index > 0 ? ', ' : null}
      <Link to="/docs/$" params={{ _splat: slug }} className={linkClassName}>
        {name}
      </Link>
    </Fragment>
  ));

type PartLinksProps = { parts: readonly string[]; className?: string };

export const PartLinks = ({ parts, className }: PartLinksProps) => (
  <p className={cn('font-medium', className)}>
    <PageLinks links={parts.map((name) => ({ name, slug: slugOf(name) }))} />
  </p>
);

export const PartsAtWork = ({ pattern }: { pattern: string }) => (
  <PartLinks parts={patternAt(pattern)?.parts ?? []} className="my-3.5" />
);

const LikeEveryControl = () => (
  <>
    Sizes, states and keys are those of every{' '}
    <PageLinks links={[{ name: 'control', slug: 'controls' }]} />.
  </>
);

export const WorksIn = ({ component }: { component: string }) => {
  const links = patternsWith(component);
  const isOne = isControl(component);
  if (links.length === 0 && !isOne) return null;
  return (
    <p className="text-sm leading-5 text-muted-foreground">
      {links.length > 0 ? (
        <>
          Works in <PageLinks links={links} />.{' '}
        </>
      ) : null}
      {isOne ? <LikeEveryControl /> : null}
    </p>
  );
};
