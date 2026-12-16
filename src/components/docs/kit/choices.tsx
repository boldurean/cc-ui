import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { choicePictures } from '@/components/docs/kit/choice-pictures';
import { linkClassName } from '@/components/docs/kit/sections';
import { cn } from 'cn';

/** A component's page is named after it: Alert dialog lives at alert-dialog. */
export const slugOf = (component: string) => component.toLowerCase().replaceAll(' ', '-');

export type ChoiceProps = { component: string; job: string; children: ReactNode };

// One answer: the job, why, and the component that does it. The picture only repeats the words.
export const Choice = ({ component, job, children }: ChoiceProps) => {
  const slug = slugOf(component);

  return (
    <li className="flex items-center gap-x-5 gap-y-3 border-t py-3.5 first:border-t-0 max-sm:flex-wrap">
      <div
        inert
        aria-hidden="true"
        className="relative h-23 w-38 shrink-0 overflow-hidden rounded-lg bg-muted text-xs leading-4 text-foreground after:absolute after:inset-0 after:rounded-lg after:inset-ring after:inset-ring-border"
      >
        {choicePictures[slug]}
      </div>
      <div className="min-w-0 flex-1 text-sm leading-5 max-sm:basis-full">
        <strong className="block text-base leading-6 font-semibold text-foreground">{job}</strong>
        {children}
      </div>
      <Link
        to="/docs/$"
        params={{ _splat: slug }}
        className={cn(linkClassName, 'shrink-0 text-sm font-medium')}
      >
        {component}
      </Link>
    </li>
  );
};

export const Choices = ({ children }: { children: ReactNode }) => (
  // The article styles its own lists, so this one stands in a box.
  <div className="not-prose my-4">
    <ul className="[&_p]:m-0">{children}</ul>
  </div>
);
