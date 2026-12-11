import type { ReactNode } from 'react';

export const Steps = ({ children }: { children: ReactNode }) => (
  <ol className="not-prose my-4 flex flex-col gap-4 [counter-reset:step]">{children}</ol>
);

export const Step = ({ title, children }: { title: ReactNode; children?: ReactNode }) => (
  <li className="relative flex flex-col gap-2 pl-8 [counter-increment:step] before:absolute before:top-0 before:left-0 before:flex before:size-5 before:items-center before:justify-center before:rounded-full before:font-mono before:text-[11px] before:leading-4 before:text-foreground before:border before:border-input before:content-[counter(step)]">
    <p className="text-[15px] leading-5 text-foreground">{title}</p>
    {children}
  </li>
);
