'use client';

import { PackageIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';
import { Progress } from '@/registry/default/ui/progress';

const steps = ['Packed', 'Left the depot', 'At the Dublin hub', 'In Hall 1'];
const stepsDone = 3;

const stops = [
  { day: '14 Dec', date: '2026-12-14', what: 'Arrived at the Dublin hub' },
  { day: '11 Dec', date: '2026-12-11', what: 'Left the Hartmann depot' },
  { day: '9 Dec', date: '2026-12-09', what: 'Packed, 12 boxes' },
];

const StepBar = () => (
  <Progress
    aria-label="Way of the parcel"
    className="flex-row gap-1"
    getAriaValueText={() => `Step ${stepsDone} of ${steps.length}, ${steps.at(stepsDone - 1)}`}
    max={steps.length}
    value={stepsDone}
  >
    {steps.map((step, index) => (
      <span
        className={`h-1.5 flex-1 rounded-full ${index < stepsDone ? 'bg-primary' : 'bg-input'}`}
        key={step}
      />
    ))}
  </Progress>
);

const Stops = () => (
  <ol className="flex flex-col gap-2.5 text-sm">
    {stops.map(({ day, date, what }) => (
      <li className="flex gap-3 first:font-semibold" key={date}>
        <time
          className="w-12 shrink-0 font-normal text-muted-foreground tabular-nums"
          dateTime={date}
        >
          {day}
        </time>
        {what}
      </li>
    ))}
  </ol>
);

export function Drawer25() {
  const [told, setTold] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <Drawer>
        <DrawerTrigger render={<Button variant="outline" />}>
          <PackageIcon aria-hidden="true" />
          Track parcel
        </DrawerTrigger>
        <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
          <DrawerHeader>
            <DrawerTitle>Parcel from Hartmann</DrawerTitle>
            <DrawerDescription>PO-48213, for Hall 1 in Dublin</DrawerDescription>
          </DrawerHeader>
          <DrawerPanel className="flex flex-col gap-4">
            <div>
              <p className="font-bold text-2xl leading-8 tracking-tight">Tomorrow</p>
              <p className="text-muted-foreground text-sm">Wednesday 16 December, before 12:00</p>
            </div>
            <StepBar />
            <Stops />
          </DrawerPanel>
          <DrawerFooter className="flex-row *:flex-1" variant="bare">
            <DrawerClose render={<Button size="lg" variant="outline" />}>Close</DrawerClose>
            <DrawerClose onClick={() => setTold(true)} render={<Button size="lg" />}>
              Tell the team
            </DrawerClose>
          </DrawerFooter>
        </DrawerPopup>
      </Drawer>
      <p aria-live="polite" className="min-h-5 text-center text-muted-foreground text-sm">
        {told && 'The team knows that it comes tomorrow'}
      </p>
    </div>
  );
}
