'use client';

import { type FormEvent, type KeyboardEvent, useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import { Kbd } from '@/registry/default/ui/kbd';

const shelves = [
  { id: 'B1', person: 'Vasilii Boldurean', state: 'Counted' },
  { id: 'B2', person: 'Fergal Coffey', state: 'Counted' },
  { id: 'B3', person: 'Michael Lever', state: 'Today' },
  { id: 'B4', person: 'Vasilii Boldurean', state: 'Tomorrow' },
  { id: 'B5', person: 'Fergal Coffey', state: 'Friday' },
];

const counted = shelves.filter(({ state }) => state === 'Counted').length;

// A saved name looks like a plain heading until people point at it or type.
const plain =
  'border-transparent bg-transparent shadow-none before:hidden hover:border-input has-focus-visible:bg-background dark:bg-transparent dark:has-focus-visible:bg-input/32';

type NameFieldProps = {
  value: string;
  saved: boolean;
  onChange: (value: string) => void;
  onSave: () => void;
  onCancel: () => void;
};

const NameField = ({ value, saved, onChange, onSave, onCancel }: NameFieldProps) => {
  const save = (event: FormEvent) => {
    event.preventDefault();
    onSave();
  };
  const cancel = ({ key }: KeyboardEvent) => key === 'Escape' && onCancel();

  return (
    <form onSubmit={save}>
      <Field className="gap-1.5">
        <FieldLabel className="px-3 font-normal text-muted-foreground text-xs/4 sm:text-xs/4">
          Name of the count
        </FieldLabel>
        <Input
          autoComplete="off"
          className={`font-bold text-xl sm:text-xl [&_input]:h-9.5 [&_input]:leading-9.5 ${saved ? plain : ''}`}
          enterKeyHint="done"
          maxLength={40}
          onKeyDown={cancel}
          onValueChange={onChange}
          value={value}
        />
      </Field>
    </form>
  );
};

const KeyHints = ({ name }: { name: string }) => (
  <>
    <span className="flex items-center gap-1.5">
      <Kbd className="border bg-background px-1.5 text-foreground">Return</Kbd>
      saves
    </span>
    <span className="flex items-center gap-1.5">
      <Kbd className="border bg-background px-1.5 text-foreground">Esc</Kbd>
      brings back “{name}”
    </span>
  </>
);

export function Input24() {
  const [name, setName] = useState('New count');
  const [draft, setDraft] = useState('Winter count, laptops');
  const saved = draft === name;

  const save = () => {
    const next = draft.trim() === '' ? name : draft.trim();
    setName(next);
    setDraft(next);
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="gap-1.5 px-1 pt-3 pb-3">
        <NameField
          onCancel={() => setDraft(name)}
          onChange={setDraft}
          onSave={save}
          saved={saved}
          value={draft}
        />
        <p className="px-3 text-muted-foreground text-sm">
          Dublin · {shelves.length} shelves, {counted} counted
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <ul aria-label="Shelves">
          {shelves.map(({ id, person, state }) => (
            <li
              className="flex items-center gap-4 border-t px-4 py-3 text-sm leading-5 first:border-t-0"
              key={id}
            >
              <span className="w-17 shrink-0 font-medium @max-sm:w-6">{id}</span>
              <span className="min-w-0 flex-1 truncate">{person}</span>
              <span className="text-muted-foreground">{state}</span>
            </li>
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="px-4 py-3">
        <p
          aria-live="polite"
          className="flex flex-wrap gap-x-4 gap-y-1.5 text-muted-foreground text-sm"
        >
          {saved ? 'Press the name to change it' : <KeyHints name={name} />}
        </p>
      </FrameFooter>
    </Frame>
  );
}
