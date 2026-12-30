import type { ReactNode } from 'react';

type StateProps = { name: string; note: string; children: ReactNode };

export const State = ({ name, note, children }: StateProps) => (
  <li className="flex flex-col gap-2 text-sm leading-5">
    <div className="flex h-32 items-center justify-center gap-4 rounded-xl px-4 text-foreground shadow-[0_0_0_1px_var(--border)]">
      {children}
    </div>
    <p className="text-muted-foreground">
      <strong className="font-medium text-foreground">{name}.</strong> {note}
    </p>
  </li>
);

export const States = ({ children }: { children: ReactNode }) => (
  <div className="not-prose @container my-6">
    <ul className="grid grid-cols-1 gap-x-3 gap-y-5 @sm:grid-cols-2 @2xl:grid-cols-3">
      {children}
    </ul>
  </div>
);
