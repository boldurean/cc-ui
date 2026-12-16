'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { useLoaderVisible } from '@/registry/default/ui/loader';
import { Spinner } from '@/registry/default/ui/spinner';

const parts = [
  { id: 'DK-040', name: 'Docking station', stock: 120 },
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', stock: 96 },
  { id: 'PW-112', name: 'Power cable set', stock: 40 },
  { id: 'SR-220', name: 'Rack server, 2U', stock: 3 },
  { id: 'SD-018', name: 'SSD, 960 GB', stock: 18 },
];
const answerTime = 1400;

const find = (word: string) =>
  parts.filter(({ name }) => name.toLowerCase().includes(word.toLowerCase()));

const answerTo = (word: string) => {
  const found = find(word);
  const part = found.at(0);
  if (word === '') return 'Type a name, such as cable';
  if (part === undefined) return `No part is called “${word}”`;
  return found.length === 1
    ? `${part.name}, ${part.stock} in stock`
    : `${found.length} parts found`;
};

export function Spinner2() {
  const [text, setText] = useState('docking');
  const [asked, setAsked] = useState('');
  const field = useRef<HTMLInputElement>(null);
  const word = text.trim();
  const waiting = word !== '' && word !== asked;
  const showDots = useLoaderVisible(waiting);

  // Asks once people stop typing, as a request to a server would.
  useEffect(() => {
    const answer = window.setTimeout(() => setAsked(word), answerTime);
    return () => window.clearTimeout(answer);
  }, [word]);

  const clear = () => {
    setText('');
    field.current?.focus();
  };

  return (
    <Field className="w-full max-w-md">
      <FieldLabel>Find a part</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="off"
          onValueChange={setText}
          ref={field}
          type="search"
          value={text}
        />
        <InputGroupAddon>
          <span className="grid w-4 place-items-center">
            {showDots ? <Spinner aria-hidden="true" /> : <SearchIcon aria-hidden="true" />}
          </span>
        </InputGroupAddon>
        {text !== '' && (
          <InputGroupAddon align="inline-end">
            <Button aria-label="Clear the search" onClick={clear} size="icon-xs" variant="ghost">
              <XIcon aria-hidden="true" />
            </Button>
          </InputGroupAddon>
        )}
      </InputGroup>
      <FieldDescription aria-live="polite">
        {waiting ? 'Looking through 1,284 parts' : answerTo(word)}
      </FieldDescription>
    </Field>
  );
}
