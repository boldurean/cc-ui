'use client';

import { Fragment, useState } from 'react';
import { Card, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const timeOf = (minutes: number) =>
  `${Math.floor(minutes / 60) % 24}:${String(minutes % 60).padStart(2, '0')}`;

// Each bar is the average power of 5 minutes, of an hour or of a day, in kW.
const lastHour = [4.7, 4.6, 4.5, 4.4, 4.3, 4.3, 4.2, 4.2, 4.1, 4.1, 4, 4.2].map((power, place) => ({
  time: timeOf(13 * 60 + 50 + place * 5),
  power,
}));

const lastDay = [
  5, 4.9, 4.7, 4.4, 4.2, 4, 3.8, 3.7, 3.5, 3.4, 3.3, 3.3, 3.3, 3.4, 3.6, 3.9, 4.3, 4.6, 4.9, 5.1,
  5.2, 5.1, 5, 4.2,
].map((power, place) => ({ time: timeOf((15 + place) * 60), power }));

// From Monday 16 November to today.
const lastMonth = [
  3.9, 4, 4.1, 4, 3.9, 3, 2.9, 4, 4.2, 4.1, 4.1, 3.9, 3.1, 3, 4.2, 4.3, 4.3, 4.2, 4.1, 3.2, 3.1,
  4.4, 4.3, 4.4, 4.5, 4.3, 3.4, 3.3, 4.4, 4.2,
].map((power, place) => ({ time: place < 15 ? `${place + 16} Nov` : `${place - 14} Dec`, power }));

type View = { name: string; bars: { time: string; power: number }[]; marks: string[] };

const month: View = {
  name: 'Last 30 days',
  bars: lastMonth,
  marks: ['16 Nov', '23 Nov', '30 Nov', '7 Dec'],
};

const spans = {
  '1h': { name: 'Last hour', bars: lastHour, marks: ['13:50', '14:05', '14:20', '14:35'] },
  '24h': { name: 'Last 24 hours', bars: lastDay, marks: ['15:00', '21:00', '3:00', '9:00'] },
  '7d': { name: 'Last 7 days', bars: lastMonth.slice(-7), marks: ['Wed', 'Fri', 'Sun'] },
};

type Span = keyof typeof spans;

const highest = 5.5;

const averageOf = (bars: View['bars']) =>
  (bars.reduce((sum, { power }) => sum + power, 0) / bars.length).toFixed(1);

const Bars = ({ name, bars, marks }: View) => {
  const powers = bars.map(({ power }) => power);
  const range = `from ${Math.min(...powers).toFixed(1)} to ${Math.max(...powers).toFixed(1)} kW`;

  return (
    <div>
      <p className="sr-only">{`${name}, ${range}`}</p>
      <div aria-hidden="true" className="flex h-18 items-end gap-1 @max-sm:gap-0.5">
        {bars.map(({ time, power }) => (
          <span
            className="flex-1 rounded-[.1875rem] bg-primary/20 last:bg-primary"
            key={time}
            style={{ height: `${(power / highest) * 100}%` }}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="flex justify-between pt-1.5 text-muted-foreground text-xs tabular-nums"
      >
        {[...marks, 'Now'].map((mark) => (
          <span key={mark}>{mark}</span>
        ))}
      </div>
    </div>
  );
};

export function ToggleGroup20() {
  const [picked, setPicked] = useState<Span[]>(['24h']);
  const span = picked.at(0);
  const view = span === undefined ? month : spans[span];

  return (
    <Card className="@container w-full max-w-md">
      <CardPanel className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          {/* The width is fixed, so a longer name never pushes the group to another line. */}
          <div aria-live="polite" className="w-52">
            <p className="flex items-baseline gap-2 text-muted-foreground text-sm">
              <CardTitle className="text-foreground text-sm" render={<span />}>
                Power, Hall 1
              </CardTitle>
              {view.name}
            </p>
            <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
              <span className="font-semibold text-2xl text-foreground tabular-nums tracking-tight">
                {averageOf(view.bars)} kW
              </span>
              on average
            </p>
          </div>
          <ToggleGroup
            aria-label="Look back"
            // A second press gives an empty list, and the graph goes back to the whole month.
            onValueChange={(next) => setPicked(next as Span[])}
            value={picked}
            variant="outline"
          >
            {Object.keys(spans).map((id, place) => (
              <Fragment key={id}>
                {place > 0 && <ToggleGroupSeparator />}
                <ToggleGroupItem className="min-w-11 sm:min-w-11" value={id}>
                  {id}
                </ToggleGroupItem>
              </Fragment>
            ))}
          </ToggleGroup>
        </div>
        <Bars {...view} />
      </CardPanel>
    </Card>
  );
}
