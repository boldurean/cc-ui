import type { ReactNode } from 'react';

export type LookProps = { name: string; sample: ReactNode; children: ReactNode };

export const Look = ({ name, sample, children }: LookProps) => (
  <li className="grid items-center gap-x-6 gap-y-2.5 border-t py-3.5 first:border-t-0 @md:grid-cols-[10.5rem_minmax(0,1fr)]">
    <div className="flex min-w-0" inert>
      {sample}
    </div>
    <div className="text-base leading-6 text-muted-foreground *:[p]:inline">
      <strong className="font-semibold text-foreground">{name}.</strong> {children}
    </div>
  </li>
);

export const Looks = ({ children }: { children: ReactNode }) => (
  <div className="not-prose @container my-4">
    <ul className="flex flex-col">{children}</ul>
  </div>
);
