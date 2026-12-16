'use client';

import { cn } from 'cn';
import { EllipsisIcon, ServerIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuItem,
  ContextMenuPopup,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/registry/default/ui/context-menu';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPanel,
  DialogPopup,
  DialogTitle,
} from '@/registry/default/ui/dialog';
import { Form } from '@/registry/default/ui/form';
import { Label } from '@/registry/default/ui/label';
import { Menu, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

type Device = { name: string; code: string; speed: string; port: string };

const firewall: Device = { name: 'Firewall', code: 'FW-100', speed: '1 Gbit', port: 'Port 1' };
const coreSwitch = { name: 'Core switch', code: 'SW-480' };

const firstServers: Device[] = [
  { name: 'Server A1', code: 'SR-110', speed: '1 Gbit', port: 'Port 2' },
  { name: 'Server A2', code: 'SR-220', speed: '10 Gbit', port: 'Port 3' },
  { name: 'GPU server', code: 'SR-440', speed: '10 Gbit', port: 'Port 4' },
];

const spares: Device[] = [
  { name: 'Server A3', code: 'SR-110', speed: '1 Gbit', port: 'Port 5' },
  { name: 'Server A4', code: 'SR-220', speed: '10 Gbit', port: 'Port 5' },
];

const layers = [
  { id: 'names', name: 'Show names' },
  { id: 'speeds', name: 'Show speeds' },
  { id: 'ports', name: 'Show ports' },
] as const;

type Shown = Record<(typeof layers)[number]['id'], boolean>;

type ActionsProps = {
  shown: Shown;
  spare?: Device;
  isLoose: boolean;
  onShow: (shown: Shown) => void;
  onAdd: () => void;
  onTakeOut: () => void;
  onTidy: () => void;
};

// One list for both menus: the items of a context menu are the items of a menu.
const MapActions = (props: ActionsProps) => (
  <>
    <ContextMenuGroup>
      <ContextMenuGroupLabel>Dublin, Hall 1</ContextMenuGroupLabel>
      {layers.map(({ id, name }) => (
        <ContextMenuCheckboxItem
          checked={props.shown[id]}
          key={id}
          onCheckedChange={(isOn) => props.onShow({ ...props.shown, [id]: isOn })}
          variant="switch"
        >
          {name}
        </ContextMenuCheckboxItem>
      ))}
    </ContextMenuGroup>
    <ContextMenuSeparator />
    {props.isLoose && <ContextMenuItem onClick={props.onTidy}>Tidy up</ContextMenuItem>}
    {props.spare ? (
      <ContextMenuItem onClick={props.onTakeOut}>Take out {props.spare.name}</ContextMenuItem>
    ) : (
      <ContextMenuItem onClick={props.onAdd}>Add a device…</ContextMenuItem>
    )}
  </>
);

// The same actions for people without a right click: touch, keyboard, or a trackpad.
const MoreButton = (props: ActionsProps) => (
  <Menu>
    <MenuTrigger
      render={
        <Button
          aria-label="Actions for the map"
          className="absolute end-2 top-2"
          size="icon-sm"
          variant="ghost"
        />
      }
    >
      <EllipsisIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-48">
      <MapActions {...props} />
    </MenuPopup>
  </Menu>
);

type BoxProps = { device: Pick<Device, 'code' | 'name'>; hasName: boolean; className?: string };

const DeviceBox = ({ device, hasName, className }: BoxProps) => (
  <div
    className={cn(
      'flex h-12 items-center gap-2.5 rounded-xl border bg-background px-2.5 shadow-xs/5 @max-md:h-14 @max-md:px-0.5',
      className
    )}
  >
    <ServerIcon
      aria-hidden="true"
      className="size-4 shrink-0 text-muted-foreground @max-md:hidden"
    />
    <div className="min-w-0 @max-md:w-full @max-md:text-center">
      {hasName && (
        <p className="font-medium text-sm leading-5 @max-md:text-xs @max-md:leading-4">
          {device.name}
        </p>
      )}
      <p className="text-muted-foreground text-xs leading-4">{device.code}</p>
    </div>
  </div>
);

// The words on a cable. The cable keeps its length when they come and go.
const Cable = ({ device, shown }: { device: Device; shown: Shown }) => (
  <div className="relative flex h-14 items-center justify-center">
    <span
      aria-hidden="true"
      className="absolute inset-y-0 start-1/2 w-px bg-foreground/24 [li:first-child>*>&]:hidden [li:last-child>*>&]:hidden"
    />
    {(shown.speeds || shown.ports) && (
      <p className="relative rounded-md border bg-background px-1 text-center text-xs leading-4 tabular-nums">
        {shown.ports && <span className="block">{device.port}</span>}
        {shown.speeds && <span className="block">{device.speed}</span>}
      </p>
    )}
  </div>
);

const Servers = ({ servers, shown }: { servers: Device[]; shown: Shown }) => (
  <div className="relative w-full" style={{ maxWidth: `${servers.length * 9}rem` }}>
    <span aria-hidden="true" className="absolute start-1/2 top-0 h-6 w-px bg-foreground/24" />
    {/* The outer two cables and the line between them, from the middle of the first to the last. */}
    <span
      aria-hidden="true"
      className="absolute top-6 h-14 rounded-t-xl border-foreground/24 border-x border-t"
      style={{ insetInline: `${50 / servers.length}%` }}
    />
    <ul aria-label="Servers" className="flex pt-6">
      {servers.map((server) => (
        <li className="min-w-0 flex-1 px-0.5 @md:px-2" key={server.name}>
          <Cable device={server} shown={shown} />
          <DeviceBox device={server} hasName={shown.names} />
        </li>
      ))}
    </ul>
  </div>
);

// People pick from what lies in storage, so there is nothing to type and nothing to lose.
const AddForm = ({ onAdd }: { onAdd: (device: Device) => void }) => {
  const [picked, setPicked] = useState('Server A3');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const device = spares.find(({ name }) => name === picked);
    if (device) onAdd(device);
  };

  return (
    <Form className="contents" onSubmit={submit}>
      <DialogPanel>
        <RadioGroup
          aria-label="Device"
          onValueChange={(value) => setPicked(String(value))}
          value={picked}
        >
          {spares.map(({ name, code, speed }) => (
            <Label className="items-start" key={name}>
              <Radio className="mt-0.5" value={name} />
              <span>
                <span className="block text-sm leading-5">{name}</span>
                <span className="block font-normal text-muted-foreground text-xs leading-4">
                  {code}, {speed}
                </span>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </DialogPanel>
      <DialogFooter>
        <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
        <Button type="submit">Add device</Button>
      </DialogFooter>
    </Form>
  );
};

type MapProps = Pick<ActionsProps, 'isLoose' | 'shown' | 'spare'>;

const NetworkMap = ({ shown, spare, isLoose }: MapProps) => (
  <>
    <DeviceBox className="w-32" device={firewall} hasName={shown.names} />
    <Cable device={firewall} shown={shown} />
    <DeviceBox className="w-32" device={coreSwitch} hasName={shown.names} />
    <Servers servers={spare && !isLoose ? [...firstServers, spare] : firstServers} shown={shown} />
    {/* A new device lies here without a cable until people tidy up. */}
    <div className="mt-4 flex h-14 w-full max-w-104 items-center justify-end">
      {spare && isLoose && (
        <DeviceBox
          className="-rotate-2 border-foreground/32 border-dashed @max-md:w-18"
          device={spare}
          hasName={shown.names}
        />
      )}
    </div>
  </>
);

export function ContextMenu21() {
  const [shown, setShown] = useState<Shown>({ names: true, speeds: true, ports: false });
  const [spare, setSpare] = useState<Device>();
  const [isLoose, setIsLoose] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [note, setNote] = useState('Right-click the map or press ⋯');

  const add = (device: Device) => {
    setSpare(device);
    setIsLoose(true);
    setIsAdding(false);
    setNote(`${device.name} is on the map, but has no cable yet`);
  };
  const tidy = () => {
    setIsLoose(false);
    setNote(`${spare?.name} is in line, on ${spare?.port.toLowerCase()}`);
  };
  const takeOut = () => {
    setSpare(undefined);
    setIsLoose(false);
    setNote(`${spare?.name} is back in storage`);
  };
  const actions: ActionsProps = {
    shown,
    spare,
    isLoose,
    onAdd: () => setIsAdding(true),
    onShow: setShown,
    onTakeOut: takeOut,
    onTidy: tidy,
  };

  return (
    <div className="@container flex w-full max-w-2xl flex-col gap-3">
      <div className="relative">
        <ContextMenu>
          <ContextMenuTrigger className="flex select-none flex-col items-center rounded-2xl border bg-muted/72 px-2 pb-2 @md:px-6">
            <p className="flex h-11 items-center self-start ps-2 font-semibold text-sm @md:-ms-4">
              Dublin, Hall 1
            </p>
            <NetworkMap isLoose={isLoose} shown={shown} spare={spare} />
          </ContextMenuTrigger>
          <ContextMenuPopup className="w-48">
            <MapActions {...actions} />
          </ContextMenuPopup>
        </ContextMenu>
        <MoreButton {...actions} />
      </div>
      <p aria-live="polite" className="text-center text-muted-foreground text-xs max-sm:min-h-8">
        {note}
      </p>
      <Dialog onOpenChange={setIsAdding} open={isAdding}>
        <DialogPopup className="sm:max-w-sm" showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Add a device</DialogTitle>
            <DialogDescription>Two servers are in storage.</DialogDescription>
          </DialogHeader>
          <AddForm onAdd={add} />
        </DialogPopup>
      </Dialog>
    </div>
  );
}
