'use client';

import { MapPinIcon, MessageSquareIcon, PackageIcon, SearchIcon, ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Kbd, KbdGroup } from '@/registry/default/ui/kbd';

const opened = [
  { name: 'Rack B4, Hall 1', Icon: ServerIcon },
  { name: 'Laptop for a new starter', Icon: MessageSquareIcon },
  { name: 'PO-48213', Icon: PackageIcon },
  { name: 'Dublin', Icon: MapPinIcon },
];

const SearchField = ({ onChange }: { onChange: (words: string) => void }) => (
  <Field>
    <FieldLabel>Find anything</FieldLabel>
    <InputGroup>
      <InputGroupAddon>
        <SearchIcon aria-hidden="true" />
      </InputGroupAddon>
      <InputGroupInput onValueChange={onChange} placeholder="e.g. Rack B4" type="search" />
      <InputGroupAddon align="inline-end">
        <KbdGroup className="-me-1.5">
          <Kbd className="border bg-background">⌘</Kbd>
          <Kbd className="border bg-background">K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  </Field>
);

export function Kbd4() {
  const [words, setWords] = useState('');
  const found = opened.filter(({ name }) =>
    name.toLowerCase().includes(words.trim().toLowerCase())
  );

  return (
    <div className="w-full max-w-82 rounded-2xl bg-muted/72 p-3">
      <SearchField onChange={setWords} />
      <p aria-live="polite" className="px-2.5 pt-4 pb-1 text-muted-foreground text-xs leading-4">
        {found.length > 0 ? 'Opened today' : 'Nothing like this opened today'}
      </p>
      <ul className="flex min-h-36 flex-col">
        {found.map(({ name, Icon }) => (
          <li key={name}>
            <Button
              className="h-9 w-full justify-start px-2.5 font-normal sm:h-9"
              icon={<Icon aria-hidden="true" />}
              variant="ghost"
            >
              {name}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
