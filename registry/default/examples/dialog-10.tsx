'use client';

import { useRef } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
} from '@/registry/default/ui/dialog';

const sections = [
  {
    body: 'Orders placed before 2 pm on a working day leave the warehouse the same day. Later orders leave the next working day.',
    title: 'When orders ship',
  },
  {
    body: 'Parcels arrive in three to five working days. Orders of more than 40 items travel on a pallet and take one day longer.',
    title: 'How long delivery takes',
  },
  {
    body: 'Someone at the address signs for every parcel. With no one there, the courier tries again the next working day, then leaves a card.',
    title: 'Signing for a parcel',
  },
  {
    body: 'You can change the address until the warehouse starts packing. After that, contact the service desk and we redirect the parcel where we can.',
    title: 'Changing the address',
  },
  {
    body: 'When an item is out of stock, we hold the rest of the order and ship it in one parcel once restocking is done.',
    title: 'Items out of stock',
  },
  {
    body: 'Report a damaged parcel within two working days, with a photo of the box and the label. We send a replacement at no cost.',
    title: 'Damaged parcels',
  },
  {
    body: 'Unused items go back within 30 days of delivery. Print the return label from the order page and drop the parcel at any collection point.',
    title: 'Returns',
  },
  {
    body: 'Refunds reach the original payment method within five working days of the return arriving at the warehouse.',
    title: 'Refunds',
  },
];

// The page behind scrolls instead of the dialog, so a long dialog can run past the bottom of the
// screen and people read it as one page. Focus goes to the popup itself on open, so it starts at
// the top instead of scrolling down to the first button.
export const Dialog10 = () => {
  const popupRef = useRef<HTMLDivElement | null>(null);

  return (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>Read the delivery terms</DialogTrigger>
      <DialogPopup
        className="max-h-none min-h-auto"
        initialFocus={popupRef}
        ref={popupRef}
        viewportProps={{ className: 'overflow-y-auto overscroll-contain' }}
      >
        <DialogHeader>
          <DialogTitle>Delivery terms</DialogTitle>
          <DialogDescription>How we ship, deliver and take back your orders.</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-5 px-6 pb-6">
          {sections.map(({ body, title }) => (
            <section className="flex flex-col gap-1" key={title}>
              <h3 className="font-medium text-sm">{title}</h3>
              <p className="text-muted-foreground text-sm">{body}</p>
            </section>
          ))}
        </div>
        <DialogFooter>
          <DialogClose render={<Button />}>Close</DialogClose>
        </DialogFooter>
      </DialogPopup>
    </Dialog>
  );
};
