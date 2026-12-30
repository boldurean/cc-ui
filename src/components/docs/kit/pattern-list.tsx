import { Link } from '@tanstack/react-router';
import type { ComponentType } from 'react';
import { type Pattern, patterns } from '@/components/docs/kit/patterns';
import { Still as Choosing } from '@/drawings/pages/choosing';
import { Still as Deleting } from '@/drawings/pages/deleting';
import { Still as DialogsAndSheets } from '@/drawings/pages/dialogs-and-sheets';
import { Still as EmptyStates } from '@/drawings/pages/empty-states';
import { Still as Errors } from '@/drawings/pages/errors';
import { Still as Forms } from '@/drawings/pages/forms';
import { Still as Loading } from '@/drawings/pages/loading';
import { Still as Messages } from '@/drawings/pages/messages';
import { Still as Navigation } from '@/drawings/pages/navigation';
import { Still as Saving } from '@/drawings/pages/saving';
import { Still as SearchAndFilters } from '@/drawings/pages/search-and-filters';

export const stills: Record<string, ComponentType> = {
  choosing: Choosing,
  deleting: Deleting,
  'dialogs-and-sheets': DialogsAndSheets,
  'empty-states': EmptyStates,
  errors: Errors,
  forms: Forms,
  loading: Loading,
  messages: Messages,
  navigation: Navigation,
  saving: Saving,
  'search-and-filters': SearchAndFilters,
};

const PatternCard = ({ slug, name, job }: Pattern) => {
  const Still = stills[slug];

  return (
    <Link
      to="/docs/$"
      params={{ _splat: slug }}
      className="group/pattern flex flex-col gap-4 rounded-md no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring"
    >
      <span className="block h-36">{Still ? <Still /> : null}</span>
      <span className="flex flex-col gap-0.5 text-sm leading-5 text-muted-foreground">
        <strong className="text-base leading-6 font-semibold text-foreground group-hover/pattern:text-docs-ink">
          {name}
        </strong>
        {job}
      </span>
    </Link>
  );
};

export const PatternList = () => (
  <div className="not-prose my-10">
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
      {patterns.map((pattern) => (
        <li key={pattern.slug}>
          <PatternCard {...pattern} />
        </li>
      ))}
    </ul>
  </div>
);
