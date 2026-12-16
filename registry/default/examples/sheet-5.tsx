'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Separator } from '@/registry/default/ui/separator';
import {
  Sheet,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const people = {
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  FC: {
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
} as const;

const parts = {
  patch: { name: 'Patch cable, 3 m', price: 4 },
  fiber: { name: 'Fiber cable, 3 m', price: 6 },
  power: { name: 'Power cable set', price: 12.5 },
  rail: { name: 'Rail kit, 1U', price: 12.5 },
  ssd: { name: 'SSD, 960 GB', price: 50 },
  dock: { name: 'Docking station', price: 95 },
} as const;

const deliveryCosts = { Hartmann: 18, Northlink: 0 } as const;

type Order = {
  id: string;
  supplier: keyof typeof deliveryCosts;
  place: string;
  arrives: string;
  by: keyof typeof people;
  lines: [part: keyof typeof parts, pieces: number][];
};

const orders: Order[] = [
  {
    id: 'PO-48219',
    supplier: 'Northlink',
    place: 'Cork',
    arrives: 'Wednesday, 16 December',
    by: 'TC',
    lines: [
      ['ssd', 4],
      ['patch', 20],
    ],
  },
  {
    id: 'PO-48220',
    supplier: 'Hartmann',
    place: 'Dublin',
    arrives: 'Thursday, 17 December',
    by: 'FC',
    lines: [['rail', 24]],
  },
  {
    id: 'PO-48221',
    supplier: 'Hartmann',
    place: 'Dublin',
    arrives: 'Friday, 18 December',
    by: 'ML',
    lines: [
      ['patch', 100],
      ['fiber', 40],
      ['power', 12],
    ],
  },
  {
    id: 'PO-48222',
    supplier: 'Northlink',
    place: 'Dublin',
    arrives: 'Friday, 18 December',
    by: 'ML',
    lines: [['dock', 12]],
  },
  {
    id: 'PO-48223',
    supplier: 'Hartmann',
    place: 'Galway',
    arrives: 'Monday, 21 December',
    by: 'TC',
    lines: [
      ['fiber', 60],
      ['rail', 8],
    ],
  },
  {
    id: 'PO-48224',
    supplier: 'Northlink',
    place: 'Dublin',
    arrives: 'Monday, 21 December',
    by: 'FC',
    lines: [['ssd', 20]],
  },
  {
    id: 'PO-48225',
    supplier: 'Hartmann',
    place: 'Cork',
    arrives: 'Tuesday, 22 December',
    by: 'TC',
    lines: [
      ['patch', 60],
      ['power', 10],
    ],
  },
  {
    id: 'PO-48226',
    supplier: 'Northlink',
    place: 'Limerick',
    arrives: 'Tuesday, 22 December',
    by: 'ML',
    lines: [
      ['dock', 4],
      ['power', 4],
    ],
  },
  {
    id: 'PO-48227',
    supplier: 'Hartmann',
    place: 'Cork',
    arrives: 'Wednesday, 23 December',
    by: 'TC',
    lines: [['rail', 40]],
  },
  {
    id: 'PO-48228',
    supplier: 'Northlink',
    place: 'Galway',
    arrives: 'Wednesday, 23 December',
    by: 'ML',
    lines: [['dock', 6]],
  },
  {
    id: 'PO-48229',
    supplier: 'Hartmann',
    place: 'Dublin',
    arrives: 'Monday, 28 December',
    by: 'FC',
    lines: [
      ['patch', 200],
      ['ssd', 10],
    ],
  },
];

type Answer = 'Approved' | 'Declined';

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const totalOf = ({ lines, supplier }: Order) =>
  deliveryCosts[supplier] +
  lines.reduce((sum, [part, pieces]) => sum + parts[part].price * pieces, 0);

type OrderHeaderProps = { id: string; place: number; onMove: (step: number) => void };

// The header is as tall as the close button, so the title, the arrows and the cross share a line.
const OrderHeader = ({ id, place, onMove }: OrderHeaderProps) => (
  <SheetHeader className="flex-row items-center gap-0 pt-2 pe-12">
    <SheetTitle className="me-auto">{id}</SheetTitle>
    <p
      aria-live="polite"
      className="me-1 text-muted-foreground text-sm tabular-nums max-[22.5rem]:sr-only"
    >
      <span className="sr-only">{id}, </span>
      {place} of {orders.length}
    </p>
    <Button
      aria-label="Previous order"
      disabled={place === 1}
      focusableWhenDisabled
      onClick={() => onMove(-1)}
      size="icon"
      variant="ghost"
    >
      <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
    </Button>
    <Button
      aria-label="Next order"
      disabled={place === orders.length}
      focusableWhenDisabled
      onClick={() => onMove(1)}
      size="icon"
      variant="ghost"
    >
      <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
    </Button>
    <Separator className="mx-1 my-auto h-4" orientation="vertical" />
  </SheetHeader>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex items-center justify-between gap-4">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="text-right font-medium">{children}</dd>
  </div>
);

const OrderFacts = ({ order, answer }: { order: Order; answer?: Answer }) => {
  const { name, color } = people[order.by];

  return (
    <dl className="flex flex-col gap-3 pb-4">
      <Fact name="Supplier">{order.supplier}</Fact>
      <Fact name="Goes to">{order.place}</Fact>
      <Fact name="Arrives">{order.arrives}</Fact>
      <Fact name="Asked by">
        <span className="flex items-center gap-2">
          <Avatar aria-hidden="true" className="-my-0.5 [--avatar-size:--spacing(5)]">
            <AvatarFallback className={`text-[.5625rem] ${color}`}>{order.by}</AvatarFallback>
          </Avatar>
          {name}
        </span>
      </Fact>
      <Fact name="State">
        <span aria-live="polite">
          {answer === undefined ? (
            'Waits for you'
          ) : (
            <Badge variant={answer === 'Approved' ? 'success' : 'secondary'}>{answer}</Badge>
          )}
        </span>
      </Fact>
    </dl>
  );
};

const OrderLines = ({ order }: { order: Order }) => (
  <ul className="border-t">
    {order.lines.map(([part, pieces]) => (
      <li className="flex items-center justify-between gap-4 border-b py-2.5" key={part}>
        <div className="min-w-0">
          <p className="font-medium leading-5">{parts[part].name}</p>
          <p className="text-muted-foreground text-xs leading-4 tabular-nums">
            {pieces} × €{parts[part].price.toFixed(2)}
          </p>
        </div>
        <p className="tabular-nums">{euros(parts[part].price * pieces)}</p>
      </li>
    ))}
  </ul>
);

const OrderSums = ({ order }: { order: Order }) => {
  const delivery = deliveryCosts[order.supplier];

  return (
    <dl className="flex flex-col gap-2.5 pt-4 tabular-nums">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">Delivery</dt>
        <dd>{delivery === 0 ? 'Free' : euros(delivery)}</dd>
      </div>
      <div className="flex justify-between gap-4 font-semibold text-base">
        <dt>Total</dt>
        <dd>{euros(totalOf(order))}</dd>
      </div>
    </dl>
  );
};

export function Sheet5() {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState(3);
  const [answers, setAnswers] = useState<Partial<Record<string, Answer>>>({});
  const order = orders.at(place - 1);
  if (order === undefined) return null;

  const answer = answers[order.id];
  const isLast = place === orders.length;
  const goOnLabel = isLast ? 'Close' : 'Next order';
  const say = (next?: Answer) => setAnswers({ ...answers, [order.id]: next });
  const goOn = () => (isLast ? setOpen(false) : setPlace(place + 1));

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger render={<Button variant="outline" />}>{order.id}</SheetTrigger>
      <SheetPopup>
        <OrderHeader id={order.id} onMove={(step) => setPlace(place + step)} place={place} />
        <SheetPanel className="text-sm leading-5">
          <OrderFacts answer={answer} order={order} />
          <OrderLines order={order} />
          <OrderSums order={order} />
        </SheetPanel>
        {/* The two buttons stay and only change their words, so the focus stays on them. */}
        <SheetFooter className="sm:*:flex-1">
          <Button onClick={() => say(answer ? undefined : 'Declined')} variant="outline">
            {answer ? 'Undo' : 'Say no'}
          </Button>
          <Button onClick={answer ? goOn : () => say('Approved')}>
            {answer ? goOnLabel : 'Approve'}
          </Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
