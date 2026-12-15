'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { toastManager } from '@/registry/default/ui/toast';

const deliveries = [
  { city: 'Dublin', time: '13:30', boxes: 20, signer: 'Vasilii Boldurean' },
  { city: 'Galway', time: '11:15', boxes: 6, signer: 'Anton Klymko' },
  { city: 'Cork', time: '9:40', boxes: 14, signer: 'Tim Collins' },
];

type Delivery = (typeof deliveries)[number];

const total = deliveries.reduce((sum, { boxes }) => sum + boxes, 0);

const showDelivery = ({ city, time, boxes, signer }: Delivery) =>
  toastManager.add({
    id: `delivery-${city}`,
    type: 'success',
    title: `${boxes} boxes are in ${city}`,
    description: `${signer} signed at ${time}`,
  });

const DeliveryRow = ({ city, time, boxes, signed }: Delivery & { signed: boolean }) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 text-sm first:border-t-0">
    <span className="w-12 text-muted-foreground tabular-nums">{time}</span>
    <span className="flex-1 font-medium">{city}</span>
    {signed ? (
      <>
        <CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />
        <span className="sr-only">Signed</span>
      </>
    ) : null}
    <span className="text-muted-foreground tabular-nums">{boxes} boxes</span>
  </li>
);

export function Toast19() {
  const [signed, setSigned] = useState(false);

  // The oldest first, so the newest ends up in front of the stack.
  const checkAgain = () => {
    setSigned(true);
    deliveries.toReversed().forEach(showDelivery);
  };

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Deliveries today</FrameTitle>
        <p className="text-muted-foreground text-sm">{total} boxes</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {deliveries.map((delivery) => (
            <DeliveryRow key={delivery.city} {...delivery} signed={signed} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {signed ? `All ${deliveries.length} are in` : `${deliveries.length} on the way`}
        </p>
        <Button onClick={checkAgain} variant="outline">
          Check again
        </Button>
      </FrameFooter>
    </Frame>
  );
}
