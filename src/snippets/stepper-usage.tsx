import type { ReactNode } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

type Part = { title: string; form: ReactNode };

export const OrderForm = ({ parts }: { parts: readonly Part[] }) => {
  const { step, reached, goTo } = useSteps();

  return (
    <>
      <Stepper aria-label="Order" onValueChange={goTo} reached={reached} value={step}>
        {parts.map(({ title }, index) => (
          <StepperItem key={title} step={index + 1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperTitle>{title}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      {parts.at(step - 1)?.form}
      <Button onClick={() => goTo(step + 1)}>Continue</Button>
    </>
  );
};
