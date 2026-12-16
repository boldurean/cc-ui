'use client';

import {
  CpuIcon,
  DatabaseBackupIcon,
  HardDriveIcon,
  SearchIcon,
  ServerIcon,
  XIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Skeleton } from '@/registry/default/ui/skeleton';

const parts = [
  { code: 'SR-220', name: 'Rack server, 2U', price: 5800, Icon: ServerIcon },
  { code: 'SR-222', name: 'Rack server, 2U, 12 disks', price: 6400, Icon: ServerIcon },
  { code: 'SR-224', name: 'Storage server, 2U', price: 7200, Icon: HardDriveIcon },
  { code: 'SR-226', name: 'Rack server, 2U, quiet', price: 6100, Icon: ServerIcon },
  { code: 'SR-228', name: 'Backup server, 2U', price: 8900, Icon: DatabaseBackupIcon },
  { code: 'SR-110', name: 'Rack server, 1U', price: 3420, Icon: ServerIcon },
  { code: 'SR-440', name: 'GPU server, 4U', price: 38000, Icon: CpuIcon },
];

type Part = (typeof parts)[number];
type Step = 'held' | 'asking' | 'here';

const rows = [
  { id: 'first', name: 'w-24' },
  { id: 'second', name: 'w-36' },
  { id: 'third', name: 'w-28' },
  { id: 'fourth', name: 'w-32' },
  { id: 'fifth', name: 'w-27' },
];

const firstWord = 'SR-2';
const answerTime = 1400;

const find = (word: string) => {
  const asked = word.trim().toLowerCase();
  if (asked === '') return [];
  return parts.filter(({ code, name }) => `${code} ${name}`.toLowerCase().includes(asked));
};

const sayFound = (count: number) => {
  if (count > rows.length) return `The first ${rows.length} of ${count} parts`;
  return `${count} ${count === 1 ? 'part' : 'parts'} in Dublin and Leeds`;
};

const ResultSkeleton = ({ name }: { name: string }) => (
  <li className="flex h-15 items-center gap-3 px-3">
    <Skeleton className="size-9 shrink-0 rounded-md" />
    <div className="min-w-0 flex-1">
      <div className="flex h-5 items-center">
        <Skeleton className={`h-2.5 max-w-full rounded-full ${name}`} />
      </div>
      <div className="flex h-4 items-center">
        <Skeleton className="h-2 w-9.5 rounded-full" />
      </div>
    </div>
    <Skeleton className="h-2.5 w-10 shrink-0 rounded-full" />
  </li>
);

const Result = ({ part: { code, name, price, Icon } }: { part: Part }) => (
  <li className="flex h-15 items-center gap-3 px-3">
    <span className="grid size-9 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
      <Icon aria-hidden="true" className="size-4.5" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-sm leading-5">{name}</p>
      <p className="text-muted-foreground text-xs leading-4">{code}</p>
    </div>
    <p className="text-sm tabular-nums">€{price.toLocaleString('en')}</p>
  </li>
);

const NoResult = ({ word }: { word: string }) => (
  <li className="grid h-75 place-items-center px-4 text-center text-muted-foreground text-sm">
    {word.trim() === '' ? 'The search starts with the first letter' : `No part fits “${word}”`}
  </li>
);

type ResultsProps = { word: string; waiting: boolean };

const Results = ({ word, waiting }: ResultsProps) => {
  const found = find(word);

  return (
    <div className="rounded-xl border bg-popover p-1 shadow-lg/5">
      <p
        aria-live="polite"
        className="flex h-9 items-center px-3 text-muted-foreground text-xs tabular-nums"
      >
        {waiting ? 'Looking in Dublin and Leeds' : sayFound(found.length)}
      </p>
      {/* Always as tall as five rows, so a short answer moves nothing. */}
      <ul aria-busy={waiting} aria-label="Parts" className="min-h-75">
        {waiting && rows.map(({ id, name }) => <ResultSkeleton key={id} name={name} />)}
        {!waiting &&
          found.slice(0, rows.length).map((part) => <Result key={part.code} part={part} />)}
        {!waiting && found.length === 0 && <NoResult word={word} />}
      </ul>
    </div>
  );
};

export function Skeleton10() {
  const [word, setWord] = useState(firstWord);
  const [answered, setAnswered] = useState(firstWord);
  // The bars stay until the first press, so there is time to look at them.
  const [step, setStep] = useState<Step>('held');
  const field = useRef<HTMLInputElement>(null);

  // Every new letter starts the wait again.
  useEffect(() => {
    if (step !== 'asking') return undefined;
    const answer = window.setTimeout(() => {
      setAnswered(word);
      setStep('here');
    }, answerTime);
    return () => window.clearTimeout(answer);
  }, [step, word]);

  const search = (next: string) => {
    const empty = next.trim() === '';
    setWord(next);
    setAnswered(empty ? '' : answered);
    setStep(empty ? 'here' : 'asking');
  };

  const clear = () => {
    search('');
    field.current?.focus();
  };

  const load = () => {
    if (step === 'held') setStep('here');
    if (step === 'here') search(word.trim() === '' ? firstWord : word);
  };

  return (
    <div className="flex w-full max-w-82 flex-col items-center gap-4">
      <div className="flex w-full flex-col gap-3">
        <InputGroup>
          <InputGroupInput
            aria-label="Find a part"
            onChange={({ currentTarget }) => search(currentTarget.value)}
            ref={field}
            size="lg"
            value={word}
          />
          <InputGroupAddon>
            <SearchIcon aria-hidden="true" />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Button
              aria-label="Clear search"
              className={word === '' ? 'invisible' : ''}
              onClick={clear}
              size="icon-xs"
              variant="ghost"
            >
              <XIcon aria-hidden="true" />
            </Button>
          </InputGroupAddon>
        </InputGroup>
        <Results waiting={step !== 'here'} word={answered} />
      </div>
      <Button onClick={load} size="sm" variant="outline">
        {step === 'held' ? 'Show it loaded' : 'Load it again'}
      </Button>
    </div>
  );
}
