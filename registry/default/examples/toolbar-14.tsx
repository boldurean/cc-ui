'use client';

import { cn } from 'cn';
import { type LucideIcon, Redo2Icon, Undo2Icon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
} from '@/registry/default/ui/toolbar';
import {
  Tooltip,
  TooltipPopup,
  TooltipProvider,
  TooltipTrigger,
} from '@/registry/default/ui/tooltip';

type Change = { name: string; place: string; time: string };

// The newest change comes first, so an undo works from the top down.
const changes: Change[] = [
  { name: 'Rail kit added', place: 'Unit 12', time: '10:46' },
  { name: 'Firewall added', place: 'Unit 30', time: '10:42' },
  { name: 'GPU server moved', place: 'Unit 8 to unit 20', time: '10:38' },
  { name: 'Old switch taken out', place: 'Unit 41', time: '10:31' },
];

const countWords: Record<number, string> = { 0: 'No changes', 1: '1 change' };
const countChanges = (count: number) => countWords[count] ?? `${count} changes`;

type ToolProps = {
  name: string;
  Icon: LucideIcon;
  keys: string;
  shortcuts: string;
  disabled: boolean;
  onClick: () => void;
};

const Tool = ({ name, Icon, keys, shortcuts, ...props }: ToolProps) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <ToolbarButton
          aria-keyshortcuts={shortcuts}
          aria-label={name}
          render={<Button size="icon" variant="ghost" />}
          {...props}
        >
          <Icon aria-hidden="true" />
        </ToolbarButton>
      }
    />
    <TooltipPopup sideOffset={8}>
      <span className="flex items-center gap-2">
        {name}
        <Kbd>{keys}</Kbd>
      </span>
    </TooltipPopup>
  </Tooltip>
);

type HistoryToolsProps = { undone: number; onChange: (undone: number) => void };

const HistoryTools = ({ undone, onChange }: HistoryToolsProps) => {
  const undo = () => onChange(Math.min(changes.length, undone + 1));
  const redo = () => onChange(Math.max(0, undone - 1));

  const pressKeys = (event: KeyboardEvent) => {
    const { key, metaKey, ctrlKey, shiftKey } = event;
    if (key.toLowerCase() !== 'z' || !(metaKey || ctrlKey)) return;
    event.preventDefault();
    const act = shiftKey ? redo : undo;
    act();
  };

  return (
    <TooltipProvider>
      <Toolbar aria-label="Changes" className="w-fit shadow-lg/5" onKeyDown={pressKeys}>
        <ToolbarGroup>
          <Tool
            Icon={Undo2Icon}
            disabled={undone === changes.length}
            keys="⌘Z"
            name="Undo"
            onClick={undo}
            shortcuts="Meta+Z Control+Z"
          />
          <Tool
            Icon={Redo2Icon}
            disabled={undone === 0}
            keys="⇧⌘Z"
            name="Redo"
            onClick={redo}
            shortcuts="Meta+Shift+Z Control+Shift+Z"
          />
        </ToolbarGroup>
        <ToolbarSeparator />
        <p
          aria-live="polite"
          className="min-w-23 self-center px-2 font-medium text-sm tabular-nums"
        >
          {countChanges(changes.length - undone)}
        </p>
      </Toolbar>
    </TooltipProvider>
  );
};

type ChangeRowProps = { change: Change; undone: boolean };

const ChangeRow = ({ change: { name, place, time }, undone }: ChangeRowProps) => (
  <li className="flex items-center justify-between gap-4 border-t px-4 py-2.5 first:border-t-0">
    <div className={cn('min-w-0 transition-colors', undone && 'text-muted-foreground')}>
      <p className="font-medium text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{place}</p>
    </div>
    <p className="shrink-0 text-muted-foreground text-xs tabular-nums">
      {undone ? 'Undone' : time}
    </p>
  </li>
);

export function Toolbar14() {
  const [undone, setUndone] = useState(1);

  return (
    <div className="flex w-full max-w-82 flex-col gap-4">
      <HistoryTools onChange={setUndone} undone={undone} />
      <ul
        aria-label="Changes in the rack, newest first"
        className="rounded-2xl border bg-background shadow-xs/5"
      >
        {changes.map((change, index) => (
          <ChangeRow change={change} key={change.name} undone={index < undone} />
        ))}
      </ul>
    </div>
  );
}
