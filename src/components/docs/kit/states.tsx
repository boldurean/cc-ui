import type { ReactNode } from 'react';
import { cn } from 'cn';

export const Token = ({ children }: { children: string }) => (
  <code className="flex flex-wrap gap-x-[1ch] bg-transparent! p-0! text-xs! leading-5!">
    {children.split(' ').map((word) => (
      <span key={word}>{word}</span>
    ))}
  </code>
);

export type StateProps = { name: string; note: string; token?: string; children: ReactNode };

export const State = ({ name, note, token, children }: StateProps) => (
  <li className="flex flex-col gap-2 text-sm leading-5">
    <div className="flex h-32 items-center justify-center gap-4 rounded-xl px-4 text-foreground shadow-[0_0_0_1px_var(--border)]">
      {children}
    </div>
    <p className="text-muted-foreground">
      <strong className="font-medium text-foreground">{name}.</strong> {note}
    </p>
    {token ? <Token>{token}</Token> : null}
  </li>
);

const grids = {
  3: 'grid-cols-1 @sm:grid-cols-2 @2xl:grid-cols-3',
  4: 'grid-cols-2 @2xl:grid-cols-4',
};

type StatesProps = { columns?: keyof typeof grids; children: ReactNode };

export const States = ({ columns = 3, children }: StatesProps) => (
  <div className="not-prose @container my-6">
    <ul className={cn('grid gap-x-3 gap-y-5', grids[columns])}>{children}</ul>
  </div>
);
