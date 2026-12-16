'use client';

import { ChevronRightIcon, PencilIcon } from 'lucide-react';
import { type MouseEvent, useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const startOrders = [
  {
    id: 'PO-48211',
    what: '60 SSDs from Northlink',
    state: 'Late',
    facts: { Ordered: '2 December', 'Was due': '11 December' },
    dateName: 'New date',
    date: '17 December',
    part: 'SSD, 960 GB',
    pieces: 60,
    price: 50,
  },
  {
    id: 'PO-48207',
    what: '80 rail kits from Hartmann',
    state: 'On its way',
    facts: { Ordered: '4 December', Site: 'Cork' },
    dateName: 'Due',
    date: '17 December',
    part: 'Rail kit, 1U',
    pieces: 80,
    price: 12.5,
  },
  {
    id: 'PO-48198',
    what: '65 fiber cables from Hartmann',
    state: 'On its way',
    facts: { Ordered: '7 December', Site: 'Cork' },
    dateName: 'Due',
    date: '18 December',
    part: 'Fiber cable, 3 m',
    pieces: 65,
    price: 6,
  },
];

const dates = ['17 December', '18 December', '21 December'];

type Order = (typeof startOrders)[number];
type View = { page: 'orders' | 'order' | 'edit'; id: string };

const tones: Record<string, 'error' | 'info'> = { Late: 'error', 'On its way': 'info' };

const State = ({ className, state }: { className?: string; state: string }) => (
  <Badge className={className} variant={tones[state]}>
    {state}
  </Badge>
);

type StepLinkProps = { children: string; onGo: () => void };

const StepLink = ({ children, onGo }: StepLinkProps) => (
  <BreadcrumbLink
    href={`#${children}`}
    onClick={(event: MouseEvent) => {
      event.preventDefault();
      onGo();
    }}
  >
    {children}
  </BreadcrumbLink>
);

type PageProps = { order: Order; page: View['page']; onGo: (page: View['page']) => void };

// The badge stands next to the number, outside of BreadcrumbPage, so the name stays the name.
const OrderSteps = ({ order, page, onGo }: PageProps) => (
  <>
    <BreadcrumbItem>
      <StepLink onGo={() => onGo('orders')}>Orders</StepLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    {page === 'order' ? (
      <BreadcrumbItem>
        <BreadcrumbPage>{order.id}</BreadcrumbPage>
        <State className="ms-0.5 @max-xs:hidden" state={order.state} />
      </BreadcrumbItem>
    ) : (
      <>
        <BreadcrumbItem>
          <StepLink onGo={() => onGo('order')}>{order.id}</StepLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Edit</BreadcrumbPage>
        </BreadcrumbItem>
      </>
    )}
  </>
);

const Trail = (props: PageProps) => (
  <Breadcrumb>
    <BreadcrumbList>
      {props.page === 'orders' ? (
        <BreadcrumbItem>
          <BreadcrumbPage>Orders</BreadcrumbPage>
        </BreadcrumbItem>
      ) : (
        <OrderSteps {...props} />
      )}
    </BreadcrumbList>
  </Breadcrumb>
);

const OrderFacts = ({ order }: { order: Order }) => (
  <dl className="mt-5 grid grid-cols-3 gap-4 text-sm leading-5 @max-xs:grid-cols-1 @max-xs:gap-1.5">
    {Object.entries({ ...order.facts, [order.dateName]: order.date }).map(([name, value]) => (
      <div className="@max-xs:flex @max-xs:justify-between" key={name}>
        <dt className="text-muted-foreground text-xs @max-xs:text-sm">{name}</dt>
        <dd className="font-medium">{value}</dd>
      </div>
    ))}
  </dl>
);

const OrderSum = ({ order: { part, pieces, price } }: { order: Order }) => (
  <dl className="text-sm leading-5">
    {Object.entries({
      Part: part,
      Price: `${pieces} × €${price.toFixed(2)}`,
      Total: `€${(pieces * price).toLocaleString('en')}`,
    }).map(([name, value]) => (
      <div
        className="flex justify-between gap-4 border-t px-5 py-3 first:border-t-0 @max-xs:px-4"
        key={name}
      >
        <dt className="text-muted-foreground">{name}</dt>
        <dd className="font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

type RowsProps = { orders: Order[]; onOpen: (id: string) => void };

const OrderRows = ({ orders, onOpen }: RowsProps) => (
  <ul>
    {orders.map(({ id, what, state }) => (
      <li className="border-t first:border-t-0" key={id}>
        <button
          className="flex min-h-16 w-full cursor-pointer items-center gap-3 px-5 py-2 text-start outline-none hover:bg-accent focus-visible:bg-accent @max-xs:px-4"
          onClick={() => onOpen(id)}
          type="button"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-medium text-sm leading-5">{id}</span>
            <span className="block text-muted-foreground text-xs leading-4">{what}</span>
          </span>
          <State state={state} />
          <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 opacity-80" />
        </button>
      </li>
    ))}
  </ul>
);

type EditProps = { order: Order; onCancel: () => void; onSave: (date: string) => void };

const EditDate = ({ order, onCancel, onSave }: EditProps) => {
  const [date, setDate] = useState(order.date);

  return (
    <div className="p-5 @max-xs:p-4">
      <Fieldset className="min-w-0">
        <FieldsetLegend className="pb-3 text-sm leading-5">
          When should the order arrive?
        </FieldsetLegend>
        <RadioGroup
          className="gap-2.5"
          onValueChange={(value) => setDate(String(value))}
          value={date}
        >
          {dates.map((day) => (
            <Label className="font-normal" key={day}>
              <Radio value={day} />
              {day}
            </Label>
          ))}
        </RadioGroup>
      </Fieldset>
      <div className="mt-4 flex justify-end gap-2">
        <Button onClick={onCancel} variant="ghost">
          Cancel
        </Button>
        <Button onClick={() => onSave(date)}>Save date</Button>
      </div>
    </div>
  );
};

export function Breadcrumb10() {
  const [orders, setOrders] = useState(startOrders);
  const [{ page, id }, setView] = useState<View>({ page: 'order', id: 'PO-48211' });
  const title = useRef<HTMLParagraphElement>(null);
  const order = orders.find((one) => one.id === id);
  if (!order) return null;

  const words = {
    orders: { title: 'Orders', note: `${orders.length} open orders` },
    order: { title: order.id, note: order.what },
    edit: { title: 'Edit', note: `${order.id}, ${order.what}` },
  }[page];

  // The pressed link is gone on the next page, so the focus moves to the title.
  const show = (view: View) => {
    setView(view);
    title.current?.focus({ preventScroll: true });
  };

  const save = (date: string) => {
    setOrders(orders.map((one) => (one.id === id ? { ...one, date } : one)));
    show({ page: 'order', id });
  };

  return (
    <div className="@container flex min-h-84 w-full max-w-md flex-col overflow-hidden rounded-2xl border bg-background">
      <div className="border-b p-5 @max-xs:p-4">
        <Trail onGo={(next) => show({ page: next, id })} order={order} page={page} />
        <div className="mt-4 flex items-center justify-between gap-4 @max-xs:items-start">
          <div className="min-w-0">
            <p
              className="font-bold font-heading text-xl leading-7 outline-none"
              ref={title}
              tabIndex={-1}
            >
              {words.title}
            </p>
            <p className="text-muted-foreground text-sm">{words.note}</p>
            {page === 'order' && <State className="mt-1.5 @xs:hidden" state={order.state} />}
          </div>
          {page === 'order' && (
            <Button onClick={() => show({ page: 'edit', id })} variant="outline">
              <PencilIcon aria-hidden="true" />
              Edit
            </Button>
          )}
        </div>
        {page === 'order' && <OrderFacts order={order} />}
      </div>
      <div className="flex-1 bg-muted/72">
        {page === 'orders' && (
          <OrderRows onOpen={(next) => show({ page: 'order', id: next })} orders={orders} />
        )}
        {page === 'order' && <OrderSum order={order} />}
        {page === 'edit' && (
          <EditDate onCancel={() => show({ page: 'order', id })} onSave={save} order={order} />
        )}
      </div>
    </div>
  );
}
