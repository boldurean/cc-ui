'use client';

import { XIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';

// Today is 15 December. A delivery that is late says by how many days.
const deliveries = [
  { what: '2 monitors', from: 'Hartmann', day: '27 November', site: 'Dublin', daysLate: 18 },
  { what: '40 power cable sets', from: 'Hartmann', day: '9 December', site: 'Dublin', daysLate: 6 },
  { what: '12 SSDs, 960 GB', from: 'Northlink', day: '11 December', site: 'Dublin', daysLate: 4 },
  { what: '1 core switch', from: 'Northlink', day: '12 December', site: 'Cork', daysLate: 3 },
  { what: '2 firewalls', from: 'Northlink', day: '14 December', site: 'Dublin', daysLate: 1 },
  { what: '6 access points', from: 'Northlink', day: '16 December', site: 'Dublin', daysLate: 0 },
  { what: '24 patch cables', from: 'Hartmann', day: '17 December', site: 'Cork', daysLate: 0 },
  {
    what: '12 docking stations',
    from: 'Hartmann',
    day: '18 December',
    site: 'Dublin',
    daysLate: 0,
  },
];

type Delivery = (typeof deliveries)[number];
type Filter = { name: string; fits: (delivery: Delivery) => boolean };

const filters: Filter[] = [
  { name: 'December', fits: ({ day }) => day.endsWith('December') },
  { name: 'Dublin', fits: ({ site }) => site === 'Dublin' },
  { name: 'Late', fits: ({ daysLate }) => daysLate > 0 },
];

const select = (active: Filter[]) =>
  deliveries.filter((delivery) => active.every(({ fits }) => fits(delivery)));

const hintFor = (active: Filter[]) => {
  const last = active.at(-1);
  return last === undefined
    ? 'No filter, so you see them all'
    : `Take away “${last.name}” to see ${select(active.slice(0, -1)).length}`;
};

const lateness = (days: number) => `${days} ${days === 1 ? 'day' : 'days'} late`;

const FilterBadge = ({ name, onRemove }: { name: string; onRemove: () => void }) => (
  <Badge
    render={
      <button aria-label={`${name}, take this filter away`} onClick={onRemove} type="button" />
    }
    size="lg"
    variant="secondary"
  >
    {name}
    <XIcon aria-hidden="true" />
  </Badge>
);

const DeliveryRow = ({ delivery: { what, from, day, daysLate } }: { delivery: Delivery }) => (
  <li className="flex items-center gap-3 border-t px-4 py-2 text-sm">
    <div className="min-w-0 flex-1">
      <p className="font-medium leading-5">{what}</p>
      <p className="text-muted-foreground text-xs leading-4">{from}</p>
    </div>
    <p className="w-28 text-muted-foreground @max-sm:hidden">{day}</p>
    <p
      className={`w-24 text-end ${daysLate > 0 ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
    >
      {daysLate > 0 ? lateness(daysLate) : 'On time'}
    </p>
  </li>
);

export function Badge17() {
  const [active, setActive] = useState(filters);
  const shown = select(active);

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex items-center justify-between gap-4 px-4 pt-3.5">
        <p className="font-semibold">Deliveries</p>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {shown.length} of {deliveries.length}
        </p>
      </div>
      <div className="flex min-h-12 items-center gap-2 py-2 ps-4 pe-2">
        <div className="flex flex-1 flex-wrap gap-2">
          {active.map(({ name }) => (
            <FilterBadge
              key={name}
              name={name}
              onRemove={() => setActive(active.filter((filter) => filter.name !== name))}
            />
          ))}
        </div>
        <Button
          onClick={() => setActive(active.length === 0 ? filters : [])}
          size="sm"
          variant="ghost"
        >
          {active.length === 0 ? 'Put them back' : 'Clear all'}
        </Button>
      </div>
      <ul>
        {shown.map((delivery) => (
          <DeliveryRow delivery={delivery} key={delivery.what} />
        ))}
      </ul>
      <p className="border-t px-4 py-3 text-muted-foreground text-sm">{hintFor(active)}</p>
    </div>
  );
}
