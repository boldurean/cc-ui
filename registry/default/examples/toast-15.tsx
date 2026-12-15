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
import { toastManager } from '@/registry/default/ui/toast';

const steps = {
  draft: { state: 'Draft', action: 'Send order', variant: 'default' },
  sending: { state: 'Sending', action: 'Send order', variant: 'default' },
  ordered: { state: 'Ordered', action: 'Cancel order', variant: 'outline' },
} as const;

type Step = keyof typeof steps;

const answerFromHartmann = () =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, 2000);
  });

const sendOrder = () =>
  toastManager.promise(answerFromHartmann(), {
    loading: { title: 'Sending the order', description: 'To Hartmann' },
    success: { title: 'Order sent', description: 'Hartmann has it' },
    error: { title: 'The order did not go out', description: 'Try again in a minute' },
  });

export function Toast15() {
  const [step, setStep] = useState<Step>('draft');
  const { state, action, variant } = steps[step];

  const send = async () => {
    setStep('sending');
    await sendOrder();
    setStep('ordered');
  };

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>PO-48213</CardTitle>
        <CardDescription>240 patch cables, 3 m</CardDescription>
      </CardHeader>
      <CardPanel>
        <dl className="text-sm *:flex *:justify-between *:border-t *:py-2.5 *:last:pb-0">
          <div>
            <dt className="text-muted-foreground">Total</dt>
            <dd className="tabular-nums">€960</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">State</dt>
            <dd aria-live="polite">{state}</dd>
          </div>
        </dl>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button
          loading={step === 'sending'}
          onClick={step === 'ordered' ? () => setStep('draft') : send}
          variant={variant}
        >
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
