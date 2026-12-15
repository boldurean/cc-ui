import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const spans = [
  { label: 'Day', text: '1 delivery, today at 14:00', value: 'day' },
  { label: 'Week', text: '3 deliveries, the last on Friday', value: 'week' },
  { label: 'Month', text: '9 deliveries, 6 are already here', value: 'month' },
];

const views = [
  { label: 'Details', text: 'Patch cable, 3 m, on shelf B4', value: 'details' },
  { label: 'Stock', text: '340 in Dublin, 96 in Cork', value: 'stock' },
  { label: 'Orders', text: '240 more come with PO-48213', value: 'orders' },
];

type View = (typeof views)[number];

const Panels = ({ items }: { items: View[] }) =>
  items.map(({ text, value }) => (
    <TabsPanel key={value} value={value}>
      <p className="text-center text-muted-foreground text-sm">{text}</p>
    </TabsPanel>
  ));

const TabItems = ({ items }: { items: View[] }) =>
  items.map(({ label, value }) => (
    <TabsTab key={value} value={value}>
      {label}
    </TabsTab>
  ));

export function Tabs18() {
  return (
    <div className="flex w-full max-w-82 flex-col gap-8">
      <Tabs className="items-center gap-3" defaultValue="day">
        <TabsList aria-label="Deliveries">
          <TabItems items={spans} />
        </TabsList>
        <Panels items={spans} />
      </Tabs>
      <Tabs className="items-center gap-3" defaultValue="details">
        <div className="max-w-full border-b">
          <TabsList aria-label="Patch cable" variant="underline">
            <TabItems items={views} />
          </TabsList>
        </div>
        <Panels items={views} />
      </Tabs>
    </div>
  );
}
