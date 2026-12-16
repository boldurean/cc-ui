'use client';

import { ServerIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';
import { Switch } from '@/registry/default/ui/switch';

const notes = {
  off: 'Bristol has to say yes first',
  asking: 'Asking Bristol…',
  on: 'On, Bristol said yes',
};

type Access = keyof typeof notes;

const useAccess = () => {
  const [access, setAccess] = useState<Access>('off');

  // Stands in for the answer that comes from Bristol.
  useEffect(() => {
    if (access !== 'asking') return undefined;

    const timer = setTimeout(() => setAccess('on'), 2800);

    return () => clearTimeout(timer);
  }, [access]);

  return { access, setAccess };
};

const wires = {
  off: <span className="w-full border-input border-t-2 border-dashed" />,
  asking: <Loader columns={16} label="Asking Bristol" />,
  on: <span className="w-full border-primary border-t-2" />,
};

const Place = ({ name, quiet = false }: { name: string; quiet?: boolean }) => (
  <div className="flex w-12 flex-col items-center gap-1.5">
    <span className="grid size-10 place-items-center rounded-lg border bg-background">
      <ServerIcon
        className={`size-4.5 transition-colors ${quiet ? 'text-muted-foreground/64' : 'text-foreground'}`}
      />
    </span>
    <span className="text-muted-foreground text-xs leading-4">{name}</span>
  </div>
);

const Line = ({ access }: { access: Access }) => (
  <div
    aria-hidden="true"
    className="m-1 flex h-37 items-center justify-center gap-2.5 rounded-lg bg-muted"
  >
    <Place name="Dublin" />
    <span className="mb-5.5 grid h-4 w-24 place-items-center">{wires[access]}</span>
    <Place name="Bristol" quiet={access !== 'on'} />
  </div>
);

const RemoteAccess = ({ access, onFlip }: { access: Access; onFlip: (on: boolean) => void }) => (
  <Field className="flex-row items-center gap-3 px-4 py-3">
    <div className="grid min-w-0 flex-1 gap-1">
      <FieldLabel>Remote access</FieldLabel>
      <FieldDescription aria-live="polite">{notes[access]}</FieldDescription>
    </div>
    <Switch
      aria-busy={access === 'asking'}
      checked={access !== 'off'}
      className="data-readonly:cursor-progress data-readonly:opacity-64"
      onCheckedChange={onFlip}
      // Not disabled, so the keyboard focus stays here while Bristol answers.
      readOnly={access === 'asking'}
    />
  </Field>
);

const RoomCamera = () => {
  const [on, setOn] = useState(true);

  return (
    <Field className="flex-row items-center gap-3 border-t px-4 py-3">
      <div className="grid min-w-0 flex-1 gap-1">
        <FieldLabel>Room camera</FieldLabel>
        <FieldDescription aria-live="polite">
          {on ? 'On, seen from Dublin' : 'Off, nobody sees the room'}
        </FieldDescription>
      </div>
      <Switch checked={on} onCheckedChange={setOn} />
    </Field>
  );
};

export function Switch15() {
  const { access, setAccess } = useAccess();

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center px-4 py-0">
        <FrameTitle>Bristol server room</FrameTitle>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Line access={access} />
        <RemoteAccess access={access} onFlip={(on) => setAccess(on ? 'asking' : 'off')} />
        <RoomCamera />
      </FramePanel>
    </Frame>
  );
}
