'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFrame, CardFrameFooter, CardPanel } from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const choices = {
  Device: ['Laptop, 14 inch', 'Docking station'],
  Person: ['Anton Klymko', 'Tim Collins', 'Michael Lever'],
  Day: ['Thursday, 17 December', 'Friday, 18 December'],
};

type Part = keyof typeof choices;

const parts = Object.keys(choices) as Part[];
const firstOrder: Record<Part, string> = {
  Device: 'Laptop, 14 inch',
  Person: 'Anton Klymko',
  Day: 'Thursday, 17 December',
};

type DoneProps = { order: Record<Part, string> };

const Done = ({ order }: DoneProps) => (
  <div className="flex flex-col gap-1 text-sm">
    <p className="font-semibold text-base">Your order is in</p>
    <p className="text-muted-foreground">
      {order.Device} for {order.Person}. It comes on {order.Day}, and you get a message when it is
      on its way.
    </p>
  </div>
);

export function Stepper20() {
  const { step, reached, goTo, restart } = useSteps(parts.length + 1);
  const [order, setOrder] = useState(firstOrder);
  const part = parts.at(step - 1);
  const isIn = step > parts.length;

  return (
    <CardFrame className="w-full max-w-md">
      <Stepper
        aria-label="Order a device"
        canOpen={isIn ? () => false : undefined}
        className="px-3 py-2.5"
        onValueChange={goTo}
        reached={reached}
        value={step}
      >
        {parts.map((name, index) => (
          <StepperItem key={name} step={index + 1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperTitle>{name}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      <StepperStatus className="sr-only">
        {isIn ? 'Ordered' : `Step ${step} of ${parts.length}`}
      </StepperStatus>
      <Card>
        <CardPanel className="min-h-38">
          {part === undefined || isIn ? (
            <Done order={order} />
          ) : (
            <RadioGroup
              aria-label={part}
              onValueChange={(next) => setOrder({ ...order, [part]: String(next) })}
              value={order[part]}
            >
              {choices[part].map((choice) => (
                <Label key={choice}>
                  <Radio value={choice} />
                  {choice}
                </Label>
              ))}
            </RadioGroup>
          )}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex justify-end px-1 pt-2 pb-1">
        {isIn ? (
          <Button onClick={restart} variant="outline">
            Order another one
          </Button>
        ) : (
          <Button onClick={() => goTo(step + 1)}>
            {step === parts.length ? 'Order' : 'Continue'}
          </Button>
        )}
      </CardFrameFooter>
    </CardFrame>
  );
}
