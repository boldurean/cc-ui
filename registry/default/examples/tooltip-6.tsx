import { RefreshCwIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function Tooltip6() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="Load again" size="icon" variant="outline" />}>
        <RefreshCwIcon aria-hidden="true" />
      </TooltipTrigger>
      <TooltipPopup>Load again</TooltipPopup>
    </Tooltip>
  );
}
