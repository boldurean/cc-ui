'use client';

import { EllipsisIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

type Rack = { id: string; free: number; used: boolean };

const unitsPerRack = 42;
const unitsPerServer = 2;

// Free units of every rack, from the back of the room to the door.
const rows = [
  { name: 'A', free: [4, 12, 0, 8, 22, 6, 2, 16] },
  { name: 'B', free: [10, 6, 18, 0, 14, 4, 8, 20] },
  { name: 'C', free: [2, 24, 6, 12, 0, 10, 16, 4] },
  { name: 'D', free: [8, 0, 14, 30, 6, 2, 12, 26] },
];

const firstRacks: Rack[] = rows.flatMap(({ name, free }) =>
  free.map((units, place) => ({ id: `${name}${place + 1}`, free: units, used: true }))
);

const stateOf = ({ free, used }: Rack) => (used ? `${free} units free` : 'Out of use');

// The walls and the door. The racks are buttons on top of it.
const Room = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 size-full fill-none stroke-foreground/24"
    viewBox="0 0 310 354"
  >
    <path
      d="M228 342H22a10 10 0 0 1-10-10V22a10 10 0 0 1 10-10h266a10 10 0 0 1 10 10v310a10 10 0 0 1-10 10h-8"
      strokeLinecap="round"
      strokeWidth="3"
    />
    <path d="M280 342v-52" strokeLinecap="round" strokeWidth="2" />
    <path d="M280 290a52 52 0 0 0-52 52" strokeDasharray="3 3" />
  </svg>
);

type ActionsProps = { rack: Rack; onChange: (rack: Rack) => void; onLook: () => void };

// One list for both menus: the items of a context menu are the items of a menu.
const RackActions = ({ rack, onChange, onLook }: ActionsProps) => (
  <>
    <ContextMenuGroup>
      <ContextMenuGroupLabel className="flex justify-between">
        <span>Rack {rack.id}</span>
        <span>{stateOf(rack)}</span>
      </ContextMenuGroupLabel>
      <ContextMenuItem onClick={onLook}>See what is inside</ContextMenuItem>
      {rack.used && rack.free >= unitsPerServer && (
        <ContextMenuItem onClick={() => onChange({ ...rack, free: rack.free - unitsPerServer })}>
          Place a server here
        </ContextMenuItem>
      )}
    </ContextMenuGroup>
    <ContextMenuSeparator />
    <ContextMenuItem onClick={() => onChange({ ...rack, used: !rack.used })}>
      {rack.used ? 'Take out of use' : 'Put back into use'}
    </ContextMenuItem>
  </>
);

const RackPlace = ({ isPicked, ...props }: ActionsProps & { isPicked: boolean }) => (
  <ContextMenu>
    <ContextMenuTrigger
      className="group flex flex-1 select-none border-t border-foreground/16 outline-none first:border-t-0 data-popup-open:bg-primary/8"
      render={<li />}
    >
      <button
        aria-label={`Rack ${props.rack.id}, ${stateOf(props.rack)}`}
        aria-pressed={isPicked}
        className="flex-1 font-semibold text-muted-foreground text-xs outline-none ring-primary ring-inset focus-visible:ring-2 aria-pressed:text-primary aria-pressed:ring-[1.5px] group-data-popup-open:text-primary group-data-popup-open:ring-[1.5px] data-out:bg-foreground/8 data-out:line-through"
        data-out={props.rack.used ? undefined : ''}
        onClick={props.onLook}
        type="button"
      >
        <span className="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 group-data-popup-open:opacity-100 in-aria-pressed:opacity-100 in-data-out:opacity-100">
          {props.rack.id}
        </span>
      </button>
    </ContextMenuTrigger>
    <ContextMenuPopup className="w-44">
      <RackActions {...props} />
    </ContextMenuPopup>
  </ContextMenu>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const PickedRack = ({ note, ...props }: ActionsProps & { note: string }) => (
  <div className="flex h-4 items-center justify-center gap-1 text-muted-foreground text-xs">
    <p aria-live="polite">
      Rack {props.rack.id}: {note}
    </p>
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={`Actions for rack ${props.rack.id}`} size="icon-xs" variant="ghost" />
        }
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-44">
        <RackActions {...props} />
      </MenuPopup>
    </Menu>
  </div>
);

export function ContextMenu11() {
  const [racks, setRacks] = useState(firstRacks);
  const [pickedId, setPickedId] = useState('C4');
  const [note, setNote] = useState('12 units free');
  const used = racks.filter((rack) => rack.used).length;
  const picked = racks.find(({ id }) => id === pickedId);

  const look = ({ id, free }: Rack) => {
    setPickedId(id);
    setNote(`${unitsPerRack - free} of ${unitsPerRack} units are taken`);
  };
  const change = (next: Rack) => {
    setRacks(racks.map((rack) => (rack.id === next.id ? next : rack)));
    setPickedId(next.id);
    setNote(stateOf(next).toLowerCase());
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Card>
        <CardHeader className="px-4 py-4">
          <CardTitle>Dublin, Hall 1</CardTitle>
          <CardAction className="text-muted-foreground text-sm tabular-nums">
            {used === racks.length ? `${used} racks` : `${used} of ${racks.length} racks`}
          </CardAction>
        </CardHeader>
        <CardPanel className="p-2 pt-0">
          <div className="relative aspect-[310/354] rounded-xl bg-muted text-muted-foreground text-xs">
            <Room />
            <div className="absolute inset-x-[9%] top-[7%] grid h-[65%] grid-cols-4 gap-x-[9%]">
              {rows.map(({ name }) => (
                <div className="flex flex-col gap-1.5" key={name}>
                  <p className="text-center leading-4">{name}</p>
                  <ul
                    aria-label={`Row ${name}`}
                    className="flex flex-1 flex-col overflow-hidden rounded-md border border-foreground/16 bg-background"
                  >
                    {racks
                      .filter(({ id }) => id.startsWith(name))
                      .map((rack) => (
                        <RackPlace
                          isPicked={rack.id === pickedId}
                          key={rack.id}
                          onChange={change}
                          onLook={() => look(rack)}
                          rack={rack}
                        />
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="absolute bottom-[9%] left-[9%] flex h-[10%] w-[37%] items-center justify-center rounded-md border border-foreground/16 bg-foreground/4">
              Cooling
            </p>
            <p className="absolute right-[28%] bottom-[6.5%]">Door</p>
          </div>
        </CardPanel>
      </Card>
      {picked && (
        <PickedRack note={note} onChange={change} onLook={() => look(picked)} rack={picked} />
      )}
    </div>
  );
}
