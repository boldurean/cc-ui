'use client';

import { useState } from 'react';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// Four weeks from 14 December. The count goes on after day 31, so 35 is 4 January.
const days = Array.from({ length: 28 }, (_, place) => 14 + place);
const today = 15;
const dateOf = (day: number) => (day > 31 ? day - 31 : day);

const repeats = {
  weekly: {
    name: 'Weekly',
    orders: [21, 28, 35],
    next: 'Monday, 21 December',
    later: ', then 28 December and 4 January',
    packs: 20,
  },
  monthly: { name: 'Monthly', orders: [35], next: 'Monday, 4 January', later: '', packs: 80 },
  never: { name: 'Never', orders: [], next: 'Not planned', later: '', packs: 0 },
};

type Repeat = keyof typeof repeats;

const packPrice = 9;

const RepeatControl = ({
  repeat,
  onChange,
}: {
  repeat: Repeat;
  onChange: (repeat: Repeat) => void;
}) => (
  <SegmentedControl
    aria-label="Repeat this order"
    className="w-full"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onChange(value as Repeat)} value={repeat} />
    }
  >
    {Object.entries(repeats).map(([id, { name }]) => (
      <SegmentedControlItem className="flex-1" key={id} render={<RadioPrimitive.Root value={id} />}>
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

const dayLooks = {
  next: 'bg-primary font-semibold text-primary-foreground',
  order: 'bg-primary/8 font-semibold text-primary dark:bg-primary/24',
  today: 'font-semibold',
  past: 'text-muted-foreground',
  free: '',
};

const lookOf = (day: number, orders: readonly number[]) => {
  if (day === orders.at(0)) return dayLooks.next;
  if (orders.includes(day)) return dayLooks.order;
  if (day === today) return dayLooks.today;
  return day < today ? dayLooks.past : dayLooks.free;
};

// A picture of the next weeks. The facts below say the same in words.
const Weeks = ({ orders }: { orders: readonly number[] }) => (
  <div
    aria-hidden="true"
    className="my-3 grid grid-cols-7 justify-items-center gap-y-1 text-center text-sm tabular-nums"
  >
    {weekdays.map((weekday) => (
      <span className="text-muted-foreground text-xs leading-5" key={weekday}>
        {weekday}
      </span>
    ))}
    {days.map((day) => (
      <span
        className={`w-full max-w-7.5 rounded-md leading-7.5 transition-colors ${lookOf(day, orders)}`}
        key={day}
      >
        {dateOf(day)}
      </span>
    ))}
  </div>
);

export function SegmentedControl11() {
  const [repeat, setRepeat] = useState<Repeat>('weekly');
  const { orders, next, later, packs } = repeats[repeat];
  const price = (packs * packPrice).toLocaleString('en', { minimumFractionDigits: 2 });

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Cage nuts, 100</FrameTitle>
        <p className="text-muted-foreground text-sm">CN-018</p>
      </FrameHeader>
      <FramePanel className="px-4 pt-4 pb-1 @max-xs:px-3">
        <RepeatControl onChange={setRepeat} repeat={repeat} />
        <Weeks orders={orders} />
        <dl
          aria-live="polite"
          className="text-sm *:flex *:justify-between *:gap-2 *:border-t *:py-3 @max-xs:text-[.8125rem]"
        >
          <div>
            <dt className="text-muted-foreground">Next order</dt>
            <dd className="font-medium">
              {next}
              <span className="sr-only">{later}</span>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">{packs} packs</dt>
            <dd className="font-medium tabular-nums">€{price}</dd>
          </div>
        </dl>
      </FramePanel>
    </Frame>
  );
}
