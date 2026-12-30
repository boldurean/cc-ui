import type { ReactNode } from 'react';
import { cn } from 'cn';

type TextStyleProps = { name: string; look: string; sample: string; children: ReactNode };

export const TextStyle = ({ name, look, sample, children }: TextStyleProps) => (
  <li className="grid items-baseline gap-x-6 gap-y-1 border-t py-3.5 first:border-t-0 @lg:grid-cols-[14rem_minmax(0,1fr)]">
    <span className={cn('min-w-0 truncate text-foreground', look)}>{sample}</span>
    <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-sm leading-5 text-muted-foreground">
      <strong className="font-medium text-foreground">{name}.</strong>
      {children}
      <code className="rounded-sm bg-code-chip px-1.5 font-mono text-xs leading-5 text-code-chip-foreground">
        {look}
      </code>
    </span>
  </li>
);

export const TextStyles = ({ children }: { children: ReactNode }) => (
  <div className="not-prose @container my-5">
    <ul>{children}</ul>
  </div>
);
