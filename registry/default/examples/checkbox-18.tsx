'use client';

import { Trash2Icon } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Label } from '@/registry/default/ui/label';

const firstDevices = [
  { unit: 24, name: 'Rack server, 1U', kind: 'server' },
  { unit: 21, name: 'Rack server, 2U', kind: 'server' },
  { unit: 18, name: 'Rack server, 2U', kind: 'server' },
  { unit: 12, name: 'Core switch', kind: 'switch' },
  { unit: 10, name: 'Firewall', kind: 'firewall' },
];

type Device = (typeof firstDevices)[number];
type QuestionProps = { device: Device; onCancel: () => void; onRemove: () => void };

const Question = ({ device, onCancel, onRemove }: QuestionProps) => {
  const noteId = useId();
  const [backups, setBackups] = useState(false);

  return (
    <Fieldset className="flex min-w-0 flex-col gap-3 border-t bg-muted/50 px-4 pt-3 pb-4">
      <div>
        <FieldsetLegend className="text-sm leading-5">Remove this {device.kind}?</FieldsetLegend>
        <p className="text-muted-foreground text-sm">Unit {device.unit} in rack C1 will be free.</p>
      </div>
      <div className="flex flex-col gap-1">
        <Label className="gap-2.5">
          <Checkbox aria-describedby={noteId} checked={backups} onCheckedChange={setBackups} />
          Delete its backups too
        </Label>
        <p
          aria-live="polite"
          className={`ps-7 text-xs leading-4 sm:ps-6.5 ${backups ? 'text-destructive-foreground' : 'text-muted-foreground'}`}
          id={noteId}
        >
          {backups ? 'You can’t undo this' : 'They stay in storage'}
        </p>
      </div>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancel} size="sm" variant="ghost">
          Cancel
        </Button>
        <Button onClick={onRemove} size="sm" variant="destructive">
          Remove
        </Button>
      </div>
    </Fieldset>
  );
};

const FreeUnit = ({ unit }: { unit: number }) => (
  <div className="px-4 py-2 text-muted-foreground">
    <p className="text-sm leading-5">Free</p>
    <p className="text-xs leading-4">Unit {unit}</p>
  </div>
);

type DeviceRowProps = {
  device: Device;
  asking: boolean;
  onAsk: (asking: boolean) => void;
  onRemove: () => void;
};

const DeviceRow = ({ device, asking, onAsk, onRemove }: DeviceRowProps) => {
  const trash = useRef<HTMLButtonElement>(null);

  const cancel = () => {
    onAsk(false);
    trash.current?.focus();
  };

  return (
    <>
      <div className="flex items-center justify-between gap-3 py-2 ps-4 pe-3">
        <div>
          <p className="font-medium text-sm leading-5">{device.name}</p>
          <p className="text-muted-foreground text-xs leading-4">Unit {device.unit}</p>
        </div>
        <Button
          aria-expanded={asking}
          aria-label={`Remove ${device.name}, unit ${device.unit}`}
          className="aria-expanded:bg-accent"
          onClick={() => onAsk(!asking)}
          ref={trash}
          size="icon-sm"
          variant="ghost"
        >
          <Trash2Icon aria-hidden="true" />
        </Button>
      </div>
      {asking && <Question device={device} onCancel={cancel} onRemove={onRemove} />}
    </>
  );
};

export function Checkbox18() {
  const list = useRef<HTMLUListElement>(null);
  const [removed, setRemoved] = useState<number[]>([]);
  const [asked, setAsked] = useState<number | null>(24);
  const left = firstDevices.length - removed.length;

  // The row loses its buttons, so the focus goes to the list and not to the top of the page.
  const remove = (unit: number) => {
    setRemoved([...removed, unit]);
    setAsked(null);
    list.current?.focus();
  };

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Rack C1</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm tabular-nums">
          {left} {left === 1 ? 'device' : 'devices'}
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul aria-label="Devices in rack C1" className="outline-none" ref={list} tabIndex={-1}>
          {firstDevices.map((device) => (
            <li className="border-t first:border-t-0" key={device.unit}>
              {removed.includes(device.unit) ? (
                <FreeUnit unit={device.unit} />
              ) : (
                <DeviceRow
                  asking={asked === device.unit}
                  device={device}
                  onAsk={(asking) => setAsked(asking ? device.unit : null)}
                  onRemove={() => remove(device.unit)}
                />
              )}
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
