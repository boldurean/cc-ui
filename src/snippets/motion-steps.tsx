import { type ReactNode, useState } from 'react';
import { AnimatedSteps } from '@/registry/default/ui/animated-steps';
import { Button } from '@/registry/default/ui/button';

export const OrderForm = ({ forms }: { forms: readonly ReactNode[] }) => {
  const [step, setStep] = useState(1);

  return (
    <>
      <AnimatedSteps value={step}>{forms.at(step - 1)}</AnimatedSteps>
      <Button disabled={step === 1} onClick={() => setStep(step - 1)} variant="outline">
        Back
      </Button>
      <Button disabled={step === forms.length} onClick={() => setStep(step + 1)}>
        Continue
      </Button>
    </>
  );
};
