'use client';

import { cn } from 'cn';
import { useId, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardDescription, CardFooter, CardPanel } from '@/registry/default/ui/card';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const count = 3;

const servers = {
  '1U': { kind: 'Rack server', price: 3420, free: ['a', 'b', 'c'], height: 'h-2' },
  '2U': { kind: 'Rack server', price: 5800, free: ['a', 'b'], height: 'h-4.75' },
  '4U': { kind: 'GPU server', price: 38000, free: [], height: 'h-10.25' },
};

type Size = keyof typeof servers;

const sizes = Object.keys(servers) as Size[];
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

// Four units of a rack. The server takes the lowest ones.
const Units = ({ size }: { size: Size }) => (
  <span
    aria-hidden="true"
    className="flex flex-col gap-0.75 @max-sm:w-12 @max-sm:shrink-0 @max-2xs:hidden"
  >
    {servers[size].free.map((unit) => (
      <span className="h-2 rounded-xs bg-foreground/7" key={unit} />
    ))}
    <span
      className={cn(
        'rounded-xs bg-foreground/35 transition-colors group-has-data-checked:bg-primary',
        servers[size].height
      )}
    />
  </span>
);

// On a phone the tiles stand under each other, with everything in one row.
const SizeTile = ({ size }: { size: Size }) => {
  const { kind, price } = servers[size];

  return (
    <Label className="group relative flex-col items-stretch gap-3 rounded-lg border border-input p-3 has-data-checked:border-primary has-data-checked:bg-primary/4 dark:has-data-checked:bg-primary/16 @max-sm:flex-row @max-sm:items-center">
      <span className="text-sm leading-5 @max-sm:w-6">{size}</span>
      <Radio
        className="absolute end-3 top-3.5 @max-sm:top-1/2 @max-sm:-translate-y-1/2"
        value={size}
      />
      <Units size={size} />
      <span className="flex flex-col gap-0.5">
        <span className="font-normal text-muted-foreground text-xs leading-4">{kind}</span>
        <span className="text-sm leading-5 tabular-nums">{euros(price)}</span>
      </span>
    </Label>
  );
};

export function Fieldset11() {
  const noteId = useId();
  const [size, setSize] = useState<Size>('2U');
  const { price } = servers[size];

  return (
    <Card className="@container w-full max-w-md">
      <CardPanel>
        <Fieldset aria-describedby={noteId} className="flex min-w-0 flex-col gap-3.5">
          <div className="flex flex-col gap-0.5">
            <FieldsetLegend className="text-sm leading-5">Server size</FieldsetLegend>
            <p className="text-muted-foreground text-sm" id={noteId}>
              Rack A2 has 12 units free
            </p>
          </div>
          <RadioGroup
            className="grid grid-cols-3 gap-2 @max-sm:grid-cols-1"
            onValueChange={(value) => setSize(value as Size)}
            value={size}
          >
            {sizes.map((name) => (
              <SizeTile key={name} size={name} />
            ))}
          </RadioGroup>
        </Fieldset>
      </CardPanel>
      <CardFooter className="@max-sm:flex-wrap">
        <CardDescription
          aria-live="polite"
          className="tabular-nums @max-sm:basis-full @max-sm:py-1"
        >
          {count} × {euros(price)} ={' '}
          <span className="font-semibold text-foreground">{euros(count * price)}</span>
        </CardDescription>
        <Button className="@max-sm:flex-1">Add {count} to the order</Button>
      </CardFooter>
    </Card>
  );
}
