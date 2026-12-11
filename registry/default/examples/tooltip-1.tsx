import { Button } from '@/registry/default/ui/button';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

export function Tooltip1() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
      <TooltipPopup>Helpful hint</TooltipPopup>
    </Tooltip>
  );
}
