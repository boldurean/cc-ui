'use client';

import { EllipsisIcon, EthernetPortIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

type Port = { id: number; traffic?: string; speed: string; isOn: boolean };

const speeds = ['1 Gbit', '10 Gbit'];

// A port without traffic has no cable in it.
const firstPorts: Port[] = [
  { id: 1, traffic: '84 Mbit in, 12 Mbit out', speed: '1 Gbit', isOn: true },
  { id: 2, traffic: '310 Mbit in, 45 Mbit out', speed: '1 Gbit', isOn: true },
  { id: 3, traffic: '22 Mbit in, 8 Mbit out', speed: '1 Gbit', isOn: true },
  { id: 4, speed: '1 Gbit', isOn: true },
  { id: 5, traffic: '620 Mbit in, 180 Mbit out', speed: '1 Gbit', isOn: true },
  { id: 6, traffic: '140 Mbit in, 60 Mbit out', speed: '1 Gbit', isOn: true },
  { id: 7, speed: '1 Gbit', isOn: true },
  { id: 8, traffic: '95 Mbit in, 30 Mbit out', speed: '1 Gbit', isOn: true },
];

const isInUse = ({ isOn, traffic }: Port) => isOn && traffic !== undefined;

const stateOf = (port: Port) => {
  if (!port.isOn) return 'disabled';
  return isInUse(port) ? `in use, ${port.speed}` : 'no cable';
};

type ActionsProps = { port: Port; onChange: (port: Port, note: string) => void };

const SpeedChoice = ({ port, onChange }: ActionsProps) => (
  <>
    <ContextMenuSeparator />
    <ContextMenuRadioGroup
      onValueChange={(speed: string) =>
        onChange({ ...port, speed }, `Port ${port.id} runs at ${speed}`)
      }
      value={port.speed}
    >
      <ContextMenuGroupLabel>Speed</ContextMenuGroupLabel>
      {speeds.map((speed) => (
        <ContextMenuRadioItem key={speed} value={speed}>
          {speed}
        </ContextMenuRadioItem>
      ))}
    </ContextMenuRadioGroup>
  </>
);

// One list for both menus: the items of a context menu are the items of a menu.
const PortActions = ({ port, onChange }: ActionsProps) => {
  const name = `Port ${port.id}`;
  const copy = () => {
    navigator.clipboard.writeText(`02:00:48:00:00:0${port.id}`);
    onChange(port, `The MAC address of port ${port.id} is copied`);
  };

  return (
    <>
      <ContextMenuGroup>
        <ContextMenuGroupLabel>{name}, Hall 1</ContextMenuGroupLabel>
        {isInUse(port) && (
          <ContextMenuItem onClick={() => onChange(port, `${name}: ${port.traffic}`)}>
            Show traffic
          </ContextMenuItem>
        )}
        <ContextMenuItem onClick={copy}>Copy MAC address</ContextMenuItem>
      </ContextMenuGroup>
      {port.isOn && <SpeedChoice onChange={onChange} port={port} />}
      <ContextMenuSeparator />
      <ContextMenuItem
        onClick={() =>
          onChange({ ...port, isOn: !port.isOn }, `${name} is ${port.isOn ? 'disabled' : 'on'}`)
        }
        variant={port.isOn ? 'destructive' : 'default'}
      >
        {port.isOn ? 'Disable port' : 'Enable port'}
      </ContextMenuItem>
    </>
  );
};

type PortPlaceProps = ActionsProps & { isPicked: boolean; onPick: () => void };

const PortPlace = ({ port, isPicked, onChange, onPick }: PortPlaceProps) => (
  // A right click picks the port too, so the menu and the line below speak of the same one.
  <ContextMenu onOpenChange={(open) => (open ? onPick() : undefined)}>
    <ContextMenuTrigger
      className="group flex select-none flex-col items-center gap-1.5 text-muted-foreground text-xs leading-4"
      render={<li />}
    >
      <span
        aria-hidden="true"
        className="group-has-aria-pressed:font-semibold group-has-aria-pressed:text-primary"
      >
        {port.id}
      </span>
      <button
        aria-label={`Port ${port.id}, ${stateOf(port)}`}
        aria-pressed={isPicked}
        className="flex h-8 w-full items-center justify-center rounded-lg border bg-background outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background aria-pressed:border-primary aria-pressed:bg-primary/8 aria-pressed:text-primary data-off:border-dashed"
        data-off={port.isOn ? undefined : ''}
        onClick={onPick}
        type="button"
      >
        <EthernetPortIcon aria-hidden="true" className="size-4 in-data-off:opacity-32" />
      </button>
      <span
        aria-hidden="true"
        className={`h-1 w-3 rounded-full ${isInUse(port) ? 'bg-success' : 'bg-foreground/12'}`}
      />
    </ContextMenuTrigger>
    <ContextMenuPopup className="w-44">
      <PortActions onChange={onChange} port={port} />
    </ContextMenuPopup>
  </ContextMenu>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const PickedPort = (props: ActionsProps) => (
  <div className="flex items-center gap-1">
    <p>
      Port {props.port.id}
      <span className="@max-sm:sr-only">, {stateOf(props.port)}</span>
    </p>
    <Menu>
      <MenuTrigger
        render={
          <Button aria-label={`Actions for port ${props.port.id}`} size="icon-sm" variant="ghost" />
        }
      >
        <EllipsisIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-44">
        <PortActions {...props} />
      </MenuPopup>
    </Menu>
  </div>
);

export function ContextMenu14() {
  const [ports, setPorts] = useState(firstPorts);
  const [pickedId, setPickedId] = useState(5);
  const [note, setNote] = useState('Right-click a port, or pick one and press ⋯');
  const picked = ports.find(({ id }) => id === pickedId);

  const change = (next: Port, words: string) => {
    setPorts(ports.map((port) => (port.id === next.id ? next : port)));
    setNote(words);
  };

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
          <FrameTitle>Core switch, 48 ports</FrameTitle>
          <p className="text-muted-foreground text-sm">SW-480</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <ul
            aria-label="Ports 1 to 8"
            className="grid @2xs:grid-cols-8 grid-cols-4 gap-2 @sm:gap-3 px-4 pt-4 pb-3.5"
          >
            {ports.map((port) => (
              <PortPlace
                isPicked={port.id === pickedId}
                key={port.id}
                onChange={change}
                onPick={() => setPickedId(port.id)}
                port={port}
              />
            ))}
          </ul>
          <div className="flex h-11 items-center justify-between gap-3 border-t ps-4 pe-2 text-muted-foreground text-sm tabular-nums">
            <p>
              {ports.filter(isInUse).length} of {ports.length} in use
            </p>
            {picked && <PickedPort onChange={change} port={picked} />}
          </div>
        </FramePanel>
      </Frame>
      <p
        aria-live="polite"
        className="text-center text-muted-foreground text-xs tabular-nums max-sm:min-h-8"
      >
        {note}
      </p>
    </div>
  );
}
