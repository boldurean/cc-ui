'use client';

import { EllipsisIcon } from 'lucide-react';
import { type KeyboardEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

type Part = { id: string; name: string; onHand: number; price: string; last: string };

const firstParts: Part[] = [
  {
    id: 'PC-204',
    name: 'Patch cable, 3 m',
    onHand: 340,
    price: '€4.00',
    last: '60 taken on 14 December',
  },
  {
    id: 'FC-210',
    name: 'Fiber cable, 3 m',
    onHand: 96,
    price: '€6.00',
    last: '24 taken on 11 December',
  },
  {
    id: 'RK-220',
    name: 'Rail kit, 2U',
    onHand: 12,
    price: '€5.00',
    last: '8 taken on 10 December',
  },
  {
    id: 'SD-018',
    name: 'SSD, 960 GB',
    onHand: 18,
    price: '€50.00',
    last: '10 added on 9 December',
  },
  {
    id: 'PW-112',
    name: 'Power cable set',
    onHand: 40,
    price: '€12.50',
    last: '20 added on 7 December',
  },
];

const step = 100;

type Act = 'add' | 'copy' | 'history' | 'zero';
type ActionsProps = { part: Part; onAct: (act: Act) => void };

// One list for both menus: the items of a context menu are the items of a menu.
const CellActions = ({ part, onAct }: ActionsProps) => (
  <>
    <ContextMenuItem onClick={() => onAct('add')}>Add {step}</ContextMenuItem>
    <ContextMenuItem onClick={() => onAct('copy')}>
      Copy value
      <ContextMenuShortcut>⌘C</ContextMenuShortcut>
    </ContextMenuItem>
    <ContextMenuItem onClick={() => onAct('history')}>Show history</ContextMenuItem>
    {part.onHand > 0 && (
      <>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={() => onAct('zero')}>Set to zero</ContextMenuItem>
      </>
    )}
  </>
);

type PartRowProps = ActionsProps & { isPicked: boolean; onPick: () => void };

const PartRow = ({ part, isPicked, onAct, onPick }: PartRowProps) => {
  const press = (event: KeyboardEvent) => {
    if (event.key !== 'c' || !(event.metaKey || event.ctrlKey)) return;
    event.preventDefault();
    onAct('copy');
  };

  return (
    <TableRow>
      <TableCell className="whitespace-normal">
        <p className="font-medium leading-5">{part.name}</p>
        <p className="text-muted-foreground text-xs leading-4">{part.id}</p>
      </TableCell>
      {/* A right click picks the cell too, so the menu and the footer speak of the same one. */}
      <ContextMenu onOpenChange={(open) => (open ? onPick() : undefined)}>
        <ContextMenuTrigger className="select-none py-0 pe-0 text-right" render={<TableCell />}>
          <button
            aria-label={`${part.name}, ${part.onHand} on hand`}
            aria-pressed={isPicked}
            className="h-7 min-w-15 rounded-lg border border-transparent px-2.25 text-right outline-none hover:border-input focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background aria-pressed:border-primary aria-pressed:bg-primary/4"
            onClick={onPick}
            onKeyDown={press}
            type="button"
          >
            {part.onHand}
          </button>
        </ContextMenuTrigger>
        <ContextMenuPopup aria-label={`Actions for ${part.name}`} className="w-40">
          <CellActions onAct={onAct} part={part} />
        </ContextMenuPopup>
      </ContextMenu>
      <TableCell className="@max-2xs:hidden text-right text-muted-foreground">
        {part.price}
      </TableCell>
    </TableRow>
  );
};

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const PickedCell = ({ part, onAct }: ActionsProps) => (
  <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
    <p className="text-muted-foreground text-sm tabular-nums">
      {part.name}: {part.onHand}
    </p>
    <Menu>
      <MenuTrigger
        render={<Button aria-label={`Actions for ${part.name}`} size="icon-sm" variant="ghost" />}
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-40">
        <CellActions onAct={onAct} part={part} />
      </MenuPopup>
    </Menu>
  </FrameFooter>
);

const notes: Record<Act, (part: Part) => string> = {
  add: ({ name }) => `${step} added to ${name}`,
  copy: ({ onHand }) => `${onHand} is copied`,
  history: ({ name, last }) => `${name}: ${last}`,
  zero: ({ name, onHand }) => `${name} went from ${onHand} to 0`,
};

const changes: Partial<Record<Act, (part: Part) => Part>> = {
  add: (part) => ({ ...part, onHand: part.onHand + step, last: `${step} added today` }),
  zero: (part) => ({ ...part, onHand: 0, last: 'set to zero today' }),
};

export function ContextMenu15() {
  const [parts, setParts] = useState(firstParts);
  const [pickedId, setPickedId] = useState('PC-204');
  const [note, setNote] = useState('Right-click a number, or pick one and press ⋯');
  const picked = parts.find(({ id }) => id === pickedId);

  const act = (part: Part, what: Act) => {
    const next = changes[what]?.(part) ?? part;
    setParts(parts.map((other) => (other.id === part.id ? next : other)));
    setNote(notes[what](part));
    if (what === 'copy') navigator.clipboard.writeText(String(part.onHand));
  };

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
          <FrameTitle>Stock, Leeds</FrameTitle>
          <p className="text-muted-foreground text-sm">{parts.length} parts</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <Table aria-label="Stock in Leeds">
            <TableHeader>
              <TableRow>
                <TableHead>Part</TableHead>
                <TableHead className="text-right">On hand</TableHead>
                <TableHead className="@max-2xs:hidden text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {parts.map((part) => (
                <PartRow
                  isPicked={part.id === pickedId}
                  key={part.id}
                  onAct={(what) => act(part, what)}
                  onPick={() => setPickedId(part.id)}
                  part={part}
                />
              ))}
            </TableBody>
          </Table>
        </FramePanel>
        {picked && <PickedCell onAct={(what) => act(picked, what)} part={picked} />}
      </Frame>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
    </div>
  );
}
