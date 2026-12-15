'use client';

import { cn } from 'cn';
import { type DragEvent, type ReactNode, useId, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/registry/default/ui/empty';

const maxBytes = 10_000_000;

const problemOf = ({ name, size }: File) => {
  if (!/\.(csv|xlsx)$/i.test(name)) return 'This is not a CSV or XLSX file';
  return size > maxBytes ? 'This file is over 10 MB' : '';
};

const sizeOf = ({ size }: File) =>
  size < 1_000_000 ? `${Math.ceil(size / 1000)} KB` : `${(size / 1_000_000).toFixed(1)} MB`;

const TwoSheets = () => (
  <svg aria-hidden="true" className="h-18 w-22 stroke-foreground/20" viewBox="0 0 88 72">
    <rect
      className="fill-muted"
      height="54"
      rx="6"
      transform="rotate(-9 34 38)"
      width="42"
      x="14"
      y="12"
    />
    <g transform="rotate(5 50 36)">
      <rect className="fill-background" height="54" rx="6" width="42" x="29" y="9" />
      <path
        className="fill-none"
        d="M37 21H50M37 31H63M37 39H63M37 47H55"
        strokeLinecap="round"
        strokeWidth="3"
      />
    </g>
  </svg>
);

const StockFile = ({ file }: { file?: File }) => (
  <EmptyHeader aria-live="polite" className="max-w-58">
    <EmptyMedia>
      <TwoSheets />
    </EmptyMedia>
    <EmptyTitle className="wrap-anywhere font-semibold text-base">
      {file?.name ?? 'No stock list yet'}
    </EmptyTitle>
    <EmptyDescription>
      {file
        ? `${sizeOf(file)}, ready to read`
        : 'Drop the file here and we read the items and counts from it.'}
    </EmptyDescription>
  </EmptyHeader>
);

type DropAreaProps = { onDropFile: (file: File | null) => void; children: ReactNode };

const DropArea = ({ onDropFile, children }: DropAreaProps) => {
  const [over, setOver] = useState(false);

  const drop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    onDropFile(event.dataTransfer.files.item(0));
  };

  const dragOver = (event: DragEvent) => {
    event.preventDefault();
    setOver(true);
  };

  return (
    <Empty
      className={cn(
        'min-h-75 gap-4 rounded-2xl border border-foreground/28 border-dashed px-4 py-8 transition-colors md:py-8',
        over && 'border-primary bg-primary/4'
      )}
      onDragLeave={() => setOver(false)}
      onDragOver={dragOver}
      onDrop={drop}
    >
      {children}
    </Empty>
  );
};

export function Empty5() {
  const [file, setFile] = useState<File>();
  const [problem, setProblem] = useState('');
  const input = useRef<HTMLInputElement | null>(null);
  const hintId = useId();

  const take = (next: File | null) => {
    if (next === null) return;
    const nextProblem = problemOf(next);
    setProblem(nextProblem);
    setFile(nextProblem === '' ? next : file);
  };

  const remove = () => {
    setFile(undefined);
    setProblem('');
  };

  return (
    <div className="flex w-full max-w-82 flex-col gap-2">
      <p className="font-medium text-sm">Stock list, Dublin</p>
      <DropArea onDropFile={take}>
        <StockFile file={file} />
        <EmptyContent className="flex-row justify-center gap-2">
          {/* A new key empties the input, so the same file can be picked again. */}
          <input
            accept=".csv,.xlsx"
            hidden
            key={file?.name}
            onChange={(event) => take(event.target.files?.item(0) ?? null)}
            ref={input}
            type="file"
          />
          <Button
            aria-describedby={hintId}
            onClick={() => input.current?.click()}
            variant="outline"
          >
            {file ? 'Choose another' : 'Choose a file'}
          </Button>
          {file && (
            <Button onClick={remove} variant="ghost">
              Remove
            </Button>
          )}
        </EmptyContent>
      </DropArea>
      <p
        aria-live="polite"
        className={cn(
          'text-xs',
          problem === '' ? 'text-muted-foreground' : 'text-destructive-foreground'
        )}
        id={hintId}
      >
        {problem === '' ? 'CSV or XLSX, up to 10 MB' : problem}
      </p>
    </div>
  );
}
