'use client';

import { ChevronDownIcon, TriangleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

const price = 12.5;

const jobs = [
  { place: 'Rack A4, Dublin', day: 'Thursday', pieces: 2 },
  { place: 'Rack B2, Cork', day: 'Friday', pieces: 4 },
  { place: 'Rack C3, Bristol', day: 'Monday', pieces: 2 },
];

const needed = jobs.reduce((sum, { pieces }) => sum + pieces, 0);
const cost = `€${(needed * price).toLocaleString('en', { minimumFractionDigits: 2 })}`;

const states = {
  open: {
    text: `${jobs.length} jobs need ${needed} of them`,
    note: `${needed} rail kits, ${cost}`,
    action: `Order ${needed}`,
  },
  ordered: {
    text: `${needed} are ordered for ${jobs.length} jobs`,
    note: 'They arrive tomorrow',
    action: 'Ordered',
  },
};

const line = 'flex items-center gap-3 border-t ps-10 @max-xs:gap-2 @max-xs:ps-4';

const JobList = () => (
  <ul>
    {jobs.map(({ place, day, pieces }) => (
      <li className={`${line} min-h-9 py-1.5 pe-4`} key={place}>
        <span className="flex-1">{place}</span>
        <span className="w-18 text-muted-foreground @max-xs:w-16">{day}</span>
        <span className="w-6 text-end tabular-nums">
          {pieces}
          <span className="sr-only"> rail kits</span>
        </span>
      </li>
    ))}
  </ul>
);

export function Collapsible12() {
  const [state, setState] = useState<keyof typeof states>('open');
  const { text, note, action } = states[state];

  return (
    // Without the role of an alert, else a screen reader reads the jobs out each time it opens.
    <Alert
      className="@container block max-w-md overflow-hidden bg-background p-0"
      role={undefined}
      variant="warning"
    >
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="group flex w-full cursor-pointer items-start gap-2 rounded-[calc(var(--radius-xl)-1px)] bg-warning/4 px-4 py-3 text-start leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-panel-open:rounded-b-none">
          <TriangleAlertIcon aria-hidden="true" className="h-lh w-4 shrink-0 text-warning" />
          <span className="flex flex-1 flex-col gap-0.5">
            <span className="font-medium">No 1U rail kits left</span>
            <span className="text-muted-foreground">{text}</span>
          </span>
          <ChevronDownIcon
            aria-hidden="true"
            className="h-lh w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-180 motion-reduce:transition-none"
          />
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <JobList />
          <div className={`${line} min-h-12 py-2 pe-2.5`}>
            <p aria-live="polite" className="flex-1 text-muted-foreground tabular-nums">
              {note}
            </p>
            <Button
              className="min-w-19"
              disabled={state === 'ordered'}
              focusableWhenDisabled
              onClick={() => setState('ordered')}
              size="sm"
              variant="outline"
            >
              {action}
            </Button>
          </div>
        </CollapsiblePanel>
      </Collapsible>
    </Alert>
  );
}
