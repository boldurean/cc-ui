'use client';

import { cn } from 'cn';
import { EllipsisIcon, Undo2Icon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';
import { Toolbar, ToolbarButton } from '@/registry/default/ui/toolbar';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

type Rack = { id: string; place: string; free: string };
type Hall = { saved: Rack[]; plan: Rack[]; message: string };
type Change = { place: string; words: string };

const places = {
  A: ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'],
  B: ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'],
};

const rackAt = (place: string, free: string): Rack => ({ id: place, place, free });
const newRack = (place: string): Rack => ({ id: `new ${place}`, place, free: '42 U free' });

const savedRacks = [
  rackAt('A1', '4 U free'),
  rackAt('A2', '10 U free'),
  rackAt('A4', '2 U free'),
  rackAt('A5', '18 U free'),
  rackAt('A6', 'Full'),
  rackAt('A7', '6 U free'),
  rackAt('A8', '30 U free'),
  rackAt('B1', '12 U free'),
  rackAt('B2', '9 U free'),
  rackAt('B3', 'Full'),
  rackAt('B4', '3 U free'),
  rackAt('B5', '11 U free'),
  rackAt('B6', '15 U free'),
  rackAt('B8', '7 U free'),
];

const firstPlan = [
  ...savedRacks
    .filter(({ id }) => id !== 'A8')
    .map((rack) => (rack.id === 'B5' ? { ...rack, place: 'B7' } : rack)),
  newRack('A3'),
];

const hint = 'Press a place to add a rack or take one out';

const inPlace = (racks: Rack[], place: string) => racks.find((rack) => rack.place === place);
const withId = (racks: Rack[], id?: string) => racks.find((rack) => rack.id === id);

// A press takes a rack out, brings back the one that was there, or adds a new one.
const pressPlace = ({ saved, plan }: Hall, place: string) => {
  if (inPlace(plan, place)) return plan.filter((rack) => rack.place !== place);
  const before = inPlace(saved, place);
  return [...plan.filter(({ id }) => id !== before?.id), before ?? newRack(place)];
};

const readPlace = ({ saved, plan }: Hall, place: string) => {
  const before = inPlace(saved, place);
  const now = inPlace(plan, place);
  const action = now ? 'take out' : 'put back';
  if (now && now.id === before?.id) return { look: 'same', note: now.free, action } as const;
  if (now) {
    const from = withId(saved, now.id);
    return { look: 'changed', note: from ? `From ${from.place}` : 'New', action } as const;
  }
  if (!before) return { look: 'empty', note: 'Empty', action: 'add a rack' } as const;
  const to = withId(plan, before.id);
  return { look: 'empty', note: to ? `To ${to.place}` : 'Taken out', action } as const;
};

const listChanges = ({ saved, plan }: Hall): Change[] => [
  ...plan
    .filter(({ id }) => !withId(saved, id))
    .map(({ place }) => ({ place, words: `Rack ${place} added` })),
  ...saved
    .filter(({ id, place }) => withId(plan, id)?.place !== place)
    .map(({ id, place }) => {
      const to = withId(plan, id);
      return { place, words: `Rack ${place} ${to ? `moved to ${to.place}` : 'taken out'}` };
    }),
];

const countChanges = (count: number) => (count === 1 ? '1 change' : `${count} changes`);

const looks = {
  same: 'bg-muted/72 hover:bg-accent',
  changed: 'border-primary bg-primary/8 text-primary hover:bg-primary/12',
  empty: 'border-input border-dashed text-muted-foreground hover:bg-muted/72',
};

type PlaceProps = { hall: Hall; place: string; onPress: () => void };

const Place = ({ hall, place, onPress }: PlaceProps) => {
  const { look, note, action } = readPlace(hall, place);
  return (
    <li>
      <button
        className={cn(
          'flex h-17 w-full cursor-pointer flex-col justify-between rounded-lg border p-2 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring @max-xs:p-1.5',
          looks[look]
        )}
        onClick={onPress}
        type="button"
      >
        <span className="font-semibold text-sm leading-4.5">{place}</span>
        <span className={cn('text-xs leading-4', look === 'same' && 'text-muted-foreground')}>
          {note}
          <span className="sr-only">, {action}</span>
        </span>
      </button>
    </li>
  );
};

type RowProps = { row: keyof typeof places; hall: Hall; onPress: (place: string) => void };

const Row = ({ row, hall, onPress }: RowProps) => (
  <ul aria-label={`Row ${row}`} className="grid grid-cols-8 gap-1.5 @max-xl:grid-cols-4">
    {places[row].map((place) => (
      <Place hall={hall} key={place} onPress={() => onPress(place)} place={place} />
    ))}
  </ul>
);

type ChangesProps = { changes: Change[]; onUndo: (place: string) => void };

const UndoItems = ({ changes, onUndo }: ChangesProps) => (
  <MenuGroup>
    <MenuGroupLabel>Press one to undo it</MenuGroupLabel>
    {changes.map(({ place, words }) => (
      <MenuItem key={place} onClick={() => onUndo(place)}>
        <Undo2Icon aria-hidden="true" />
        {words}
      </MenuItem>
    ))}
  </MenuGroup>
);

type BarProps = ChangesProps & { onUndoAll: () => void; onSave: () => void };

const ChangesMenu = (props: ChangesProps) => (
  <Menu>
    <ToolbarButton
      className="@max-lg:hidden"
      render={<MenuTrigger render={<Button variant="outline" />} />}
    >
      See changes
    </ToolbarButton>
    <MenuPopup align="end" side="top">
      <UndoItems {...props} />
    </MenuPopup>
  </Menu>
);

// On a narrow card the changes and Undo all wait here.
const MoreMenu = ({ onUndoAll, ...props }: Omit<BarProps, 'onSave'>) => (
  <Menu>
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarButton
            aria-label="More"
            className="@lg:hidden"
            render={<MenuTrigger render={<Button size="icon" variant="ghost" />} />}
          >
            <EllipsisIcon aria-hidden="true" />
          </ToolbarButton>
        }
      />
      <TooltipPopup sideOffset={8}>More</TooltipPopup>
    </Tooltip>
    <MenuPopup align="end" side="top">
      <UndoItems {...props} />
      <MenuSeparator />
      <MenuItem onClick={onUndoAll}>
        <Undo2Icon aria-hidden="true" />
        Undo all
      </MenuItem>
    </MenuPopup>
  </Menu>
);

const ChangesBar = ({ onSave, ...props }: BarProps) => (
  <Toolbar aria-label="Changes" className="w-full max-w-120 bg-muted/72 shadow-lg/5">
    <p aria-live="polite" className="flex-1 self-center ps-3 font-medium text-sm tabular-nums">
      {countChanges(props.changes.length)}
      <span className="@max-lg:sr-only">, not saved</span>
    </p>
    <ToolbarButton
      className="@max-lg:hidden"
      onClick={props.onUndoAll}
      render={<Button variant="ghost" />}
    >
      Undo all
    </ToolbarButton>
    <ChangesMenu changes={props.changes} onUndo={props.onUndo} />
    <MoreMenu {...props} />
    <ToolbarButton onClick={onSave} render={<Button />}>
      Save
    </ToolbarButton>
  </Toolbar>
);

export function Toolbar15() {
  const [hall, setHall] = useState<Hall>({ saved: savedRacks, plan: firstPlan, message: hint });
  const racks = useRef<HTMLDivElement>(null);
  const changes = listChanges(hall);

  const withPress = (place: string) => ({
    ...hall,
    plan: pressPlace(hall, place),
    message: hint,
  });
  const press = (place: string) => setHall(withPress(place));

  // The bar can go away with its button, so the focus moves to the racks.
  const leaveBar = (next: Hall) => {
    setHall(next);
    racks.current?.focus();
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Hall 1, Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {hall.plan.length} racks
        </p>
      </FrameHeader>
      <FramePanel className="p-4 @max-lg:p-2">
        <div className="flex flex-col gap-2 outline-none" ref={racks} tabIndex={-1}>
          <Row hall={hall} onPress={press} row="A" />
          <p className="py-1 text-center text-muted-foreground text-xs leading-4">Cold aisle</p>
          <Row hall={hall} onPress={press} row="B" />
        </div>
        <div className="flex h-18 items-end justify-center">
          {changes.length > 0 ? (
            <ChangesBar
              changes={changes}
              onSave={() =>
                leaveBar({
                  saved: hall.plan,
                  plan: hall.plan,
                  message: `${countChanges(changes.length)} saved`,
                })
              }
              onUndo={(place) => leaveBar(withPress(place))}
              onUndoAll={() => leaveBar({ ...hall, plan: hall.saved, message: hint })}
            />
          ) : (
            <output className="self-center text-center text-muted-foreground text-sm">
              {hall.message}
            </output>
          )}
        </div>
      </FramePanel>
    </Frame>
  );
}
