'use client';

import { useEffect, useState } from 'react';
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
import { toastManager } from '@/registry/default/ui/toast';

const toastId = 'delivery-in-dublin';

// The fronts of two rows face each other across a cold aisle.
const aisles = [
  { front: 'A', back: 'B' },
  { front: 'C', back: 'D' },
];
const places = [1, 2, 3, 4, 5, 6, 7, 8];
const freePlaces = ['B6', 'B7', 'B8'];

const rackCount = aisles.length * 2 * places.length - freePlaces.length;

const steps = {
  waiting: { note: 'A truck is at the gate', action: 'Let it in', next: 'coming' },
  coming: { note: 'A truck is at the gate', action: 'Let it in', next: 'coming' },
  arrived: { note: 'PO-48213 arrived at 14:20', action: 'Open order', next: 'open' },
  open: { note: '3 racks go to B6, B7 and B8', action: 'Close order', next: 'arrived' },
} as const;

type Step = keyof typeof steps;

const closeToast = () => toastManager.close(toastId);

const showArrival = (onOpen: () => void) =>
  toastManager.add({
    id: toastId,
    type: 'info',
    title: 'PO-48213 arrived in Dublin',
    description: 'Hartmann, 3 racks, 14:20',
    timeout: 0,
    actionProps: {
      children: 'Open',
      onClick: () => {
        closeToast();
        onOpen();
      },
    },
  });

const useDelivery = () => {
  const [step, setStep] = useState<Step>('waiting');

  useEffect(() => {
    if (step !== 'coming') return undefined;

    const timer = setTimeout(() => {
      setStep('arrived');
      showArrival(() => setStep('open'));
    }, 1200);

    return () => clearTimeout(timer);
  }, [step]);

  useEffect(() => closeToast, []);

  const goOn = () => {
    closeToast();
    setStep(steps[step].next);
  };

  return { step, goOn };
};

const Rack = ({ id }: { id: string }) => (
  <li className="flex h-14 items-center justify-center rounded-md border bg-muted text-muted-foreground text-xs @max-md:h-9">
    {id}
  </li>
);

const FreePlace = ({ id, isPlanned }: { id: string; isPlanned: boolean }) => (
  <li
    className={`flex h-14 items-center justify-center rounded-md border border-dashed text-xs @max-md:h-9 ${isPlanned ? 'border-primary bg-primary/8 font-medium text-primary' : 'border-foreground/32 text-muted-foreground'}`}
  >
    <span aria-hidden="true" className="@max-md:hidden">
      {isPlanned ? id : 'Free'}
    </span>
    <span aria-hidden="true" className="@md:hidden">
      {id}
    </span>
    <span className="sr-only">{`${id}, ${isPlanned ? 'for PO-48213' : 'free'}`}</span>
  </li>
);

const Row = ({ name, isPlanned }: { name: string; isPlanned: boolean }) => (
  <ul aria-label={`Row ${name}`} className="grid grid-cols-8 gap-2 @max-md:gap-1">
    {places
      .map((place) => `${name}${place}`)
      .map((id) =>
        freePlaces.includes(id) ? (
          <FreePlace id={id} isPlanned={isPlanned} key={id} />
        ) : (
          <Rack id={id} key={id} />
        )
      )}
  </ul>
);

export function Toast20() {
  const { step, goOn } = useDelivery();
  const { note, action } = steps[step];
  const isPlanned = step === 'open';

  return (
    <Card className="@container w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Hall 1, Dublin</CardTitle>
        <CardAction className="text-muted-foreground text-sm tabular-nums">
          <span>
            <span className="@max-sm:hidden">{rackCount} racks, </span>
            {freePlaces.length} places free
          </span>
        </CardAction>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3">
        {aisles.map(({ front, back }) => (
          <div key={front}>
            <Row isPlanned={isPlanned} name={front} />
            <p className="py-2 text-center text-muted-foreground text-xs leading-4">Cold aisle</p>
            <Row isPlanned={isPlanned} name={back} />
          </div>
        ))}
      </CardPanel>
      <CardFooter className="@max-sm:min-h-14">
        <CardDescription aria-live="polite" className="tabular-nums">
          {note}
        </CardDescription>
        <Button loading={step === 'coming'} onClick={goOn}>
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
