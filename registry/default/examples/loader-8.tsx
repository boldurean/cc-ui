'use client';

import { SearchIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Loader, useLoaderVisible } from '@/registry/default/ui/loader';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', stock: 96 },
  { id: 'PW-112', name: 'Power cable set', stock: 40 },
  { id: 'DK-040', name: 'Docking station', stock: 120 },
];
const answerTime = 900;

const find = (word: string) =>
  parts.filter(({ name }) => name.toLowerCase().includes(word.trim().toLowerCase()));

export function Loader8() {
  const [word, setWord] = useState('cable');
  const [asked, setAsked] = useState('cable');
  const waiting = word !== asked;
  const showDots = useLoaderVisible(waiting);
  const found = find(asked);

  // Asks once people stop typing, as a request to a server would.
  useEffect(() => {
    const answer = window.setTimeout(() => setAsked(word), answerTime);
    return () => window.clearTimeout(answer);
  }, [word]);

  return (
    <div className="flex w-full max-w-82 flex-col gap-3">
      <Field>
        <FieldLabel>Find a part</FieldLabel>
        <InputGroup>
          <InputGroupInput onChange={(event) => setWord(event.target.value)} value={word} />
          <InputGroupAddon>
            {showDots ? (
              <Loader label="Looking for parts" size="compact" />
            ) : (
              <SearchIcon aria-hidden="true" />
            )}
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <p aria-live="polite" className="text-muted-foreground text-xs">
        {waiting ? 'Looking through 1,284 parts' : `${found.length} found`}
      </p>
      <ul className={`text-sm transition-opacity ${waiting ? 'opacity-64' : ''}`}>
        {found.map(({ id, name, stock }) => (
          <li className="flex justify-between border-t py-2.5" key={id}>
            {name}
            <span className="text-muted-foreground tabular-nums">{stock}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
