'use client';

import { useState } from 'react';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter } from '@/registry/default/ui/meter';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const periods = {
  month: { name: 'Month', spent: 18400, budget: 25000, left: '16 days to go' },
  year: { name: 'Year', spent: 164000, budget: 300000, left: '5 months to go' },
};

type Period = keyof typeof periods;

const ticks = Array.from({ length: 30 }, (_, tick) => tick + 1);
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

export function Card10() {
  const [period, setPeriod] = useState<Period>('month');
  const { spent, budget, left } = periods[period];
  const share = Math.round((spent / budget) * 100);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Hardware budget</CardTitle>
        <CardAction>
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
      <CardPanel className="flex flex-col gap-3.5">
        <p className="flex items-baseline gap-1.5 text-muted-foreground text-sm">
          <span className="font-bold text-3xl text-foreground tabular-nums">{euros(spent)}</span>
          of {euros(budget)}
        </p>
        <Meter aria-label="Budget spent" value={share}>
          <div aria-hidden="true" className="flex h-5 justify-between">
            {ticks.map((tick) => (
              <span
                className={`w-1 rounded-full transition-colors ${tick <= (share / 100) * ticks.length ? 'bg-primary' : 'bg-foreground/10'}`}
                key={tick}
              />
            ))}
          </div>
        </Meter>
        <p className="flex justify-between text-muted-foreground text-sm">
          <span>{share}% spent</span>
          <span>{left}</span>
        </p>
      </CardPanel>
    </Card>
  );
}
