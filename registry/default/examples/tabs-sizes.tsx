import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const sizes = ['sm', 'default', 'lg'] as const;

const views = [
  { label: 'Details', text: 'Ordered on 2 December.', value: 'details' },
  { label: 'Parts', text: '12 parts, 3 still to come.', value: 'parts' },
  { label: 'History', text: 'Approved on 3 December.', value: 'history' },
];

export const TabsSizes = () => (
  <div className="flex flex-col items-center gap-4">
    {sizes.map((size) => (
      <Tabs className="items-center" defaultValue="details" key={size}>
        <TabsList size={size}>
          {views.map(({ label, value }) => (
            <TabsTab key={value} value={value}>
              {label}
            </TabsTab>
          ))}
        </TabsList>
        {views.map(({ text, value }) => (
          <TabsPanel key={value} value={value}>
            <p className="p-2 text-center text-muted-foreground text-xs">{text}</p>
          </TabsPanel>
        ))}
      </Tabs>
    ))}
  </div>
);
