import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const views = ['Details', 'Parts', 'Deliveries', 'Invoices', 'Returns', 'History'];

export const Tabs17 = () => (
  <Tabs className="w-72 max-w-full" defaultValue="Details">
    <TabsList>
      {views.map((view) => (
        <TabsTab key={view} value={view}>
          {view}
        </TabsTab>
      ))}
    </TabsList>
    {views.map((view) => (
      <TabsPanel key={view} value={view}>
        <p className="p-4 text-center text-muted-foreground text-xs">{view} of order PO-48213</p>
      </TabsPanel>
    ))}
  </Tabs>
);
