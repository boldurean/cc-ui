'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
} from '@/registry/default/ui/stepper';

const days = ['Thursday, 17 December', 'Friday, 18 December'];
const steps = [
  { title: 'Device', note: 'Laptop, 14 inch' },
  { title: 'Person', note: 'Anton Klymko' },
];

export function Stepper11() {
  const [step, setStep] = useState(4);
  const [day, setDay] = useState<string>();
  const isMissing = day === undefined;
  const isOrdered = step > 4;
  const pick = (next: unknown) => setDay(String(next));
  const startAgain = () => {
    setDay(undefined);
    setStep(4);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order a laptop</CardTitle>
      </CardHeader>
      <CardPanel>
        <Stepper aria-label="Order a laptop" orientation="vertical" reached={4} value={step}>
          {steps.map(({ title, note }, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{title}</StepperTitle>
                  <StepperNote>{note}</StepperNote>
                </StepperContent>
              </StepperTrigger>
            </StepperItem>
          ))}
          <StepperItem state={isMissing ? 'failed' : undefined} step={3}>
            <StepperTrigger>
              <StepperMarker stateText={isMissing ? 'Something is missing:' : undefined} />
              <StepperContent>
                <StepperTitle>Delivery</StepperTitle>
                <StepperNote>{step !== 3 && (day ?? 'No day yet')}</StepperNote>
              </StepperContent>
            </StepperTrigger>
            {step === 4 && (
              <Button
                className="-my-1 sm:-my-0.5"
                onClick={() => setStep(3)}
                size="sm"
                variant={isMissing ? 'default' : 'ghost'}
              >
                {isMissing ? 'Pick a day' : 'Change'}
              </Button>
            )}
            <StepperPanel className="flex flex-col items-start gap-4">
              <RadioGroup aria-label="Day" onValueChange={pick} value={day ?? ''}>
                {days.map((name) => (
                  <Label key={name}>
                    <Radio value={name} />
                    {name}
                  </Label>
                ))}
              </RadioGroup>
              <Button disabled={isMissing} onClick={() => setStep(4)}>
                Save
              </Button>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={4}>
            <StepperTrigger>
              <StepperMarker />
              <StepperContent>
                <StepperTitle>Check</StepperTitle>
              </StepperContent>
            </StepperTrigger>
            <StepperPanel className="flex flex-col items-start gap-4 text-sm">
              <p>
                One laptop, €1,140
                {isMissing && (
                  <span className="block text-muted-foreground">
                    You can order it once there is a day.
                  </span>
                )}
              </p>
              {!isMissing && <Button onClick={() => setStep(5)}>Order</Button>}
            </StepperPanel>
          </StepperItem>
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isOrdered ? `It comes on ${day?.split(',').at(0)}` : 'Fergal Coffey gets the order'}
        </CardDescription>
        {isOrdered && (
          <Button onClick={startAgain} variant="outline">
            Order another one
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
