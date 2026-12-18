'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const firstSteps = [
  { title: 'Device', value: 'Laptop, 14 inch', next: 'Continue' },
  { title: 'Person', value: 'Anton Klymko', next: 'Continue' },
  { title: 'Delivery', value: 'Dublin, floor 2, desk 14', next: 'Order' },
];

export function Stepper3() {
  const { step, reached, goTo } = useSteps(2);
  const [steps, setSteps] = useState(firstSteps);
  const change = (title: string, value: string) =>
    setSteps(steps.map((one) => (one.title === title ? { ...one, value } : one)));
  const isDone = (one: number) => one < reached && one !== step;

  return (
    <Card className="w-full max-w-md">
      <CardPanel>
        <Stepper aria-label="Order a laptop" orientation="vertical" reached={reached} value={step}>
          {steps.map(({ title, value, next }, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{title}</StepperTitle>
                  <StepperNote>{isDone(index + 1) && value}</StepperNote>
                </StepperContent>
              </StepperTrigger>
              {isDone(index + 1) && (
                <Button
                  aria-label={`Change ${title.toLowerCase()}`}
                  className="-my-1 sm:-my-0.5"
                  onClick={() => goTo(index + 1)}
                  size="sm"
                  variant="ghost"
                >
                  Change
                </Button>
              )}
              <StepperPanel className="flex flex-col items-start gap-4">
                <Field className="w-full">
                  <FieldLabel className="sr-only">{title}</FieldLabel>
                  <Input onChange={({ target }) => change(title, target.value)} value={value} />
                </Field>
                <Button onClick={() => goTo(Math.max(reached, index + 2))}>{next}</Button>
              </StepperPanel>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
    </Card>
  );
}
