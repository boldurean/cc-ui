'use client';

import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const steps = [
  {
    title: 'Find the red light',
    help: 'It is on the disk in bay 3, the third one from the left.',
    done: 'I see it',
  },
  {
    title: 'Pull the old disk out',
    help: 'Press the handle, wait ten seconds until it stops turning, then pull.',
    done: 'It is out',
  },
  {
    title: 'Push the new one in',
    help: 'The label looks to the left. You hear a click.',
    done: 'It clicked',
  },
  {
    title: 'Wait for the green light',
    help: 'It blinks for a minute or two while the disk starts.',
    done: 'It is green',
  },
];

export function Stepper14() {
  const { step, reached, goTo, restart } = useSteps(2);
  const isDone = step > steps.length;

  return (
    <Card className="w-full max-w-80">
      <CardHeader>
        <CardTitle>Swap a disk</CardTitle>
        <CardDescription>Server DB-02, rack A4</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Swap a disk"
          onValueChange={goTo}
          orientation="vertical"
          reached={reached}
          value={step}
        >
          {steps.map(({ title, help, done }, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{title}</StepperTitle>
                </StepperContent>
              </StepperTrigger>
              <StepperPanel className="flex flex-col gap-4 text-base sm:text-sm">
                <p className="text-muted-foreground">{help}</p>
                <Button onClick={() => goTo(Math.max(reached, index + 2))} size="xl">
                  {done}
                </Button>
              </StepperPanel>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isDone ? 'It copies its data now' : 'It takes about 5 minutes'}
        </CardDescription>
        {isDone && (
          <Button onClick={restart} variant="outline">
            Next disk
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
