'use client';

import { PencilIcon } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

const people = ['Vasilii Boldurean', 'Tim Collins', 'Michael Lever', 'Fergal Coffey'];

const lines = [
  { id: 'address', label: 'Address', type: 'text', hint: 'Write a street and a number' },
  { id: 'phone', label: 'Phone', type: 'tel', hint: 'Write a phone number' },
  { id: 'email', label: 'Email', type: 'email', hint: 'Write a full email address' },
  { id: 'lead', label: 'Site lead', type: 'text', hint: 'Choose a site lead' },
  { id: 'rooms', label: 'Rooms', type: 'text', hint: 'Write at least one room' },
] as const;

type Line = (typeof lines)[number];
type Site = Record<Line['id'], string>;

const dublin: Site = {
  address: '8 Dock Road',
  phone: '+353 20 915 0118',
  email: 'dublin@example.com',
  lead: 'Vasilii Boldurean',
  rooms: 'Warehouse, Hall 1, Hall 2',
};

type ControlProps = { line: Line; value: string; autoFocus: boolean; onCancel: () => void };

const LeadControl = ({ line, value, autoFocus }: Omit<ControlProps, 'onCancel'>) => (
  <Select defaultValue={value}>
    <SelectTrigger aria-label={line.label} autoFocus={autoFocus}>
      <SelectValue />
    </SelectTrigger>
    <SelectPopup>
      {people.map((person) => (
        <SelectItem key={person} value={person}>
          {person}
        </SelectItem>
      ))}
    </SelectPopup>
  </Select>
);

const TextControl = ({ line, value, autoFocus, onCancel }: ControlProps) => (
  <Input
    aria-label={line.label}
    autoFocus={autoFocus}
    defaultValue={value}
    onKeyDown={({ key }) => (key === 'Escape' ? onCancel() : undefined)}
    type={line.type}
  />
);

type LineEditorProps = ControlProps & { onSave: (value: string) => void };

const LineEditor = ({ onSave, ...control }: LineEditorProps) => {
  const { line, onCancel } = control;
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(String(new FormData(event.currentTarget).get('value')).trim());
  };

  return (
    <Form className="flex flex-wrap items-start justify-end gap-1.5" onSubmit={handleSubmit}>
      <Field
        className="min-w-0 flex-1 @max-sm:basis-full"
        name="value"
        validate={(value) => (String(value ?? '').trim() === '' ? line.hint : null)}
      >
        {line.id === 'lead' ? <LeadControl {...control} /> : <TextControl {...control} />}
        <FieldError>{line.hint}</FieldError>
      </Field>
      <Button onClick={onCancel} variant="ghost">
        Cancel
      </Button>
      <Button type="submit">Save</Button>
    </Form>
  );
};

type LineTextProps = { line: Line; value: string; autoFocus: boolean; onEdit: () => void };

const LineText = ({ line, value, autoFocus, onEdit }: LineTextProps) => (
  <div className="flex items-center justify-between gap-2">
    <span className="min-w-0 wrap-anywhere">{value}</span>
    <Button
      aria-label={`Change ${line.label.toLowerCase()}`}
      autoFocus={autoFocus}
      className="-me-1.5 text-muted-foreground"
      onClick={onEdit}
      size="icon-sm"
      variant="ghost"
    >
      <PencilIcon aria-hidden="true" />
    </Button>
  </div>
);

export function Form12() {
  const [site, setSite] = useState(dublin);
  const [open, setOpen] = useState<Line['id'] | null>('phone');
  // The line people touched last takes the focus. It is empty at first, so the page keeps its own.
  const [last, setLast] = useState<Line['id'] | null>(null);
  const [changed, setChanged] = useState('2 December');

  const show = (id: Line['id'], next: Line['id'] | null) => {
    setLast(id);
    setOpen(next);
  };
  const save = (id: Line['id'], value: string) => {
    show(id, null);
    if (value === site[id]) return;
    setSite({ ...site, [id]: value });
    setChanged('today');
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Dublin</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          Last change {changed}
        </p>
      </FrameHeader>
      <FramePanel className="p-0">
        <dl className="text-sm">
          {lines.map((line) => {
            const shared = { line, value: site[line.id], autoFocus: last === line.id };
            return (
              <div
                className="group grid grid-cols-[4.5rem_minmax(0,1fr)] gap-x-3 border-t px-4 py-2.5 first:border-t-0 data-open:py-2 @max-sm:data-open:grid-cols-1"
                data-open={open === line.id ? '' : undefined}
                key={line.id}
              >
                <dt className="text-muted-foreground leading-7 group-data-open:font-medium group-data-open:text-foreground group-data-open:leading-8">
                  {line.label}
                </dt>
                <dd className="min-w-0">
                  {open === line.id ? (
                    <LineEditor
                      {...shared}
                      onCancel={() => show(line.id, null)}
                      onSave={(value) => save(line.id, value)}
                    />
                  ) : (
                    <LineText {...shared} onEdit={() => show(line.id, line.id)} />
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </FramePanel>
    </Frame>
  );
}
