'use client';

import { CheckIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const fields = [
  { id: 'name', label: 'Room name', missing: 'Give the room a name.' },
  { id: 'racks', label: 'Racks', missing: 'Type the racks, such as A1 to D8.' },
] as const;

type FieldId = (typeof fields)[number]['id'];
type Room = Record<FieldId, string>;

const storedRoom: Room = { name: 'Hall 2', racks: 'A1 to D8' };

const marks = {
  changed: <span className="text-warning-foreground">Not saved</span>,
  saved: (
    <>
      <CheckIcon aria-hidden="true" className="size-3.5" />
      Saved just now
    </>
  ),
  same: null,
};

type RoomFieldProps = {
  label: string;
  missing: string;
  value: string;
  state: keyof typeof marks;
  onChange: (value: string) => void;
};

const RoomField = ({ label, missing, value, state, onChange }: RoomFieldProps) => (
  <Field className="relative">
    <FieldLabel>{label}</FieldLabel>
    <InputGroup>
      <InputGroupInput autoComplete="off" onValueChange={onChange} required value={value} />
      <InputGroupAddon
        align="inline-end"
        aria-live="polite"
        className="shrink-0 gap-1.5 text-muted-foreground text-xs"
      >
        {marks[state]}
      </InputGroupAddon>
    </InputGroup>
    {/* Sits in the gap under the field, so nothing moves when it comes. */}
    <FieldError className="absolute top-full mt-0.5">{missing}</FieldError>
  </Field>
);

export function Field29() {
  const [stored, setStored] = useState(storedRoom);
  const [room, setRoom] = useState<Room>({ ...storedRoom, name: 'Hall 2, north side' });
  const [justSaved, setJustSaved] = useState<readonly FieldId[]>(['racks']);
  const changed = fields.map(({ id }) => id).filter((id) => room[id] !== stored[id]);
  const stateOf = (id: FieldId) => {
    if (changed.includes(id)) return 'changed';
    return justSaved.includes(id) ? 'saved' : 'same';
  };
  const save = () => {
    setStored(room);
    setJustSaved(changed);
  };

  return (
    <Card
      className="@container w-full max-w-md"
      render={<Form onFormSubmit={save} validationMode="onBlur" />}
    >
      <CardHeader>
        <CardTitle>Room details</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        {fields.map(({ id, label, missing }) => (
          <RoomField
            key={id}
            label={label}
            missing={missing}
            onChange={(value) => setRoom({ ...room, [id]: value })}
            state={stateOf(id)}
            value={room[id]}
          />
        ))}
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite" className="tabular-nums">
          {changed.length === 0 ? (
            'All saved'
          ) : (
            <>
              {changed.length} {changed.length === 1 ? 'change' : 'changes'}
              <span className="@max-2xs:hidden"> to save</span>
            </>
          )}
        </CardDescription>
        <Button disabled={changed.length === 0} onClick={() => setRoom(stored)} variant="outline">
          Undo
        </Button>
        <Button disabled={changed.length === 0} type="submit">
          Save
        </Button>
      </CardFooter>
    </Card>
  );
}
