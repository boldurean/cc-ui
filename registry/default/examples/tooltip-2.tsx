import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { Kbd } from '@/registry/default/ui/kbd';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const tools = [
  { id: 'bold', name: 'Bold', letter: 'B', icon: BoldIcon },
  { id: 'italic', name: 'Italic', letter: 'I', icon: ItalicIcon },
  { id: 'underline', name: 'Underline', letter: 'U', icon: UnderlineIcon },
];

export function Tooltip2() {
  return (
    <TooltipProvider>
      <ToggleGroup aria-label="Text style" defaultValue={['bold']} multiple>
        {tools.map(({ id, name, letter, icon: Icon }) => (
          <Tooltip key={id}>
            <TooltipTrigger
              render={
                <ToggleGroupItem
                  aria-keyshortcuts={`Meta+${letter}`}
                  aria-label={name}
                  value={id}
                />
              }
            >
              <Icon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipPopup>
              <span className="flex items-center gap-1.5">
                {name}
                <Kbd className="-me-1 h-4 min-w-4">⌘{letter}</Kbd>
              </span>
            </TooltipPopup>
          </Tooltip>
        ))}
      </ToggleGroup>
    </TooltipProvider>
  );
}
