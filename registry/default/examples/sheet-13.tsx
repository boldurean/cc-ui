'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import {
  Sheet,
  SheetClose,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const pieces = 20;

const northlink = {
  id: 'northlink',
  supplier: 'Northlink',
  each: 50,
  delivery: 0,
  arrives: '17 Dec',
  onTime: '98%',
  undamaged: '99%',
  warranty: '5 years',
  note: '€30 less in the end',
};

const hartmann = {
  id: 'hartmann',
  supplier: 'Hartmann',
  each: 48,
  delivery: 70,
  arrives: '22 Dec',
  onTime: '96%',
  undamaged: '81%',
  warranty: '3 years',
  note: '€30 more, and 4 days late',
};

type Offer = typeof northlink;

const offers = [northlink, hartmann];
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const facts = [
  { name: 'Each', read: ({ each }: Offer) => euros(each) },
  { name: `All ${pieces}`, read: ({ each }: Offer) => euros(each * pieces) },
  {
    name: 'Delivery',
    read: ({ delivery }: Offer) => (delivery === 0 ? 'Free' : euros(delivery)),
  },
  {
    name: 'You pay',
    read: ({ each, delivery }: Offer) => euros(each * pieces + delivery),
    className: 'font-semibold text-foreground',
  },
  { name: 'Arrives', read: ({ arrives }: Offer) => arrives },
  { name: 'On time', read: ({ onTime }: Offer) => onTime },
  { name: 'Undamaged', read: ({ undamaged }: Offer) => undamaged },
  { name: 'Warranty', read: ({ warranty }: Offer) => warranty },
];

// The name is the radio. Its after layer covers the whole column, so a press anywhere picks it.
const OfferName = ({ id, supplier }: Offer) => (
  <RadioPrimitive.Root
    className={`cursor-pointer rounded-sm outline-none after:absolute after:inset-y-0 after:w-(--offer) focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-checked:text-primary ${id === northlink.id ? 'after:end-(--offer)' : 'after:end-0'}`}
    value={id}
  >
    {supplier}
  </RadioPrimitive.Root>
);

const OfferTable = () => (
  <table className="w-full table-fixed text-sm tabular-nums">
    <thead>
      <tr className="h-11 border-b">
        <th className="text-start" scope="col">
          <span className="sr-only">Fact</span>
        </th>
        {offers.map((offer) => (
          <th
            className="w-(--offer) px-3 text-end max-[22.5rem]:px-2 font-semibold"
            key={offer.id}
            scope="col"
          >
            <OfferName {...offer} />
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {facts.map(({ name, read, className = '' }) => (
        <tr className="h-10.5 border-b last:border-b-0" key={name}>
          <th
            className={`text-start ${className === '' ? 'font-normal text-muted-foreground' : className}`}
            scope="row"
          >
            {name}
          </th>
          {offers.map((offer) => (
            <td className={`px-3 text-end max-[22.5rem]:px-2 ${className}`} key={offer.id}>
              {read(offer)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export function Sheet13() {
  const [picked, setPicked] = useState(northlink);
  const pick = (id: unknown) => setPicked(id === hartmann.id ? hartmann : northlink);

  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Compare two offers</SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>{pieces} SSDs, two offers</SheetTitle>
          <SheetDescription>SSD, 960 GB, needed by Friday</SheetDescription>
        </SheetHeader>
        <SheetPanel>
          <RadioGroupPrimitive
            aria-label="Offer"
            className="relative [--offer:--spacing(28)] max-sm:[--offer:--spacing(25)] max-[22.5rem]:[--offer:--spacing(21)]"
            onValueChange={pick}
            value={picked.id}
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 end-0 w-(--offer) rounded-xl border border-primary bg-primary/4 transition-transform duration-200 ease-out motion-reduce:transition-none ${picked.id === northlink.id ? '-translate-x-full' : ''}`}
            />
            <OfferTable />
          </RadioGroupPrimitive>
        </SheetPanel>
        <SheetFooter className="sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-muted-foreground text-sm max-sm:text-center">
            {picked.note}
          </p>
          <SheetClose render={<Button />}>Order from {picked.supplier}</SheetClose>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
