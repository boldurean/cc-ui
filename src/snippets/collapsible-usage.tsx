import { ChevronDownIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';

export const DeliveryNotes = () => (
  <Collapsible>
    <CollapsibleTrigger className="inline-flex items-center gap-2 text-sm font-medium data-panel-open:[&_svg]:rotate-180">
      Show delivery notes
      <ChevronDownIcon className="size-4" />
    </CollapsibleTrigger>
    <CollapsiblePanel>
      <p className="pt-2 text-sm text-muted-foreground">Leave the boxes at reception.</p>
    </CollapsiblePanel>
  </Collapsible>
);
