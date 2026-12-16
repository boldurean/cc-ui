'use client';

import { useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// Counted from today, Tuesday 15 December 2026.
const terms = [
  { value: '14', label: '14 days', days: 14, day: '29 December', year: 2026 },
  { value: '30', label: '30 days', days: 30, day: '14 January', year: 2027 },
  { value: '60', label: '60 days', days: 60, day: '13 February', year: 2027 },
];

const longest = Math.max(...terms.map(({ days }) => days));

// The line runs from today to the last possible day. The ring stands on the picked one.
const TermLine = ({ days = 0 }) => {
  const share = `${(days / longest) * 100}%`;

  return (
    <div aria-hidden="true">
      <div className="relative mx-1 h-0.5 rounded-full bg-border">
        <span
          className="absolute inset-y-0 start-0 rounded-full bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none"
          style={{ width: share }}
        />
        <span className="absolute -start-1 -top-[3px] size-2 rounded-full bg-primary" />
        <span
          className="absolute -top-1 -ms-[5px] size-2.5 rounded-full border-2 border-primary bg-background transition-[inset-inline-start] duration-200 ease-out motion-reduce:transition-none"
          style={{ insetInlineStart: share }}
        />
      </div>
      <div className="mt-2.5 flex justify-between text-muted-foreground text-xs leading-4">
        <span>Today</span>
        <span>13 Feb</span>
      </div>
    </div>
  );
};

export function Select34() {
  const [term, setTerm] = useState('30');
  const picked = terms.find(({ value }) => value === term);

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <div className="flex flex-col gap-4">
        <p aria-live="polite">
          <span className="block text-muted-foreground text-sm leading-5">
            Pay Northlink €1,850 by
          </span>
          <span className="block font-semibold text-2xl tabular-nums leading-8 tracking-tight">
            {picked?.day} {picked?.year}
          </span>
        </p>
        <TermLine days={picked?.days} />
      </div>
      <Field>
        <FieldLabel>Payment terms</FieldLabel>
        <Select items={terms} onValueChange={(next) => setTerm(next ?? term)} value={term}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup alignItemWithTrigger={false}>
            {terms.map(({ value, label, day }) => (
              <SelectItem key={value} label={label} value={value}>
                <span className="flex items-center justify-between gap-4">
                  {label}
                  <span className="text-muted-foreground text-xs tabular-nums">{day}</span>
                </span>
              </SelectItem>
            ))}
          </SelectPopup>
        </Select>
      </Field>
    </div>
  );
}
