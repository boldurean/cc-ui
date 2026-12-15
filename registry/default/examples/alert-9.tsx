'use client';

import { CircleAlertIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const sites = ['Dublin', 'Cork', 'Galway'];
const pastDay = '13 December';
const days = [pastDay, '16 December', '17 December', '18 December'];
const price = 50;
const packSize = 10;

type Order = { site: string | null; day: string; count: number | null };
type ProblemId = keyof Order;

const countProblem = (count: number) =>
  count === 0 ? 'Say how many SSDs you need' : `Order the SSDs in tens, not ${count}`;

const problemsOf = ({ site, day, count }: Order) => {
  const pieces = count ?? 0;
  const checks: { id: ProblemId; text: string; wrong: boolean }[] = [
    { id: 'site', text: 'Choose the site it goes to', wrong: site === null },
    { id: 'day', text: `Pick a later day, ${day} is over`, wrong: day === pastDay },
    { id: 'count', text: countProblem(pieces), wrong: pieces === 0 || pieces % packSize !== 0 },
  ];

  return checks.filter(({ wrong }) => wrong);
};

type Problems = ReturnType<typeof problemsOf>;

const amounts = ['nothing', 'one thing', 'two things', 'three things'];

const ToFix = ({ problems }: { problems: Problems }) => (
  <Alert aria-live="polite" variant="error">
    <CircleAlertIcon aria-hidden="true" />
    <AlertTitle>Fix {amounts.at(problems.length)} before this order can go</AlertTitle>
    <AlertDescription>
      <ul className="mt-1 flex list-disc flex-col gap-0.5 ps-3.5 marker:text-destructive">
        {problems.map(({ id, text }) => (
          <li key={id}>{text}</li>
        ))}
      </ul>
    </AlertDescription>
  </Alert>
);

type PickProps = {
  className?: string;
  label: string;
  options: string[];
  value: string | null;
  wrong: boolean;
  onPick: (value: string) => void;
};

const Pick = ({ className, label, options, value, wrong, onPick }: PickProps) => (
  <Field className={className} invalid={wrong}>
    <FieldLabel>{label}</FieldLabel>
    <Select onValueChange={(next) => onPick(next ?? '')} value={value}>
      <SelectTrigger className="min-w-0">
        <SelectValue placeholder="Choose a site" />
      </SelectTrigger>
      <SelectPopup>
        {options.map((option) => (
          <SelectItem key={option} value={option}>
            {option}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type FieldsProps = { order: Order; problems: Problems; onChange: (change: Partial<Order>) => void };

const OrderFields = ({ order, problems, onChange }: FieldsProps) => {
  const isWrong = (id: ProblemId) => problems.some((problem) => problem.id === id);

  return (
    <div className="grid grid-cols-[1fr_8.5rem_5.75rem] gap-3 @max-sm:grid-cols-[1fr_5.75rem]">
      <Pick
        className="@max-sm:col-span-2"
        label="Goes to"
        onPick={(site) => onChange({ site })}
        options={sites}
        value={order.site}
        wrong={isWrong('site')}
      />
      <Pick
        label="Day"
        onPick={(day) => onChange({ day })}
        options={days}
        value={order.day}
        wrong={isWrong('day')}
      />
      <Field invalid={isWrong('count')}>
        <FieldLabel className="whitespace-nowrap">SSD, 960 GB</FieldLabel>
        <NumberField
          max={990}
          min={0}
          onValueChange={(count) => onChange({ count })}
          snapOnStep
          step={packSize}
          value={order.count}
        >
          <NumberFieldGroup>
            <NumberFieldInput className="text-start" />
          </NumberFieldGroup>
        </NumberField>
      </Field>
    </div>
  );
};

export function Alert9() {
  const [order, setOrder] = useState<Order>({ site: null, day: pastDay, count: 14 });
  const [saved, setSaved] = useState(false);
  const problems = problemsOf(order);
  const ready = problems.length === 0;
  const pieces = order.count ?? 0;

  const change = (next: Partial<Order>) => {
    setOrder({ ...order, ...next });
    setSaved(false);
  };

  return (
    <div className="@container w-full max-w-md">
      <div className="flex flex-col gap-4">
        <p className="font-semibold">New order</p>
        {ready ? null : <ToFix problems={problems} />}
        <output className="sr-only">{ready ? 'Nothing left to fix' : ''}</output>
        <OrderFields onChange={change} order={order} problems={problems} />
        <div className="flex flex-wrap items-center justify-end gap-2">
          <p
            aria-live="polite"
            className="flex-1 whitespace-nowrap text-muted-foreground text-sm tabular-nums @max-sm:basis-full"
          >
            {pieces} × €{price} is €{(pieces * price).toLocaleString('en')}
          </p>
          <Button disabled={saved} onClick={() => setSaved(true)} variant="ghost">
            {saved ? 'Draft saved' : 'Save draft'}
          </Button>
          <Button disabled={!ready}>Place order</Button>
        </div>
      </div>
    </div>
  );
}
