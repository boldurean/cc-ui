'use client';

import { useState } from 'react';
import { AnimatedSteps } from '@/registry/default/ui/animated-steps';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const steps = [
  { title: 'Switch', next: 'Continue', fields: ['Name', 'Rack', 'Height unit'] },
  { title: 'Network', next: 'Continue', fields: ['Address'] },
  { title: 'Contact', next: 'Add switch', fields: ['Person', 'Phone'] },
];

const firstAnswers: Record<string, string> = {
  Address: '10.20.4.12',
  'Height unit': '38',
  Name: 'SW-LEE-04',
  Person: 'Fergal Coffey',
  Phone: '+353 1 555 0142',
  Rack: 'Leeds, hall 1, rack 7',
};

export function AnimatedSteps2() {
  const { step, reached, goTo, restart } = useSteps();
  const [answers, setAnswers] = useState(firstAnswers);
  const { next, fields } = steps.at(step - 1) ?? { next: '', fields: [] };
  const goOn = () => (step === steps.length ? restart() : goTo(step + 1));

  return (
    <Card className="w-full max-w-md">
      <CardPanel className="flex flex-col gap-6">
        <Stepper aria-label="Add a switch" onValueChange={goTo} reached={reached} value={step}>
          {steps.map(({ title }, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperTitle>{title}</StepperTitle>
              </StepperTrigger>
            </StepperItem>
          ))}
        </Stepper>
        <AnimatedSteps value={step}>
          <div className="flex flex-col gap-4">
            {fields.map((name) => (
              <Field key={name}>
                <FieldLabel>{name}</FieldLabel>
                <Input
                  onChange={({ target }) => setAnswers({ ...answers, [name]: target.value })}
                  value={answers[name]}
                />
              </Field>
            ))}
          </div>
        </AnimatedSteps>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button onClick={goOn}>{next}</Button>
      </CardFooter>
    </Card>
  );
}
