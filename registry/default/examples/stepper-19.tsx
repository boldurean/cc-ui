'use client';

import { KeyRoundIcon, LaptopIcon, UserRoundIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFrame, CardFrameFooter, CardPanel } from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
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

const steps = [
  { title: 'Person', Icon: UserRoundIcon },
  { title: 'Laptop', Icon: LaptopIcon },
  { title: 'Access', Icon: KeyRoundIcon },
];
const laptops = ['Laptop, 14 inch', 'Laptop and docking station'];
const access = ['Mail and calendar', 'File store', 'Monitoring'];

export function Stepper19() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [name, setName] = useState('Anton Klymko');
  const [laptop, setLaptop] = useState('Laptop, 14 inch');
  const [places, setPlaces] = useState(['Mail and calendar']);
  const isReady = step > steps.length;

  return (
    <CardFrame className="w-full max-w-sm">
      <Stepper
        aria-label="Somebody new"
        canOpen={isReady ? () => false : undefined}
        className="px-3 py-2.5"
        onValueChange={goTo}
        reached={reached}
        value={step}
      >
        {steps.map(({ title, Icon }, index) => (
          <StepperItem key={title} step={index + 1}>
            <StepperTrigger>
              <StepperMarker>
                {(index + 1 === step || index + 1 >= reached) && <Icon />}
              </StepperMarker>
              <StepperTitle>{title}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      <StepperStatus className="sr-only">
        {isReady ? 'Ready' : `Step ${step} of ${steps.length}`}
      </StepperStatus>
      <Card>
        <CardPanel className="min-h-38">
          {step === 1 && (
            <Field>
              <FieldLabel>Who starts here</FieldLabel>
              <Input onChange={({ target }) => setName(target.value)} value={name} />
            </Field>
          )}
          {step === 2 && (
            <RadioGroup
              aria-label="Laptop"
              onValueChange={(next) => setLaptop(String(next))}
              value={laptop}
            >
              {laptops.map((one) => (
                <Label key={one}>
                  <Radio value={one} />
                  {one}
                </Label>
              ))}
            </RadioGroup>
          )}
          {step === 3 && (
            <CheckboxGroup aria-label="Access" onValueChange={setPlaces} value={places}>
              {access.map((place) => (
                <Label key={place}>
                  <Checkbox value={place} />
                  {place}
                </Label>
              ))}
            </CheckboxGroup>
          )}
          {isReady && <p className="text-sm">Everything is ordered for {name}.</p>}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex gap-2 px-1 pt-2 pb-1">
        {step > 1 && !isReady && (
          <Button onClick={() => goTo(step - 1)} variant="ghost">
            Back
          </Button>
        )}
        <Button className="ms-auto" onClick={() => (isReady ? restart() : goTo(step + 1))}>
          {isReady ? 'Add somebody else' : step === steps.length ? 'Order all' : 'Continue'}
        </Button>
      </CardFrameFooter>
    </CardFrame>
  );
}
