import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

export function ToggleGroup9() {
  return (
    <TooltipProvider>
      <ToggleGroup aria-label="Text style" defaultValue={['bold']} multiple>
        <Tooltip>
          <TooltipTrigger render={<ToggleGroupItem aria-label="Bold" value="bold" />}>
            <BoldIcon />
          </TooltipTrigger>
          <TooltipPopup>Bold</TooltipPopup>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<ToggleGroupItem aria-label="Italic" value="italic" />}>
            <ItalicIcon />
          </TooltipTrigger>
          <TooltipPopup>Italic</TooltipPopup>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<ToggleGroupItem aria-label="Underline" value="underline" />}>
            <UnderlineIcon />
          </TooltipTrigger>
          <TooltipPopup>Underline</TooltipPopup>
        </Tooltip>
      </ToggleGroup>
    </TooltipProvider>
  );
}
