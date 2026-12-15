'use client';

import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter } from '@/registry/default/ui/meter';

const daysPerYear = 25;

const people = [
  { name: 'Tim Collins', taken: 22 },
  { name: 'Vasilii Boldurean', taken: 18 },
  { name: 'Fergal Coffey', taken: 14 },
  { name: 'Michael Lever', taken: 9 },
];

type Person = (typeof people)[number];

const DaysRing = ({ name, taken }: Person) => (
  <Meter
    aria-label={`Days off taken by ${name}`}
    className="w-auto shrink-0"
    getAriaValueText={() => `${taken} of ${daysPerYear} days`}
    max={daysPerYear}
    value={taken}
  >
    <svg
      aria-hidden="true"
      className="size-7 -rotate-90 fill-none"
      strokeWidth="4"
      viewBox="0 0 28 28"
    >
      <circle className="stroke-foreground/10" cx="14" cy="14" r="12" />
      <circle
        className="stroke-primary"
        cx="14"
        cy="14"
        pathLength={daysPerYear}
        r="12"
        strokeDasharray={`${taken} ${daysPerYear}`}
        strokeLinecap="round"
      />
    </svg>
  </Meter>
);

export function Meter11() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Days off taken</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">2026</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {people.map(({ name, taken }) => (
            <li
              className="flex items-center gap-3 border-t px-4 py-2.5 first:border-t-0"
              key={name}
            >
              <DaysRing name={name} taken={taken} />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm leading-5">{name}</p>
                <p className="text-muted-foreground text-xs leading-4 tabular-nums">
                  {taken} of {daysPerYear} days
                </p>
              </div>
              <p className="shrink-0 text-muted-foreground text-sm tabular-nums">
                {daysPerYear - taken} left
              </p>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
