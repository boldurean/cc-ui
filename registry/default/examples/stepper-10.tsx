'use client';

import { useState } from 'react';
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

const titles = ['Place', 'Power', 'Devices'];
const draft = ['Dublin, Hall 2', 'Two feeds, 16 A', '2 rack servers and a core switch'];
const labels = ['Site and hall', 'Feeds and fuses', 'What goes into it'];

export function Stepper10() {
  const { step, reached, goTo, restart } = useSteps(3);
  const [values, setValues] = useState(draft);
  const [isOld, setIsOld] = useState(true);
  const isAdded = step > titles.length;
  const change = (place: number, value: string) => {
    setValues(values.map((old, index) => (index === place ? value : old)));
    setIsOld(false);
  };
  const startOver = () => {
    setValues(titles.map(() => ''));
    setIsOld(false);
    restart();
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Add rack C3</CardTitle>
        <CardDescription>
          {isOld ? 'From yesterday at 16:20' : '42 units, still empty'}
        </CardDescription>
        <CardAction>
          <Button onClick={startOver} size="sm" variant="ghost">
            Start over
          </Button>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Add rack C3"
          onValueChange={goTo}
          orientation="vertical"
          reached={reached}
          value={step}
        >
          {titles.map((title, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{title}</StepperTitle>
                  <StepperNote>
                    {index + 1 < reached && index + 1 !== step && values.at(index)}
                  </StepperNote>
                </StepperContent>
              </StepperTrigger>
              <StepperPanel className="flex flex-col items-start gap-4">
                <Field className="w-full">
                  <FieldLabel>{labels.at(index)}</FieldLabel>
                  <Input
                    onChange={({ target }) => change(index, target.value)}
                    value={values.at(index)}
                  />
                </Field>
                <Button
                  disabled={values.at(index) === ''}
                  onClick={() => goTo(Math.max(reached, index + 2))}
                >
                  {index + 1 === titles.length ? 'Add rack' : 'Continue'}
                </Button>
              </StepperPanel>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isAdded ? 'Rack C3 is in the list now' : 'Saved as you type'}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
