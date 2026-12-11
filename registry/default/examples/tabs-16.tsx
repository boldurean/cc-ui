import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

// The panels share one grid cell. The old one slides out and the new one slides in from the
// side of the tab people picked. Reduced motion keeps only the fade.
const panelClassName =
  'col-start-1 row-start-1 flex items-center justify-center p-6 text-center text-muted-foreground text-sm transition-[opacity,translate] duration-[175ms,350ms] ease-[ease,cubic-bezier(0.22,1,0.36,1)] data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:data-starting-style:data-[activation-direction=left]:-translate-x-1/3 motion-safe:data-starting-style:data-[activation-direction=right]:translate-x-1/3 motion-safe:data-ending-style:data-[activation-direction=left]:translate-x-1/3 motion-safe:data-ending-style:data-[activation-direction=right]:-translate-x-1/3';

const sections = [
  { label: 'Orders', text: 'Three open orders, one waiting for approval.', value: 'orders' },
  { label: 'Deliveries', text: 'Two deliveries arrive this week.', value: 'deliveries' },
  { label: 'Billing', text: 'Invoices go to finance@example.com.', value: 'billing' },
];

export const Tabs16 = () => (
  <Tabs className="w-80 max-w-full" defaultValue="orders">
    <TabsList>
      {sections.map(({ label, value }) => (
        <TabsTab key={value} value={value}>
          {label}
        </TabsTab>
      ))}
    </TabsList>
    <div className="grid min-h-28 overflow-hidden rounded-xl border">
      {sections.map(({ text, value }) => (
        <TabsPanel className={panelClassName} key={value} value={value}>
          {text}
        </TabsPanel>
      ))}
    </div>
  </Tabs>
);
