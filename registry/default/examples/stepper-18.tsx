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
  StepperItem,
  StepperMarker,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const steps = [
  { title: 'Address', time: 'About a minute' },
  { title: 'People', time: 'About 5 minutes' },
  { title: 'Racks', time: 'About 10 minutes' },
  { title: 'Alerts', time: 'About 2 minutes' },
];

export function Stepper18() {
  const { step, goTo, restart } = useSteps(3);
  const next = steps.at(step - 1);

  return (
    <Card className="w-full max-w-80">
      <CardHeader>
        <CardTitle>Set up Leeds</CardTitle>
      </CardHeader>
      <CardPanel>
        <Stepper aria-label="Set up Leeds" value={step}>
          {steps.map(({ title }, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperTitle>{title}</StepperTitle>
              </StepperTrigger>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
      <CardFooter>
        <CardDescription render={<StepperStatus />}>
          {next?.time ?? 'Leeds is ready'}
        </CardDescription>
        {next === undefined ? (
          <Button onClick={restart} variant="outline">
            Look at it again
          </Button>
        ) : (
          <Button onClick={() => goTo(step + 1)}>Add {next.title.toLowerCase()}</Button>
        )}
      </CardFooter>
    </Card>
  );
}
