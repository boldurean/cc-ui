'use client';

import { useId, useState } from 'react';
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

const facts = [
  { name: '12 docks', value: '€1,140' },
  { name: 'Deliver to', value: '8 Dock Road, Dublin' },
];

export function Button48() {
  const [checked, setChecked] = useState(false);
  const reasonId = useId();

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Order from Hartmann</CardTitle>
        <CardDescription>PO-48213</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <dl className="flex flex-col gap-2 text-sm">
          {facts.map(({ name, value }) => (
            <div className="flex justify-between gap-4" key={name}>
              <dt className="text-muted-foreground">{name}</dt>
              <dd className="text-right font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <Label className="border-t pt-4 font-normal">
          <Checkbox checked={checked} onCheckedChange={setChecked} />
          The address is right
        </Label>
      </CardPanel>
      <CardFooter className="flex-col items-stretch pt-3">
        <p aria-live="polite" className="text-center text-muted-foreground text-sm" id={reasonId}>
          {checked ? 'Ready to send' : 'Check the address first'}
        </p>
        <Button
          aria-describedby={reasonId}
          className="data-disabled:cursor-not-allowed"
          disabled={!checked}
          focusableWhenDisabled
        >
          Send order
        </Button>
      </CardFooter>
    </Card>
  );
}
