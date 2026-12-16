import { PrinterIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function Tooltip1() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button aria-label="Print label" size="icon" variant="outline" />}>
        <PrinterIcon aria-hidden="true" />
      </TooltipTrigger>
      <TooltipPopup>Print label</TooltipPopup>
    </Tooltip>
  );
}
