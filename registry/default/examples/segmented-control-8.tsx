'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';

const items = [
  { name: '10 laptops, 14 inch', price: 11400 },
  { name: '10 docking stations', price: 950 },
];

const taxRate = 0.23;
const net = items.reduce((sum, { price }) => sum + price, 0);
const tax = net * taxRate;

const prices = {
  net: { name: 'Net', factor: 1, netBar: 'bg-primary', taxBar: 'bg-foreground/10' },
  tax: {
    name: 'With tax',
    factor: 1 + taxRate,
    netBar: 'bg-primary/24 dark:bg-primary/40',
    taxBar: 'bg-primary',
  },
};

type Price = keyof typeof prices;

const euros = (amount: number) =>
  `€${amount.toLocaleString('en', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const PriceControl = ({ price, onChange }: { price: Price; onChange: (price: Price) => void }) => (
  <SegmentedControl
    aria-label="Prices"
    render={
      <RadioGroupPrimitive onValueChange={(value) => onChange(value as Price)} value={price} />
    }
    size="sm"
  >
    {Object.entries(prices).map(([id, { name }]) => (
      <SegmentedControlItem key={id} render={<RadioPrimitive.Root value={id} />}>
        {name}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

const Split = ({ price }: { price: Price }) => {
  const { netBar, taxBar } = prices[price];

  return (
    <div className="text-xs leading-4">
      <div aria-hidden="true" className="flex h-2.5 gap-0.5 overflow-hidden rounded-full">
        <span className={`transition-colors ${netBar}`} style={{ flexGrow: net }} />
        <span className={`transition-colors ${taxBar}`} style={{ flexGrow: tax }} />
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-x-2 text-muted-foreground tabular-nums">
        <span className={price === 'net' ? 'text-primary' : ''}>Net {euros(net)}</span>
        <span className={price === 'tax' ? 'text-primary' : ''}>Tax {euros(tax)}</span>
      </p>
    </div>
  );
};

export function SegmentedControl8() {
  const [price, setPrice] = useState<Price>('tax');
  const { factor } = prices[price];

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Quote</FrameTitle>
        <PriceControl onChange={setPrice} price={price} />
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 px-4 pt-5 pb-4">
          <div aria-live="polite">
            <p className="text-muted-foreground text-xs leading-4">For 10 new starters</p>
            <p className="mt-0.5 font-semibold text-3xl tabular-nums tracking-tight">
              {euros(net * factor)}
              <span className="sr-only">{price === 'net' ? ' before tax' : ' with tax'}</span>
            </p>
          </div>
          <Split price={price} />
        </div>
        <dl className="text-sm *:flex *:justify-between *:gap-3 *:border-t *:px-4 *:py-2.75">
          {items.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd className="tabular-nums">{euros(item.price * factor)}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center gap-2.5 border-t px-4 py-3.5 text-muted-foreground text-sm">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
            <AvatarFallback className="bg-ember-400/12 text-[.625rem] text-ember-700 dark:bg-ember-300/16 dark:text-ember-300">
              FC
            </AvatarFallback>
          </Avatar>
          <p className="flex-1">Fergal Coffey</p>
          <p>Buyer</p>
        </div>
      </FramePanel>
    </Frame>
  );
}
