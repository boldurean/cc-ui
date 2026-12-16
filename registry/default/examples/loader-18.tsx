'use client';

import { DownloadIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameFooter, FrameHeader, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';

const lastPage = 4;
const pageTime = 2500;

const facts = [
  { name: 'Shelves', value: '9' },
  { name: 'Bins', value: '142' },
  { name: 'Parts', value: '1,284' },
  { name: 'Parts that run low', value: '3' },
];

const Facts = () => (
  <dl className="w-full self-start px-5 pt-4 text-xs">
    {facts.map(({ name, value }) => (
      <div className="flex h-8 items-center justify-between border-t" key={name}>
        <dt className="text-muted-foreground">{name}</dt>
        <dd className="font-medium tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

type SheetProps = { page: number; writing: boolean };

// The strip is 189 px wide and the sheet 221 px, so it keeps its clear space on both sides.
const Sheet = ({ page, writing }: SheetProps) => (
  <div className="flex h-73 w-55.25 flex-col rounded-sm border bg-background shadow-md/5">
    <div className="px-5 pt-5">
      <p className="font-bold text-base leading-5">Stock in Leeds</p>
      <p className="mt-0.5 text-muted-foreground text-xs">15 December 2026</p>
    </div>
    <div className="grid flex-1 place-items-center">
      {writing ? <Loader label={`Writing page ${page}`} showLabel /> : <Facts />}
    </div>
    <p className="px-5 pb-4 text-right text-muted-foreground text-xs tabular-nums">
      {writing ? page : `1 of ${lastPage}`}
    </p>
  </div>
);

export function Loader18() {
  const [page, setPage] = useState(3);
  const writing = page <= lastPage;

  useEffect(() => {
    if (!writing) return undefined;
    const next = window.setTimeout(() => setPage(page + 1), pageTime);
    return () => window.clearTimeout(next);
  }, [page, writing]);

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center gap-3 py-0 ps-4 pe-2">
        <FrameTitle>Stock report</FrameTitle>
        <p className="ms-auto text-muted-foreground text-sm @max-2xs:hidden">Leeds</p>
        <Button
          className="@max-2xs:ms-auto"
          disabled={writing}
          focusableWhenDisabled
          onClick={() => setPage(1)}
          size="sm"
          variant="outline"
        >
          Write again
        </Button>
      </FrameHeader>
      <div className="grid h-81 place-items-center rounded-xl bg-foreground/6">
        <Sheet page={page} writing={writing} />
      </div>
      <output className="sr-only">{writing ? '' : 'The report is ready'}</output>
      <FrameFooter className="flex items-center justify-between gap-3 ps-4 pe-1 pt-2 pb-1">
        <p className="text-muted-foreground text-sm">Kept for 24 hours</p>
        <Button disabled={writing}>
          <DownloadIcon aria-hidden="true" />
          Download
        </Button>
      </FrameFooter>
    </Frame>
  );
}
