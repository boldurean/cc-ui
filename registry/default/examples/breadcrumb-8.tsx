'use client';

import { BatteryMediumIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Card } from '@/registry/default/ui/card';

const orders = [
  {
    id: 'PO-48213',
    what: '240 patch cables',
    boxes: 6,
    today: true,
    facts: { Arrives: '14:00 – 16:00', 'Field engineer': 'Tim Collins', Dock: 'Bay 4, hall 2' },
  },
  {
    id: 'PO-48207',
    what: '80 rail kits',
    boxes: 4,
    today: false,
    facts: { Arrives: '17 December', 'Field engineer': 'Tim Collins', Dock: 'Bay 2, hall 1' },
  },
  {
    id: 'PO-48198',
    what: '65 fiber cables',
    boxes: 2,
    today: false,
    facts: { Arrives: '18 December', 'Field engineer': 'Fergal Coffey', Dock: 'Bay 4, hall 2' },
  },
];

type Order = (typeof orders)[number];

const StatusBar = () => (
  <div aria-hidden="true" className="flex items-center justify-between px-5 pt-4 text-xs">
    <span className="font-medium">14:20</span>
    <BatteryMediumIcon className="size-4.5" />
  </div>
);

const OrderList = ({ onOpen }: { onOpen: (id: string) => void }) => (
  <>
    <p className="px-5 pt-5 pb-4 font-bold font-heading text-2xl leading-8">Orders</p>
    <ul>
      {orders.map(({ id, what }) => (
        <li key={id}>
          <button
            className="flex w-full cursor-pointer items-center gap-3 border-t px-5 py-3 text-left outline-none hover:bg-accent/50 focus-visible:bg-accent"
            onClick={() => onOpen(id)}
            type="button"
          >
            <span className="flex-1">
              <span className="block font-medium text-sm leading-5">{id}</span>
              <span className="block text-muted-foreground text-xs leading-4">{what}</span>
            </span>
            <ChevronRightIcon aria-hidden="true" className="size-4 opacity-80" />
          </button>
        </li>
      ))}
    </ul>
  </>
);

const WayBack = ({ onBack }: { onBack: () => void }) => (
  <Breadcrumb className="px-5 pt-4">
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink
          className="-ms-1 inline-flex items-center gap-1.5 py-1 font-medium text-foreground"
          href="#orders"
          onClick={(event) => {
            event.preventDefault();
            onBack();
          }}
        >
          <ChevronLeftIcon aria-hidden="true" className="size-4 rtl:rotate-180" />
          Orders
        </BreadcrumbLink>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
);

type DetailProps = { order: Order; signed: boolean; onSign: () => void };

const OrderDetail = ({ order, signed, onSign }: DetailProps) => (
  <>
    <div className="px-5 pt-3 pb-4">
      <p className="font-bold font-heading text-2xl leading-8">{order.id}</p>
      <p className="text-muted-foreground text-sm">{order.what} from Hartmann</p>
    </div>
    <dl className="text-sm leading-5">
      {Object.entries(order.facts).map(([name, value]) => (
        <div className="flex justify-between gap-4 border-t px-5 py-3" key={name}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="font-medium">{value}</dd>
        </div>
      ))}
    </dl>
    <div aria-live="polite" className="border-t px-5 pt-3 pb-5">
      <Button
        className="w-full sm:text-sm"
        disabled={signed || !order.today}
        onClick={onSign}
        size="xl"
      >
        {signed ? 'Signed at 14:20' : `Sign for ${order.boxes} boxes`}
      </Button>
    </div>
  </>
);

export function Breadcrumb8() {
  const [openId, setOpenId] = useState<string | null>('PO-48213');
  const [signed, setSigned] = useState(false);
  const order = orders.find(({ id }) => id === openId);

  return (
    <Card className="min-h-92 w-full max-w-82">
      <StatusBar />
      {order ? (
        <>
          <WayBack onBack={() => setOpenId(null)} />
          <OrderDetail
            onSign={() => setSigned(true)}
            order={order}
            signed={signed && order.today}
          />
        </>
      ) : (
        <OrderList onOpen={setOpenId} />
      )}
    </Card>
  );
}
