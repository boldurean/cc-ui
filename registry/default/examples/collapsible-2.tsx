import { ChevronDownIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

// The closed panel stays in the page, so find in page reaches its text and opens it.
export const Collapsible2 = () => (
  <Collapsible>
    <CollapsibleTrigger className="inline-flex items-center gap-2 font-medium text-sm data-panel-open:[&_svg]:rotate-180">
      Show shipping details
      <ChevronDownIcon className="size-4" />
    </CollapsibleTrigger>
    <CollapsiblePanel hiddenUntilFound>
      <p className="max-w-xs py-2 text-muted-foreground text-sm">
        Parcels ship in three to five working days. Orders of more than 40 items go on a pallet and
        need someone to sign for them.
      </p>
    </CollapsiblePanel>
  </Collapsible>
);
