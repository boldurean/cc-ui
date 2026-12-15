'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';

const lines = [
  { id: 'name', name: 'Name', type: 'text' },
  { id: 'street', name: 'Street', type: 'text' },
  { id: 'open', name: 'Open', type: 'text' },
  { id: 'email', name: 'Email', type: 'email' },
] as const;

type Line = (typeof lines)[number];
type Site = Record<Line['id'], string>;

const site: Site = {
  name: 'Dublin',
  street: '12 Canal Road',
  open: '8:00 – 16:00',
  email: 'dublin@example.com',
};

const progressOf = (changes: number) =>
  changes === 0
    ? 'All changes saved'
    : `${changes} ${changes === 1 ? 'change' : 'changes'}, not saved yet`;

type SiteLineProps = { line: Line; value: string; onChange: (value: string) => void };

const SiteLine = ({ line, value, onChange }: SiteLineProps) => (
  <Field className="flex-row items-center gap-4 border-t py-2.5 ps-4 pe-2.5 first:border-t-0 @max-sm:flex-col @max-sm:items-start @max-sm:gap-2 @max-sm:pe-4">
    <FieldLabel className="w-29 shrink-0">{line.name}</FieldLabel>
    <Input autoComplete="off" onValueChange={onChange} type={line.type} value={value} />
  </Field>
);

export function Input18() {
  const [saved, setSaved] = useState(site);
  const [draft, setDraft] = useState<Site>({ ...site, open: '7:00 – 16:00' });
  const changes = lines.filter(({ id }) => draft[id] !== saved[id]).length;

  const save = (event: FormEvent) => {
    event.preventDefault();
    setSaved(draft);
  };

  return (
    <form className="w-full max-w-md" noValidate onSubmit={save}>
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Site details</FrameTitle>
          <p className="text-muted-foreground text-sm">Seen by all engineers</p>
        </FrameHeader>
        <FramePanel className="p-0">
          {lines.map((line) => (
            <SiteLine
              key={line.id}
              line={line}
              onChange={(value) => setDraft({ ...draft, [line.id]: value })}
              value={draft[line.id]}
            />
          ))}
        </FramePanel>
        <FrameFooter className="flex items-center gap-2 ps-4 pe-1 pt-2 pb-1">
          <p aria-live="polite" className="min-w-0 flex-1 text-muted-foreground text-sm">
            {progressOf(changes)}
          </p>
          <Button disabled={changes === 0} onClick={() => setDraft(saved)} variant="ghost">
            Undo
          </Button>
          <Button disabled={changes === 0} type="submit">
            Save
          </Button>
        </FrameFooter>
      </Frame>
    </form>
  );
}
