'use client';

import { LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Label } from '@/registry/default/ui/label';

const weeks = ['Week 45', 'Week 46', 'Week 47', 'Week 48'];

// The power of each week, in percent of the highest one.
const sites = [
  { name: 'Dublin', power: [74, 88, 80, 100] },
  { name: 'Leeds', power: [62, 72, 92, 84] },
  { name: 'Bristol', power: [56, 48, 66, 72] },
  { name: 'Cork', power: [44, 60, 52, 64] },
];

const names = sites.map(({ name }) => name);

// The parent box may ask for no site at all, or for the list that is there already.
const keepOne = (next: string[], now: string[]) => {
  const unchanged = next.length === now.length && next.every((name) => now.includes(name));
  if (unchanged) return now.length === names.length ? names.slice(0, 1) : names;
  return next.length === 0 ? names.filter((name) => now.includes(name)).slice(0, 1) : next;
};

const SiteRow = ({ name, last }: { name: string; last: boolean }) => (
  <Label className="ms-4 h-8.5 gap-2.5 font-normal">
    <Checkbox disabled={last} value={name} />
    {name}
    {last && (
      <span className="ms-auto flex items-center gap-1 text-muted-foreground text-xs leading-4">
        <LockIcon aria-hidden="true" className="size-3" />
        Keep one
      </span>
    )}
  </Label>
);

const SiteChart = ({ name, power }: (typeof sites)[number]) => (
  <div className="flex min-h-0 min-w-0 flex-col gap-1">
    <p className="text-[.6875rem] leading-4">{name}</p>
    <div className="flex min-h-0 flex-1 items-end gap-[6%]">
      {weeks.map((week, place) => (
        <span
          className="flex-1 rounded-xs bg-cobalt-400/48"
          key={week}
          style={{ height: `${power.at(place)}%` }}
        />
      ))}
    </div>
  </div>
);

const Preview = ({ picked }: { picked: string[] }) => (
  <div
    aria-hidden="true"
    className="flex h-47 w-41 items-center justify-center rounded-xl bg-muted @max-sm:hidden"
  >
    <div className="flex h-40 w-31 flex-col gap-2.5 rounded-sm border bg-background p-3.5 shadow-xs/5">
      <div
        className={`grid min-h-0 flex-1 auto-rows-fr gap-2 ${picked.length > 2 ? 'grid-cols-2' : 'grid-cols-1'}`}
      >
        {sites
          .filter(({ name }) => picked.includes(name))
          .map((site) => (
            <SiteChart key={site.name} {...site} />
          ))}
      </div>
      <span className="h-1 rounded-full bg-muted" />
      <span className="h-1 w-2/3 rounded-full bg-muted" />
    </div>
  </div>
);

export function CheckboxGroup15() {
  const [picked, setPicked] = useState(['Dublin']);

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle id="report-sites">Power report, November</CardTitle>
      </CardHeader>
      <CardPanel className="flex gap-5">
        <CheckboxGroup
          allValues={names}
          aria-labelledby="report-sites"
          className="min-w-0 flex-1 items-stretch gap-0"
          onValueChange={(next) => setPicked(keepOne(next, picked))}
          value={picked}
        >
          <Label className="h-8.5 gap-2.5">
            <Checkbox parent />
            All sites
          </Label>
          {names.map((name) => (
            <SiteRow key={name} last={picked.length === 1 && picked.includes(name)} name={name} />
          ))}
        </CheckboxGroup>
        <Preview picked={picked} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {picked.length} of {names.length} sites
        </CardDescription>
        <Button>Make report</Button>
      </CardFooter>
    </Card>
  );
}
