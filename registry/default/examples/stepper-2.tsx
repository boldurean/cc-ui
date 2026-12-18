'use client';

import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const steps = [
  { title: 'Device', note: 'Laptop, 14 inch' },
  { title: 'Person', note: 'Anton Klymko' },
  { title: 'Delivery', note: 'Dublin, floor 2' },
  { title: 'Check', note: 'Look at it once more' },
];

export function Stepper2() {
  const { step, reached, goTo } = useSteps(3);

  return (
    <Stepper
      aria-label="Order a laptop"
      className="max-w-xs"
      onValueChange={goTo}
      reached={reached}
      orientation="vertical"
      value={step}
    >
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
    </Stepper>
  );
}
