'use client';

import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const names = ['Device', 'Person', 'Delivery', 'Check'];
const wrong = 3;

export function Stepper4() {
  const { step, reached, goTo } = useSteps(4);

  return (
    <Stepper
      aria-label="Order a laptop"
      className="max-w-lg"
      onValueChange={goTo}
      reached={reached}
      value={step}
    >
      {names.map((name, index) => (
        <StepperItem key={name} state={index + 1 === wrong ? 'failed' : undefined} step={index + 1}>
          <StepperTrigger>
            <StepperMarker />
            <StepperTitle>{name}</StepperTitle>
          </StepperTrigger>
        </StepperItem>
      ))}
    </Stepper>
  );
}
