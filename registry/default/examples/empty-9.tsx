'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const periods = {
  week: {
    name: 'Week',
    bars: ['Mon', 'Today', 'Wed', 'Thu', 'Fri', 'Sat'],
    now: 'Today',
    budget: '€2,000 to spend until Saturday',
  },
  month: {
    name: 'Month',
    bars: ['1–5', '7–12', 'This week', '21–26', '28–31'],
    now: 'This week',
    budget: '€8,000 to spend until 31 December',
  },
};

type Period = keyof typeof periods;

const Bar = ({ name, isNow }: { name: string; isNow: boolean }) => (
  <span className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
    <span
      className={`h-24 w-full rounded-md ${isNow ? 'border border-primary/40 border-dashed bg-primary/4' : 'bg-muted'}`}
    />
    <span
      className={`whitespace-nowrap text-xs ${isNow ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}
    >
      {name}
    </span>
  </span>
);

export function Empty9() {
  const [period, setPeriod] = useState<Period>('week');
  const { bars, now, budget } = periods[period];

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Spending, Dublin</CardTitle>
        <CardAction className="@max-2xs:col-start-1 @max-2xs:row-start-2 @max-2xs:mt-2 @max-2xs:justify-self-start">
          <SegmentedControl
            aria-label="Period"
            render={
              <RadioGroupPrimitive
                onValueChange={(value) => setPeriod(value as Period)}
                value={period}
              />
            }
            size="sm"
          >
            {Object.entries(periods).map(([id, { name }]) => (
              <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
                {name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </CardAction>
      </CardHeader>
      <CardPanel className="pt-2!">
        <Empty className="items-stretch p-0 text-left md:py-0">
          <EmptyMedia aria-hidden="true" className="mb-0 w-full gap-2">
            {bars.map((name) => (
              <Bar isNow={name === now} key={name} name={name} />
            ))}
          </EmptyMedia>
          <EmptyHeader className="max-w-none items-start text-left">
            <EmptyTitle aria-live="polite" className="font-semibold text-sm">
              No orders this {period}
            </EmptyTitle>
            <EmptyDescription>
              Place one today and its cost shows up in the marked bar.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{budget}</CardDescription>
        <Button variant="outline">New order</Button>
      </CardFooter>
    </Card>
  );
}
