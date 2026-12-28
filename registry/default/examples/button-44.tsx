'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const orderNumber = 'PO-48213';

const facts = [
  { name: 'Parts', value: '12 docks' },
  { name: 'Total', value: '€1,140' },
];

const tips = { copied: 'Copied', failed: 'Not copied', idle: 'Copy order number' };
const said = { copied: 'Order number copied', failed: 'Order number not copied', idle: '' };

const CopyNumber = () => {
  const { copy, state } = useCopy();

  return (
    <>
      <Tooltip>
        <TooltipTrigger
          closeOnClick={false}
          render={
            <Button
              aria-label="Copy order number"
              onClick={() => copy(orderNumber)}
              size="icon-sm"
              variant="ghost"
            />
          }
        >
          {state === 'copied' ? (
            <CheckIcon aria-hidden="true" className="text-success-foreground" />
          ) : (
            <CopyIcon aria-hidden="true" />
          )}
        </TooltipTrigger>
        <TooltipPopup>{tips[state]}</TooltipPopup>
      </Tooltip>
      <output className="sr-only">{said[state]}</output>
    </>
  );
};

export function Button44() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Order from Hartmann</CardTitle>
        <CardDescription>Arrives Thursday, 17 December</CardDescription>
      </CardHeader>
      <CardPanel>
        <dl className="text-sm *:flex *:h-10 *:items-center *:justify-between *:gap-4 *:border-t [&_dt]:text-muted-foreground">
          <div>
            <dt>Number</dt>
            <dd className="-me-1.5 flex items-center gap-1 font-medium tabular-nums">
              {orderNumber}
              <CopyNumber />
            </dd>
          </div>
          {facts.map(({ name, value }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
