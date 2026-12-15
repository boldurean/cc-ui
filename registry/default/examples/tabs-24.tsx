'use client';

import { PlusIcon, XIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const states = {
  approve: { label: 'To approve', variant: 'warning' },
  moving: { label: 'On its way', variant: 'info' },
  packed: { label: 'Packed', variant: 'secondary' },
} as const;

type Order = {
  facts: { label: string; value: string }[];
  id: string;
  route: string;
  state: keyof typeof states;
  title: string;
};

const factsOf = (arrives: string, engineer: string, boxes: number, total: number) => [
  { label: 'Arrives', value: arrives },
  { label: 'Field engineer', value: engineer },
  { label: 'Boxes', value: String(boxes) },
  { label: 'Total', value: `€${total.toLocaleString('en')}` },
];

const orders: Order[] = [
  {
    facts: factsOf('Today, 14:00 – 16:00', 'Omar Haddad', 6, 960),
    id: 'PO-48213',
    route: 'From Hartmann to Dublin',
    state: 'moving',
    title: '240 patch cables',
  },
  {
    facts: factsOf('17 December, 9:00 – 11:00', 'Omar Haddad', 4, 1000),
    id: 'PO-48207',
    route: 'From Northlink to Cork',
    state: 'moving',
    title: '80 rail kits, 1U',
  },
  {
    facts: factsOf('21 December, 13:00 – 15:00', 'Omar Haddad', 3, 2340),
    id: 'PO-48190',
    route: 'From Northlink to Dublin',
    state: 'packed',
    title: '6 network switches',
  },
  {
    facts: factsOf('18 December, 9:00 – 11:00', 'Omar Haddad', 2, 390),
    id: 'PO-48198',
    route: 'From Hartmann to Cork',
    state: 'moving',
    title: '65 fiber cables',
  },
  {
    facts: factsOf('Not set yet', 'Nobody yet', 1, 1140),
    id: 'PO-48221',
    route: 'From Northlink to Dublin',
    state: 'approve',
    title: '12 docks',
  },
];

// The neighbor takes over when the open tab closes: the next one, or the one before the last.
const neighborOf = (ids: string[], id: string) => {
  const at = ids.indexOf(id);
  return ids.at(at + 1) ?? ids.at(at - 1) ?? id;
};

const focus = (tab: HTMLElement | null) => tab?.focus();

const closeKeys = ['Delete', 'Backspace'];

type OrderTabProps = { added: boolean; id: string; onClose?: () => void; tabId: string };

// The cross is for the pointer only, since a tab list may hold nothing but tabs. Keys use Delete,
// and screen readers find a close button in the panel.
const OrderTab = ({ added, id, onClose, tabId }: OrderTabProps) => (
  <div className="grid shrink-0 items-center">
    <TabsTab
      aria-keyshortcuts={onClose ? 'Delete' : undefined}
      className={`col-start-1 row-start-1 ${onClose ? 'pe-8' : ''}`}
      id={tabId}
      onKeyDown={({ key }) => (closeKeys.includes(key) ? onClose?.() : undefined)}
      ref={added ? focus : undefined}
      value={id}
    >
      {id}
    </TabsTab>
    {onClose ? (
      <Button
        aria-hidden="true"
        className="z-1 col-start-1 row-start-1 me-1 justify-self-end text-muted-foreground pointer-coarse:after:hidden"
        onClick={onClose}
        size="icon-xs"
        tabIndex={-1}
        variant="ghost"
      >
        <XIcon />
      </Button>
    ) : null}
  </div>
);

type OrderPanelProps = { onClose?: () => void; order: Order };

const OrderPanel = ({ onClose, order: { facts, id, route, state, title } }: OrderPanelProps) => (
  <TabsPanel value={id}>
    <FramePanel className="overflow-hidden p-0">
      <div className="flex items-center justify-between gap-4 p-4">
        <div className="min-w-0">
          <p className="font-semibold text-base leading-5">{title}</p>
          <p className="text-muted-foreground text-xs leading-4">{route}</p>
        </div>
        <Badge variant={states[state].variant}>{states[state].label}</Badge>
      </div>
      <dl>
        {facts.map(({ label, value }) => (
          <div
            className="flex items-center justify-between gap-4 border-t px-4 py-3.5 text-sm"
            key={label}
          >
            <dt className="shrink-0 text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {onClose ? (
        <button className="sr-only" onClick={onClose} tabIndex={-1} type="button">
          Close {id}
        </button>
      ) : null}
    </FramePanel>
  </TabsPanel>
);

export function Tabs24() {
  const scope = useId();
  const [ids, setIds] = useState(orders.slice(0, 3).map(({ id }) => id));
  const [active, setActive] = useState('PO-48213');
  const [added, setAdded] = useState('');
  const next = orders.find(({ id }) => !ids.includes(id));

  const open = (id: string) => {
    setIds([...ids, id]);
    setActive(id);
    setAdded(id);
  };
  const close = (id: string) => {
    const stays = active === id ? neighborOf(ids, id) : active;
    setIds(ids.filter((other) => other !== id));
    setActive(stays);
    focus(document.getElementById(`${scope}${stays}`));
  };
  const closerOf = (id: string) => (ids.length > 1 ? () => close(id) : undefined);

  return (
    <Frame className="w-full max-w-md">
      <Tabs className="gap-0" onValueChange={(id) => setActive(String(id))} value={active}>
        <FrameHeader className="h-11 flex-row items-center gap-1 px-1 py-0">
          <TabsList aria-label="Open orders" className="bg-transparent p-0" size="lg">
            {ids.map((id) => (
              <OrderTab
                added={id === added}
                id={id}
                key={id}
                onClose={closerOf(id)}
                tabId={`${scope}${id}`}
              />
            ))}
          </TabsList>
          <Button
            aria-label="Open another order"
            disabled={next === undefined}
            onClick={() => next && open(next.id)}
            size="icon-sm"
            variant="ghost"
          >
            <PlusIcon aria-hidden="true" />
          </Button>
        </FrameHeader>
        {orders
          .filter(({ id }) => ids.includes(id))
          .map((order) => (
            <OrderPanel key={order.id} onClose={closerOf(order.id)} order={order} />
          ))}
      </Tabs>
    </Frame>
  );
}
