'use client';

import { PencilIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Popover,
  PopoverClose,
  PopoverPopup,
  PopoverTitle,
  PopoverTrigger,
} from '@/registry/default/ui/popover';

const longest = 4;

// The other racks and the hall each one stands in.
const otherRacks: Record<string, string> = {
  C1: 'Hall 1',
  C2: 'Hall 1',
  C3: 'Hall 1',
  C5: 'Hall 2',
};

const devices = [
  { id: 'patch panel', height: 'h-3.5' },
  { id: 'switch', height: 'h-3.5' },
  { id: 'first server', height: 'h-7' },
  { id: 'second server', height: 'h-7' },
  { id: 'third server', height: 'h-7' },
  { id: 'storage', height: 'h-14' },
];

const cleaned = (typed: string) => typed.trim().toUpperCase();

const problemOf = (typed: string) => {
  const name = cleaned(typed);
  const hall = otherRacks[name];
  if (name === '') return 'Type a name, such as C6';
  if (name.length > longest) return `Use up to ${longest} letters and numbers`;
  return hall === undefined ? null : `${name} is taken by a rack in ${hall}`;
};

type RenameFormProps = {
  name: string;
  draft: string;
  onDraftChange: (draft: string) => void;
  onRename: () => void;
};

const RenameForm = ({ name, draft, onDraftChange, onRename }: RenameFormProps) => (
  <Form className="flex flex-col gap-4" onFormSubmit={onRename}>
    <Field name="rack" validate={(typed) => problemOf(String(typed ?? ''))}>
      <FieldLabel>Rack name</FieldLabel>
      <Input
        autoComplete="off"
        onFocus={(event) => event.currentTarget.select()}
        onValueChange={onDraftChange}
        placeholder="e.g. C6"
        spellCheck={false}
        value={draft}
      />
      {/* The hint and the error share one line, so the buttons stay where they are. */}
      <div aria-live="polite" className="min-h-4">
        <FieldDescription className="data-invalid:hidden">
          No two racks share a name
        </FieldDescription>
        <FieldError>{problemOf(draft)}</FieldError>
      </div>
    </Field>
    <div className="flex justify-end gap-2">
      <PopoverClose onClick={() => onDraftChange(name)} render={<Button variant="ghost" />}>
        Cancel
      </PopoverClose>
      <Button type="submit">Rename</Button>
    </div>
  </Form>
);

const RenamePopover = ({ name, onChange }: { name: string; onChange: (name: string) => void }) => {
  const [open, setOpen] = useState(false);
  // Lives outside the popup, so only Cancel forgets the name, never a stray press.
  const [draft, setDraft] = useState(name);
  const rename = () => {
    onChange(cleaned(draft));
    setDraft(cleaned(draft));
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger
        aria-label={`Rack ${name}, Hall 2, rename`}
        render={<Button className="@max-xs:text-sm" variant="outline" />}
      >
        <PencilIcon aria-hidden="true" className="size-3.5" />
        Rack {name}, Hall 2
      </PopoverTrigger>
      <PopoverPopup align="start" className="w-66">
        <PopoverTitle className="sr-only">Rename rack {name}</PopoverTitle>
        <RenameForm draft={draft} name={name} onDraftChange={setDraft} onRename={rename} />
      </PopoverPopup>
    </Popover>
  );
};

const RackDrawing = ({ name }: { name: string }) => (
  <div aria-hidden="true" className="w-28 shrink-0 @max-xs:w-10">
    <p className="pb-1.5 text-center font-medium text-muted-foreground text-xs">{name}</p>
    <div className="flex flex-col gap-0.5 rounded-lg border p-1 shadow-xs/5">
      {devices.map(({ id, height }) => (
        <div
          className={`flex items-center justify-between rounded-[.3125rem] bg-muted px-1.5 ${height}`}
          key={id}
        >
          <span className="h-1 w-9 rounded-full bg-foreground/16 @max-xs:w-2.5" />
          <span className="size-1.5 rounded-full bg-success" />
        </div>
      ))}
      <div className="h-18 rounded-[.3125rem] border border-foreground/16 border-dashed" />
    </div>
  </div>
);

export function Popover16() {
  const [name, setName] = useState('C4');

  return (
    <Card className="@container w-full max-w-82">
      <CardPanel className="flex items-start justify-between gap-3 @max-xs:p-4">
        <div className="flex min-w-0 flex-col items-start gap-3">
          <RenamePopover name={name} onChange={setName} />
          <p className="text-muted-foreground text-sm">{devices.length} devices, all running</p>
        </div>
        <RackDrawing name={name} />
      </CardPanel>
    </Card>
  );
}
