import { Button } from '@/registry/default/ui/button';
import {
  Command,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from '@/registry/default/ui/command';

type Page = { value: string; label: string };

const pages: Page[] = [
  { value: 'orders', label: 'Orders' },
  { value: 'parts', label: 'Parts' },
  { value: 'customers', label: 'Customers' },
];

export const GoTo = () => (
  <CommandDialog>
    <CommandDialogTrigger render={<Button variant="outline" />}>Go to…</CommandDialogTrigger>
    <CommandDialogPopup>
      <Command items={pages}>
        <CommandInput placeholder="Search pages…" />
        <CommandPanel>
          <CommandEmpty>No pages found.</CommandEmpty>
          <CommandList>
            {(page: Page) => (
              <CommandItem key={page.value} value={page.value}>
                {page.label}
              </CommandItem>
            )}
          </CommandList>
        </CommandPanel>
      </Command>
    </CommandDialogPopup>
  </CommandDialog>
);
