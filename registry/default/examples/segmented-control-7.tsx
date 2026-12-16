'use client';

import { TruckIcon } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const days = [
  { name: 'Tue', date: 15 },
  { name: 'Wed', date: 16 },
  { name: 'Thu', date: 17 },
  { name: 'Fri', date: 18 },
];

const speeds = {
  standard: { name: 'Standard', daysAway: 3, price: 6 },
  next: { name: 'Next day', daysAway: 1, price: 18 },
  same: { name: 'Same day', daysAway: 0, price: 42 },
};

type Speed = keyof typeof speeds;

const cables = 960;
const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const SpeedControl = ({ speed, onChange }: { speed: Speed; onChange: (speed: Speed) => void }) => (
  <SegmentedControl
    aria-label="Delivery speed"
    className="w-full"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onChange(value as Speed)} value={speed} />
    }
  >
    {Object.entries(speeds).map(([id, { name }]) => (
      <SegmentedControlItem
        className="flex-1 @max-xs:px-0.5 @max-xs:text-sm"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

// The truck stands over the day of arrival. Both lines start in the middle of the first day.
const Way = ({ daysAway }: { daysAway: number }) => (
  <div
    aria-hidden="true"
    className="relative mt-3.5 h-4.5 [--center:calc((100%-1.125rem)/8)]"
    style={{ '--days': daysAway } as CSSProperties}
  >
    <span className="absolute inset-x-(--center) top-2 border-input border-t-2 border-dotted" />
    <span className="absolute start-(--center) top-2 h-0.5 w-[calc(var(--days)*(100%+.375rem)/4)] bg-primary transition-[width] duration-200 ease-in-out motion-reduce:transition-none" />
    <span className="absolute start-(--center) top-1.25 size-2 -translate-x-1/2 rounded-full bg-primary" />
    <span className="absolute inset-y-0 start-0 flex w-[calc((100%-1.125rem)/4)] translate-x-[calc(var(--days)*(100%+.375rem))] justify-center transition-transform duration-200 ease-in-out motion-reduce:transition-none">
      <TruckIcon className="size-4.5 box-content bg-background px-1 text-primary" />
    </span>
  </div>
);

const Days = ({ arrival }: { arrival?: number }) => (
  <ul aria-label="Days" className="mt-2 mb-4 grid grid-cols-4 gap-1.5">
    {days.map(({ name, date }) => (
      <li
        className={`rounded-md border py-1.25 text-center transition-colors ${date === arrival ? 'border-primary bg-primary/4 text-primary dark:bg-primary/16' : ''}`}
        key={date}
      >
        <p className={`text-xs leading-4 ${date === arrival ? '' : 'text-muted-foreground'}`}>
          {name}
        </p>
        <p className="font-semibold leading-5 tabular-nums">{date}</p>
        {date === arrival && <span className="sr-only">It arrives</span>}
      </li>
    ))}
  </ul>
);

export function SegmentedControl7() {
  const [speed, setSpeed] = useState<Speed>('next');
  const { name, daysAway, price } = speeds[speed];

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>PO-48213</FrameTitle>
        <p className="text-muted-foreground text-sm">To Dublin</p>
      </FrameHeader>
      <FramePanel className="px-4 pt-4 pb-1 @max-xs:px-3">
        <SpeedControl onChange={setSpeed} speed={speed} />
        <Way daysAway={daysAway} />
        <Days arrival={days.at(daysAway)?.date} />
        <dl
          aria-live="polite"
          className="text-sm *:flex *:justify-between *:gap-4 *:border-t *:py-2.5"
        >
          <div>
            <dt className="text-muted-foreground">240 patch cables</dt>
            <dd className="tabular-nums">{euros(cables)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Delivery, {name.toLowerCase()}</dt>
            <dd className="tabular-nums">{euros(price)}</dd>
          </div>
          <div className="font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{euros(cables + price)}</dd>
          </div>
        </dl>
      </FramePanel>
    </Frame>
  );
}
