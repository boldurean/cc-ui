'use client';

import { useId, useState } from 'react';
import { cn } from 'cn';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const mostPower = 5;
const serverPower = 0.5;

const ticks = Array.from({ length: mostPower / serverPower + 1 }, (_, servers) => ({
  servers,
  height: servers % 2 === 0 ? 'h-5' : 'h-3',
}));
const wholeNumbers = Array.from({ length: mostPower + 1 }, (_, power) => power);

const tickLook = (tick: number, servers: number) => {
  if (tick === servers) return 'h-6 scale-x-200 bg-primary';
  if (tick < servers) return 'bg-primary';
  return 'bg-foreground/16';
};

const Scale = ({ servers }: { servers: number }) => (
  <div aria-hidden="true">
    <div className="flex h-6 items-end justify-between">
      {ticks.map((tick) => (
        <span
          className={cn('w-0.5', tick.height, tickLook(tick.servers, servers))}
          key={tick.servers}
        />
      ))}
    </div>
    <div className="mt-1.5 flex justify-between text-muted-foreground text-xs leading-4">
      {wholeNumbers.map((power) => (
        <span
          className="flex w-0.5 justify-center whitespace-nowrap first:justify-start last:justify-end"
          key={power}
        >
          {power === mostPower ? `${power} kW` : power}
        </span>
      ))}
    </div>
  </div>
);

export function NumberField15() {
  const id = useId();
  const [power, setPower] = useState<number | null>(2.5);
  const servers = Math.floor((power ?? 0) / serverPower);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Power for rack A2</CardTitle>
        <CardDescription>The most this rack may draw</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <div className="flex flex-col items-start gap-2">
          <Label htmlFor={id}>
            Power budget <span className="sr-only">in kilowatts</span>
          </Label>
          <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <NumberField
              className="w-40"
              format={{ maximumFractionDigits: 1 }}
              id={id}
              largeStep={1}
              locale="en"
              max={mostPower}
              min={0}
              onValueChange={setPower}
              smallStep={serverPower}
              step={serverPower}
              value={power}
            >
              <NumberFieldGroup>
                <NumberFieldDecrement aria-label="Decrease power budget" />
                <NumberFieldInput className="w-0 flex-1 ps-0 pe-1 text-end" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none flex-1 self-center text-muted-foreground"
                >
                  kW
                </span>
                <NumberFieldIncrement aria-label="Increase power budget" />
              </NumberFieldGroup>
            </NumberField>
            <p aria-live="polite" className="font-medium text-sm">
              Enough for {servers} {servers === 1 ? 'server' : 'servers'}
            </p>
          </div>
        </div>
        <Scale servers={servers} />
      </CardPanel>
      <CardFooter className="py-3">
        <CardDescription>One press is {serverPower} kW, about one server</CardDescription>
      </CardFooter>
    </Card>
  );
}
