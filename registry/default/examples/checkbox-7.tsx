'use client';

import { FileTextIcon } from 'lucide-react';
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
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Label } from '@/registry/default/ui/label';

const steps = {
  open: { note: 'Tick the box first', action: 'Wipe 4 laptops', look: 'default' },
  ready: { note: 'You can’t undo this', action: 'Wipe 4 laptops', look: 'default' },
  wiping: { note: 'Wiping 4 laptops', action: 'Stop', look: 'outline' },
} as const;

type Step = keyof typeof steps;

export function Checkbox7() {
  const [step, setStep] = useState<Step>('open');
  const { note, action, look } = steps[step];

  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Wipe old laptops</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <div className="flex items-start gap-2.5 rounded-lg bg-muted p-3 text-sm leading-5">
          <FileTextIcon aria-hidden="true" className="mt-0.5 size-4 text-muted-foreground" />
          <div className="flex flex-1 justify-between gap-3 @max-sm:flex-col @max-sm:gap-0">
            <p className="font-medium">Wipe steps, 2 pages</p>
            <p className="text-muted-foreground tabular-nums">Opened 10:06</p>
          </div>
        </div>
        <Label className="items-start gap-2.5 font-normal">
          <Checkbox
            checked={step !== 'open'}
            disabled={step === 'wiping'}
            onCheckedChange={(read) => setStep(read ? 'ready' : 'open')}
          />
          I read the steps and the data can go
        </Label>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">{note}</CardDescription>
        <Button
          disabled={step === 'open'}
          onClick={() => setStep(step === 'ready' ? 'wiping' : 'ready')}
          variant={look}
        >
          {action}
        </Button>
      </CardFooter>
    </Card>
  );
}
