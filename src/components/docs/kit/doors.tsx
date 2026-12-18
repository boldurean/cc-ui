import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { ArrowRightIcon } from 'lucide-react';

export type DoorProps = {
  /** The page it opens, such as check. */
  to: string;
  title: string;
  children: ReactNode;
};

/** A place to go next: its name, and what people get there. */
export const Door = ({ to, title, children }: DoorProps) => (
  <li>
    <Link
      className="group/door block rounded-md text-sm leading-5 text-muted-foreground no-underline outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 [&_p]:m-0"
      params={{ _splat: to }}
      to="/docs/$"
    >
      <strong className="flex items-center gap-1.5 font-semibold text-base leading-6 text-foreground">
        {title}
        <ArrowRightIcon className="size-3.5 text-muted-foreground transition-transform duration-150 group-hover/door:translate-x-0.5 motion-reduce:transition-none" />
      </strong>
      {children}
    </Link>
  </li>
);

export const Doors = ({ children }: { children: ReactNode }) => (
  <div className="not-prose my-8 border-t pt-7">
    <ul className="grid gap-x-7 gap-y-5 sm:grid-cols-3">{children}</ul>
  </div>
);
