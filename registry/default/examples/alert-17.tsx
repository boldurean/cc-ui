'use client';

import { InfoIcon, LockIcon } from 'lucide-react';
import { useState } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';

const prices = [
  { name: 'Core switch', note: '4 pieces', bar: 'w-14' },
  { name: 'Firewall', note: '2 pieces', bar: 'w-12' },
  { name: 'Firewall license', note: '2 pieces', bar: 'w-10' },
  { name: 'Each year', note: null, bar: 'w-16' },
];

const steps = {
  closed: {
    title: 'You can’t see the prices yet',
    text: 'Fergal Coffey can give you the Purchasing role.',
    action: 'Ask for access',
    next: 'asked',
  },
  asked: {
    title: 'You asked for access',
    text: 'The prices show here once Fergal Coffey says yes.',
    action: 'Take it back',
    next: 'closed',
  },
} as const;

type Step = keyof typeof steps;

const AccessNote = ({ step, onStep }: { step: Step; onStep: (step: Step) => void }) => {
  const { title, text, action, next } = steps[step];

  return (
    <Alert aria-live="polite" variant="info">
      <InfoIcon aria-hidden="true" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription className="gap-2">
        {text}
        <Button className="self-start" onClick={() => onStep(next)} size="xs" variant="outline">
          {action}
        </Button>
      </AlertDescription>
    </Alert>
  );
};

type Price = (typeof prices)[number];

const HiddenPrice = ({ name, note, bar }: Price) => (
  <div className="flex min-h-11 items-center justify-between gap-4 border-t py-2 first:border-t-0">
    <dt>
      <p className="font-medium text-sm leading-5">{name}</p>
      {note === null ? null : <p className="text-muted-foreground text-xs leading-4">{note}</p>}
    </dt>
    <dd className="flex shrink-0 items-center gap-2">
      <span aria-hidden="true" className={`h-2 rounded-full bg-foreground/6 ${bar}`} />
      <LockIcon aria-hidden="true" className="size-3.5 text-muted-foreground" />
      <span className="sr-only">Price hidden</span>
    </dd>
  </div>
);

export function Alert17() {
  const [step, setStep] = useState<Step>('closed');

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Support contract</CardTitle>
        <CardDescription>Northlink, until 31 March 2027</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3 pb-3">
        <AccessNote onStep={setStep} step={step} />
        <dl>
          {prices.map((price) => (
            <HiddenPrice key={price.name} {...price} />
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
