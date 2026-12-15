'use client';

import { useState } from 'react';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuLinkItem,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubPopup,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

type Order = { id: string; what: string; price: number; day: string };

const days = ['Thursday 17 December', 'Friday 18 December', 'Monday 21 December'];

const firstOrders: Order[] = [
  { id: 'PO-48221', what: '24 power cable sets', price: 300, day: 'Monday 21 December' },
  { id: 'PO-48213', what: '240 patch cables', price: 960, day: 'Thursday 17 December' },
  { id: 'PO-48207', what: '80 rail kits, 1U', price: 1000, day: 'Friday 18 December' },
  { id: 'PO-48198', what: '65 fiber cables', price: 390, day: 'Thursday 17 December' },
  { id: 'PO-48190', what: '48 rail kits, 2U', price: 240, day: 'Friday 18 December' },
  { id: 'PO-48186', what: '4 SSDs, 960 GB', price: 200, day: 'Thursday 17 December' },
];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

type OrderRowProps = {
  order: Order;
  onCancel: () => void;
  onCopy: () => void;
  onMove: (day: string) => void;
};

const OrderMenu = ({ order, onCancel, onCopy, onMove }: OrderRowProps) => (
  <ContextMenuPopup aria-label={`Actions for ${order.id}`}>
    <ContextMenuLinkItem href={`#${order.id}`}>Open</ContextMenuLinkItem>
    <ContextMenuItem onClick={onCopy}>Copy number</ContextMenuItem>
    <ContextMenuSub>
      <ContextMenuSubTrigger>Change date</ContextMenuSubTrigger>
      <ContextMenuSubPopup>
        <ContextMenuRadioGroup onValueChange={onMove} value={order.day}>
          {days.map((day) => (
            <ContextMenuRadioItem closeOnClick key={day} value={day}>
              {day}
            </ContextMenuRadioItem>
          ))}
        </ContextMenuRadioGroup>
      </ContextMenuSubPopup>
    </ContextMenuSub>
    <ContextMenuSeparator />
    <ContextMenuItem onClick={onCancel} variant="destructive">
      Cancel order
    </ContextMenuItem>
  </ContextMenuPopup>
);

const OrderRow = (props: OrderRowProps) => (
  <ContextMenu>
    <ContextMenuTrigger
      className="flex select-none items-center justify-between gap-4 border-t px-4 py-2.5 first:border-t-0 data-popup-open:bg-muted"
      render={<li />}
    >
      <div className="min-w-0">
        <p className="font-medium text-sm leading-5">
          <a
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            href={`#${props.order.id}`}
          >
            {props.order.id}
          </a>
        </p>
        <p className="truncate text-muted-foreground text-xs leading-4">{props.order.what}</p>
      </div>
      <p className="font-medium text-sm tabular-nums">{euros(props.order.price)}</p>
    </ContextMenuTrigger>
    <OrderMenu {...props} />
  </ContextMenu>
);

export function ContextMenu10() {
  const [orders, setOrders] = useState(firstOrders);
  const [note, setNote] = useState('Right-click or hold an order');
  const total = orders.reduce((sum, { price }) => sum + price, 0);

  const copy = (id: string) => {
    navigator.clipboard.writeText(id);
    setNote(`${id} is copied`);
  };
  const move = (id: string, day: string) => {
    setOrders(orders.map((order) => (order.id === id ? { ...order, day } : order)));
    setNote(`${id} comes on ${day}`);
  };
  const cancel = (id: string) => {
    setOrders(orders.filter((order) => order.id !== id));
    setNote(`${id} is canceled`);
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
          <FrameTitle>Open orders</FrameTitle>
          <p className="text-muted-foreground text-sm tabular-nums">{euros(total)}</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <ul>
            {orders.map((order) => (
              <OrderRow
                key={order.id}
                onCancel={() => cancel(order.id)}
                onCopy={() => copy(order.id)}
                onMove={(day) => move(order.id, day)}
                order={order}
              />
            ))}
          </ul>
          {orders.length === 0 && (
            <p className="px-4 py-8 text-center text-muted-foreground text-sm">No open orders</p>
          )}
        </FramePanel>
      </Frame>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs">
        {note}
      </p>
    </div>
  );
}
