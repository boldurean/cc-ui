'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const offers = {
  northlink: { supplier: 'Northlink', price: 3.2, smallest: 20, order: 60, starts: '17 December' },
  hartmann: { supplier: 'Hartmann', price: 2.6, smallest: 100, order: 100, starts: '22 December' },
};

type OfferId = keyof typeof offers;
type Offer = (typeof offers)[OfferId];

const facts = ({ price, smallest, order, starts }: Offer) => [
  { name: 'Smallest order', value: smallest },
  { name: 'You order', value: order },
  { name: 'Starts', value: starts },
  { name: 'You pay', value: `€${(price * order).toLocaleString('en')}` },
];

// The label covers the whole panel, so a click anywhere in it picks the offer.
const OfferPanel = ({ id, offer }: { id: string; offer: Offer }) => (
  <FramePanel className="p-4 transition-colors has-data-checked:border-primary">
    <Label className="flex justify-between after:absolute after:inset-0 after:cursor-pointer">
      {offer.supplier}
      <Radio aria-describedby={`offer-${id}`} value={id} />
    </Label>
    <div id={`offer-${id}`}>
      <p className="mt-3 border-b pb-4 text-muted-foreground text-sm">
        <span className="me-1.5 font-bold text-2xl text-foreground tabular-nums">
          €{offer.price.toFixed(2)}
        </span>
        each<span className="@sm:hidden"> per month</span>
      </p>
      <dl className="mt-4 flex flex-col gap-2 text-sm tabular-nums">
        {facts(offer).map(({ name, value }) => (
          <div className="flex justify-between gap-2 last:[&>dd]:font-semibold" key={name}>
            <dt className="text-muted-foreground">{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </FramePanel>
);

export function Frame15() {
  const [picked, setPicked] = useState<OfferId>('northlink');

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle id="backup-licenses">Backup licenses, two offers</FrameTitle>
        <p className="@max-sm:hidden text-muted-foreground text-sm">Price per month</p>
      </FrameHeader>
      <RadioGroup
        aria-labelledby="backup-licenses"
        className="grid grid-cols-2 @max-sm:grid-cols-1 gap-1"
        onValueChange={setPicked}
        value={picked}
      >
        {Object.entries(offers).map(([id, offer]) => (
          <OfferPanel id={id} key={id} offer={offer} />
        ))}
      </RadioGroup>
      <FrameFooter className="flex items-center justify-between gap-x-4 gap-y-2 p-1 pt-2 @max-2xs:flex-col @max-2xs:items-stretch">
        <p className="ps-3 text-muted-foreground text-sm">60 needed by 18 December</p>
        <Button>Order {offers[picked].order} licenses</Button>
      </FrameFooter>
    </Frame>
  );
}
