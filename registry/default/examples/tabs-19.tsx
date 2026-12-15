import { PlusIcon } from 'lucide-react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const states = [
  {
    count: 8,
    label: 'To approve',
    orders: [
      { amount: 1140, id: 'PO-48221', note: '12 docks for Dublin', when: 'Asked today' },
      { amount: 1050, id: 'PO-48219', note: '30 keyboards for Dublin', when: 'Asked today' },
      { amount: 180, id: 'PO-48216', note: '4 power strips for Cork', when: 'Asked Monday' },
    ],
    summary: 'Newest 3 of 8',
    value: 'approve',
  },
  {
    count: 3,
    label: 'On its way',
    orders: [
      { amount: 960, id: 'PO-48213', note: '240 patch cables for Dublin', when: 'Today' },
      { amount: 1000, id: 'PO-48207', note: '80 rail kits, 1U, for Cork', when: '17 December' },
      { amount: 390, id: 'PO-48198', note: '65 fiber cables for Cork', when: '18 December' },
    ],
    summary: '3 orders on their way',
    value: 'moving',
  },
  {
    count: 214,
    label: 'Delivered',
    orders: [
      { amount: 270, id: 'PO-48186', note: '90 network jacks for Dublin', when: '14 December' },
      { amount: 1900, id: 'PO-48179', note: '10 monitors for Cork', when: '11 December' },
      { amount: 750, id: 'PO-48172', note: '25 laptop bags for Dublin', when: '10 December' },
    ],
    summary: 'Last 3 of 214',
    value: 'delivered',
  },
];

type State = (typeof states)[number];

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const OrderRow = ({ amount, id, note, when }: State['orders'][number]) => (
  <li className="flex items-center gap-3 border-t px-4 py-2.5 text-sm first:border-t-0">
    <div className="min-w-0 flex-1">
      <p className="font-medium leading-5">{id}</p>
      <p className="text-muted-foreground text-xs leading-4">{note}</p>
      <p className="@sm:hidden text-muted-foreground text-xs leading-4">{when}</p>
    </div>
    <p className="@max-sm:hidden w-24 shrink-0 text-muted-foreground">{when}</p>
    <p className="w-14 shrink-0 text-right font-medium tabular-nums">{euros(amount)}</p>
  </li>
);

const OrdersPanel = ({ orders, summary, value }: State) => (
  <TabsPanel value={value}>
    <FramePanel className="overflow-hidden p-0">
      <ul>
        {orders.map((order) => (
          <OrderRow key={order.id} {...order} />
        ))}
      </ul>
    </FramePanel>
    <FrameFooter className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
      <p className="text-muted-foreground">{summary}</p>
      <p className="font-medium tabular-nums">
        {euros(orders.reduce((sum, { amount }) => sum + amount, 0))}
      </p>
    </FrameFooter>
  </TabsPanel>
);

export function Tabs19() {
  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between ps-4 pe-2 py-0">
        <FrameTitle>Orders</FrameTitle>
        <Button size="sm" variant="outline">
          <PlusIcon aria-hidden="true" />
          New order
        </Button>
      </FrameHeader>
      <Tabs defaultValue="moving">
        <TabsList aria-label="Orders by state" className="min-w-full">
          {states.map(({ count, label, value }) => (
            <TabsTab className="group" key={value} value={value}>
              {label}
              <Badge
                className="group-data-active:bg-cobalt-500/12 group-data-active:text-cobalt-700 dark:group-data-active:bg-cobalt-400/16 dark:group-data-active:text-cobalt-300"
                variant="secondary"
              >
                {count}
              </Badge>
            </TabsTab>
          ))}
        </TabsList>
        {states.map((state) => (
          <OrdersPanel key={state.value} {...state} />
        ))}
      </Tabs>
    </Frame>
  );
}
