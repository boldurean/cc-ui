'use client';

import { useEffect, useState } from 'react';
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
  { city: 'Dublin', time: '13:30', boxes: 20 },
  { city: 'Galway', time: '11:15', boxes: 6 },
  { city: 'Cork', time: '9:40', boxes: 14 },
];

type Delivery = (typeof deliveries)[number];

const total = deliveries.reduce((sum, { boxes }) => sum + boxes, 0);
const pause = 1000;

const showDelivery = ({ city, time, boxes }: Delivery) =>
  toastManager.add({
    id: `delivery-${city}`,
    type: 'success',
    title: `${boxes} boxes are in ${city}`,
    description: `Planned for ${time}`,
  });

// One truck arrives after the other, the earliest first.
const useArrivals = () => {
  const [onTheWay, setOnTheWay] = useState<Delivery[]>([]);

  useEffect(() => {
    const next = onTheWay.at(0);
    if (next === undefined) return undefined;

    const timer = setTimeout(() => {
      showDelivery(next);
      setOnTheWay(onTheWay.slice(1));
    }, pause);

    return () => clearTimeout(timer);
  }, [onTheWay]);

  return () => setOnTheWay(deliveries.toReversed());
};

const DeliveryRow = ({ city, time, boxes }: Delivery) => (
  <li className="flex items-center gap-3 border-t px-4 py-3 text-sm first:border-t-0">
    <span className="w-12 text-muted-foreground tabular-nums">{time}</span>
    <span className="flex-1 font-medium">{city}</span>
    <span className="text-muted-foreground tabular-nums">{boxes} boxes</span>
  </li>
);

export function Toast19() {
  const sendTrucks = useArrivals();

  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Plan for today</FrameTitle>
        <p className="text-muted-foreground text-sm">{total} boxes</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {deliveries.map((delivery) => (
            <DeliveryRow key={delivery.city} {...delivery} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">You hear when one is in</p>
        <Button onClick={sendTrucks} variant="outline">
          Send the trucks
        </Button>
      </FrameFooter>
    </Frame>
  );
}
