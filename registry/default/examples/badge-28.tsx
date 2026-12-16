'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const racks = 8;

const plans = {
  office: { name: 'Office hours', answer: 'An answer by the next day', price: 40 },
  daily: { name: 'Every day', answer: 'An answer in 4 hours', price: 65 },
  always: { name: 'Day and night', answer: 'An answer in 1 hour', price: 120 },
};

type PlanId = keyof typeof plans;

const current: PlanId = 'office';

// Only two plans have something to say, so the third one has no badge.
const hints = {
  office: { label: 'Your plan now', tone: 'secondary' },
  daily: { label: 'Best for Dublin', tone: 'info' },
  always: null,
} as const;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const monthly = (id: PlanId) => plans[id].price * racks;

const planIds: PlanId[] = ['office', 'daily', 'always'];

const PlanPanel = ({ id }: { id: PlanId }) => {
  const { name, answer, price } = plans[id];
  const hint = hints[id];

  return (
    <FramePanel className="p-0 transition-colors has-data-checked:border-primary">
      <Label className="flex min-h-19 cursor-pointer gap-3 px-4 py-3 font-normal">
        <Radio value={id} />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-sm leading-5">{name}</span>
            {hint !== null && <Badge variant={hint.tone}>{hint.label}</Badge>}
          </span>
          <span className="block text-muted-foreground text-xs leading-4">{answer}</span>
        </span>
        <span className="shrink-0 text-end">
          <span className="block font-semibold text-base tabular-nums leading-5">
            {euros(price)}
          </span>
          <span className="block text-muted-foreground text-xs leading-4">
            a rack<span className="@max-sm:hidden"> each month</span>
          </span>
        </span>
      </Label>
    </FramePanel>
  );
};

export function Badge28() {
  const [picked, setPicked] = useState<PlanId>('daily');
  const more = monthly(picked) - monthly(current);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle id="support-contract">Support contract</FrameTitle>
        <p className="text-muted-foreground text-sm">Dublin, {racks} racks</p>
      </FrameHeader>
      <RadioGroup
        aria-labelledby="support-contract"
        className="gap-1"
        onValueChange={setPicked}
        value={picked}
      >
        {planIds.map((id) => (
          <PlanPanel id={id} key={id} />
        ))}
      </RadioGroup>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 ps-4 pe-1 pt-2 pb-1 @max-xs:flex-col @max-xs:items-stretch @max-xs:ps-1">
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums @max-xs:px-3">
          {euros(monthly(picked))} a month, {more === 0 ? 'as now' : `${euros(more)} more`}
          {more > 0 && <span className="@max-sm:hidden"> than now</span>}
        </p>
        <Button disabled={picked === current}>Switch plan</Button>
      </FrameFooter>
    </Frame>
  );
}
