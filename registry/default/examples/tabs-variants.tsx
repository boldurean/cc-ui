import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const views = [
  { label: 'Details', text: 'Ordered on 2 December.', value: 'details' },
  { label: 'Parts', text: '12 parts, 3 still to come.', value: 'parts' },
  { label: 'History', text: 'Approved on 3 December.', value: 'history' },
];

const tabs = views.map(({ label, value }) => (
  <TabsTab key={value} value={value}>
    {label}
  </TabsTab>
));

const panels = views.map(({ text, value }) => (
  <TabsPanel key={value} value={value}>
    <p className="px-2.5 py-2 text-muted-foreground text-xs">{text}</p>
  </TabsPanel>
));

export const TabsVariants = () => (
  <div className="flex flex-wrap justify-center gap-10">
    <Tabs className="w-60" defaultValue="details">
      <TabsList>{tabs}</TabsList>
      {panels}
    </Tabs>
    <Tabs className="w-60" defaultValue="details">
      <div className="border-b">
        <TabsList variant="underline">{tabs}</TabsList>
      </div>
      {panels}
    </Tabs>
  </div>
);
