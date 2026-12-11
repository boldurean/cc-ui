import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

export const OrderTabs = () => (
  <Tabs defaultValue="details">
    <TabsList>
      <TabsTab value="details">Details</TabsTab>
      <TabsTab value="parts">Parts</TabsTab>
      <TabsTab value="history">History</TabsTab>
    </TabsList>
    <TabsPanel value="details">Ordered on 2 December by Facilities.</TabsPanel>
    <TabsPanel value="parts">12 parts, 3 still on back order.</TabsPanel>
    <TabsPanel value="history">Approved on 3 December.</TabsPanel>
  </Tabs>
);
