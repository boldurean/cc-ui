import { CheckIcon, ReceiptTextIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const facts = [
  { label: 'From', value: 'Hartmann' },
  { label: 'Ordered', value: '11 December' },
  { label: 'Ordered by', value: 'Fergal Coffey' },
  { label: 'Price', value: '€4.00 each' },
];

const stops = [
  { done: true, name: 'Packed', when: 'Yesterday, 16:20' },
  { done: true, name: 'Left Hartmann', when: 'Today, 9:12' },
  { done: false, name: 'Arrives in Dublin', when: 'Thursday, 10:00 to 12:00' },
];

const Order = () => (
  <dl className="flex h-full flex-col">
    {facts.map(({ label, value }) => (
      <div
        className="flex flex-1 items-center justify-between gap-4 border-t px-5 text-sm first:border-t-0"
        key={label}
      >
        <dt className="text-muted-foreground">{label}</dt>
        <dd className="font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

const StopMark = ({ done }: { done: boolean }) => (
  <span
    className={`flex size-5 shrink-0 items-center justify-center rounded-full ${done ? 'bg-foreground/10' : 'border border-foreground/24'}`}
  >
    {done && <CheckIcon aria-hidden="true" className="size-3" />}
    <span className="sr-only">{done ? 'Done' : 'Still to come'}</span>
  </span>
);

const Delivery = () => (
  <ol className="p-5">
    {stops.map(({ done, name, when }) => (
      <li
        className="relative flex h-15 gap-3 not-last:before:absolute not-last:before:top-6 not-last:before:bottom-1 not-last:before:left-2.5 not-last:before:w-px not-last:before:-translate-x-1/2 not-last:before:bg-border last:h-9"
        key={name}
      >
        <StopMark done={done} />
        <div>
          <p className="font-medium text-sm leading-5">{name}</p>
          <p className="text-muted-foreground text-xs leading-4">{when}</p>
        </div>
      </li>
    ))}
  </ol>
);

const Invoice = () => (
  <Empty className="h-full px-5 py-4 md:py-4">
    <EmptyHeader className="max-w-56">
      <EmptyMedia variant="icon">
        <ReceiptTextIcon aria-hidden="true" />
      </EmptyMedia>
      <EmptyTitle className="font-semibold text-base">No invoice yet</EmptyTitle>
      <EmptyDescription>Hartmann sends it after the delivery on Thursday.</EmptyDescription>
    </EmptyHeader>
  </Empty>
);

const views = [
  { label: 'Order', Panel: Order, value: 'order' },
  { label: 'Delivery', Panel: Delivery, value: 'delivery' },
  { label: 'Invoice', Panel: Invoice, value: 'invoice' },
];

export function Tabs27() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader className="pb-1.5">
        <CardTitle id="order-parts">PO-48213</CardTitle>
      </CardHeader>
      <Tabs className="gap-0" defaultValue="delivery">
        <div className="border-b px-2.5">
          <TabsList aria-labelledby="order-parts" variant="underline">
            {views.map(({ label, value }) => (
              <TabsTab key={value} value={value}>
                {label}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {views.map(({ Panel, value }) => (
          <TabsPanel className="h-50 flex-none" key={value} value={value}>
            <Panel />
          </TabsPanel>
        ))}
      </Tabs>
      <CardFooter className="py-3">
        <CardDescription>240 patch cables</CardDescription>
        <p className="pe-3 font-semibold text-sm tabular-nums">€960</p>
      </CardFooter>
    </Card>
  );
}
