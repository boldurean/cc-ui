'use client';

import { FileTextIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Spinner } from '@/registry/default/ui/spinner';

const files = [
  { name: 'stock-dublin.csv', size: '62 KB', rows: 64, toFix: 0 },
  { name: 'stock-bristol.csv', size: '31 KB', rows: 32, toFix: 2 },
  { name: 'stock-leeds.csv', size: '48 KB', rows: 50, toFix: 0 },
  { name: 'stock-cork.csv', size: '27 KB', rows: 28, toFix: 0 },
  { name: 'stock-galway.csv', size: '19 KB', rows: 20, toFix: 0 },
  { name: 'stock-belfast.csv', size: '24 KB', rows: 25, toFix: 1 },
];
type StockFile = (typeof files)[number];

const firstFiles = 4;
const answerTime = 2500;

const sumOf = (list: StockFile[], key: 'rows' | 'toFix') =>
  list.reduce((sum, file) => sum + file[key], 0);

const ResultBadge = ({ rows, toFix }: StockFile) =>
  toFix > 0 ? (
    <Badge variant="warning">{toFix} to fix</Badge>
  ) : (
    <Badge variant="success">{rows} rows fine</Badge>
  );

const states = {
  done: ResultBadge,
  now: () => (
    <Spinner
      aria-label="Checking rows"
      className="flex-row-reverse gap-2 **:data-[slot=loader-label]:text-muted-foreground"
      showLabel
    />
  ),
  next: () => <span className="text-muted-foreground text-sm">Next</span>,
};

const FileRow = ({ file, state }: { file: StockFile; state: keyof typeof states }) => {
  const State = states[state];

  return (
    <li className="flex min-h-17 items-center gap-3 border-t px-4 first:border-t-0">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted @max-sm:hidden">
        <FileTextIcon aria-hidden="true" className="size-4 text-muted-foreground" />
      </span>
      <div className="flex min-w-0 flex-1 items-center justify-between gap-3 @max-xs:flex-col @max-xs:items-start @max-xs:gap-0.5">
        <div className="min-w-0">
          <p className="font-medium text-sm leading-5">{file.name}</p>
          <p className="text-muted-foreground text-xs leading-4 @max-xs:sr-only">{file.size}</p>
        </div>
        <span aria-live="polite" className="flex h-5.5 shrink-0 items-center">
          <State {...file} />
        </span>
      </div>
    </li>
  );
};

type Work = { shown: number; checked: number; sent: boolean };

const noteOf = ({ shown, checked, sent }: Work) => {
  const list = files.slice(0, shown);
  const ready = checked === shown;
  if (sent && ready) {
    const left = sumOf(list, 'toFix');
    return `${sumOf(list, 'rows') - left} rows added, ${left} left out`;
  }
  return sent ? 'Goes to stock after the check' : `${checked} of ${shown} are checked`;
};

export function Spinner11() {
  const [work, setWork] = useState<Work>({ shown: firstFiles, checked: 2, sent: false });
  const { shown, checked, sent } = work;
  const ready = checked === shown;
  const added = sent && ready;

  // One file after the other, so there is never more than one spinner in the list.
  useEffect(() => {
    if (ready) return undefined;
    const answer = window.setTimeout(
      () => setWork((before) => ({ ...before, checked: checked + 1 })),
      answerTime
    );
    return () => window.clearTimeout(answer);
  }, [checked, ready]);

  const stateAt = (place: number) => {
    if (place < checked) return 'done';
    return place === checked ? 'now' : 'next';
  };

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between py-0 ps-4 pe-2">
        <FrameTitle>Add stock lists</FrameTitle>
        <Button
          disabled={shown === files.length}
          focusableWhenDisabled
          onClick={() => setWork({ ...work, shown: shown + 1 })}
          size="sm"
          variant="outline"
        >
          Add a file
        </Button>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {files.slice(0, shown).map((file, place) => (
            <FileRow file={file} key={file.name} state={stateAt(place)} />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 @max-sm:min-h-13">
        <p aria-live="polite" className="min-w-0 flex-1 text-muted-foreground text-sm">
          {noteOf(work)}
        </p>
        <Button
          onClick={() =>
            setWork(
              added ? { shown: firstFiles, checked: 0, sent: false } : { ...work, sent: true }
            )
          }
          variant={added ? 'outline' : 'default'}
        >
          {added ? 'Start over' : 'Add to stock'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
