'use client';

import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-react';
import { Kbd } from '@/registry/default/ui/kbd';
import { ToggleGroup, ToggleGroupItem } from '@/registry/default/ui/toggle-group';
import {
  Tooltip,
  TooltipCreateHandle,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

const tools = [
  { id: 'bold', name: 'Bold', letter: 'B', icon: BoldIcon },
  { id: 'italic', name: 'Italic', letter: 'I', icon: ItalicIcon },
  { id: 'underline', name: 'Underline', letter: 'U', icon: UnderlineIcon },
];

type Hint = Pick<(typeof tools)[number], 'name' | 'letter'>;

const tooltipHandle = TooltipCreateHandle<Hint>();

const HintText = ({ name, letter }: Hint) => (
  <span className="flex items-center gap-1.5">
    {name}
    <Kbd className="-me-1 h-4 min-w-4">⌘{letter}</Kbd>
  </span>
);

export function Tooltip3() {
  return (
    <TooltipProvider>
      <ToggleGroup aria-label="Text style" defaultValue={['bold']} multiple>
        {tools.map(({ id, name, letter, icon: Icon }) => (
          <TooltipTrigger
            className="after:absolute after:left-full after:h-full after:w-1"
            handle={tooltipHandle}
            key={id}
            payload={{ name, letter }}
            render={
              <ToggleGroupItem aria-keyshortcuts={`Meta+${letter}`} aria-label={name} value={id} />
            }
          >
            <Icon aria-hidden="true" />
          </TooltipTrigger>
        ))}
      </ToggleGroup>

      <Tooltip handle={tooltipHandle}>
        {({ payload }) => (
          <TooltipPopup>{payload !== undefined && <HintText {...payload} />}</TooltipPopup>
        )}
      </Tooltip>
    </TooltipProvider>
  );
}
