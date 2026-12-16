'use client';

import { ArrowRightIcon, CheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FrameTitle } from '@/registry/default/ui/frame';
import { Loader } from '@/registry/default/ui/loader';

// Where the six servers of a rack stand in the drawing, from the top.
const places = [10.5, 35, 59.5, 84, 108.5, 133];
const bays = [34.5, 44.5, 54.5, 64.5, 74.5, 84.5];
const ordinals = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
const copyTime = 2000;
const minutesPerServer = 6;

const clock = (minutes: number) =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`;

const Server = ({ top }: { top: number }) => (
  <>
    <rect
      className="fill-muted stroke-foreground/36"
      height="21"
      rx="3"
      width="83"
      x="24.5"
      y={top}
    />
    <path
      className="fill-background stroke-foreground/24"
      d={bays.map((left) => `M${left} ${top + 4.5}h6v12h-6z`).join('')}
    />
    <path
      className="stroke-success"
      d={`M100 ${top + 10.5}h.01`}
      strokeLinecap="round"
      strokeWidth="4"
    />
  </>
);

const FreePlace = ({ top }: { top: number }) => (
  <rect
    className="fill-none stroke-foreground/24"
    height="21"
    rx="3"
    strokeDasharray="3 3"
    width="83"
    x="24.5"
    y={top}
  />
);

const Rack = ({ site, servers }: { site: string; servers: number }) => (
  <div className="flex w-33 shrink-0 flex-col items-center gap-3 @max-xl:w-auto @max-xl:min-w-0 @max-xl:max-w-33 @max-xl:flex-1">
    <svg aria-hidden="true" className="h-auto w-full" viewBox="0 0 132 164">
      <rect
        className="fill-background stroke-border"
        height="163"
        rx="10"
        width="131"
        x=".5"
        y=".5"
      />
      <path
        className="stroke-foreground/8"
        d="M14 10v144M118 10v144"
        strokeLinecap="round"
        strokeWidth="8"
      />
      {places.map((top, index) =>
        index < servers ? <Server key={top} top={top} /> : <FreePlace key={top} top={top} />
      )}
    </svg>
    <p className="font-medium text-sm">
      {site}
      <span className="sr-only">, {servers} servers</span>
    </p>
  </div>
);

const Arrow = () => (
  <span aria-hidden="true" className="flex flex-1 items-center @max-xl:hidden">
    <span className="h-px flex-1 bg-foreground/36" />
    <svg className="-ms-1.25 h-2.25 w-1.5 fill-none stroke-foreground/36" viewBox="0 0 6 9">
      <path d="M1 1l4 3.5-4 3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </span>
);

type WayProps = { copied: number; copying: boolean; onAgain: () => void };

// The line stops on both sides of the strip, 12 px away from it.
const Way = ({ copied, copying, onAgain }: WayProps) => (
  <div className="flex min-w-0 flex-1 flex-col items-center gap-4 @max-xl:order-last @max-xl:basis-full @xl:pt-17">
    <div className="flex w-full items-center justify-center gap-3">
      <span aria-hidden="true" className="h-px flex-1 bg-foreground/36 @max-xl:hidden" />
      {copying ? (
        <Loader aria-hidden="true" />
      ) : (
        <span className="grid h-2.25 w-47.25 place-items-center">
          <CheckIcon aria-hidden="true" className="size-5 text-success-foreground" />
        </span>
      )}
      <Arrow />
    </div>
    <div className="flex flex-col items-center text-center text-sm">
      <p aria-live="polite" className="font-medium">
        {copying ? `Copying the ${ordinals.at(copied)} server` : 'All six servers are in Cork'}
      </p>
      <div className="flex h-8 items-center">
        {copying ? (
          <p className="text-muted-foreground">You can close this page</p>
        ) : (
          <Button onClick={onAgain} size="sm" variant="outline">
            Copy again
          </Button>
        )}
      </div>
    </div>
  </div>
);

export function Loader11() {
  const [copied, setCopied] = useState(2);
  // Minutes since midnight, so 800 is 13:20.
  const [start, setStart] = useState(800);
  const copying = copied < places.length;
  const end = start + places.length * minutesPerServer;

  useEffect(() => {
    if (!copying) return undefined;
    const next = window.setTimeout(() => setCopied(copied + 1), copyTime);
    return () => window.clearTimeout(next);
  }, [copied, copying]);

  const copyAgain = () => {
    setStart(end + 4);
    setCopied(0);
  };

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Second copy of rack B2</FrameTitle>
        <p className="shrink-0 text-muted-foreground text-sm tabular-nums">
          {copying ? `Since ${clock(start)}` : `Done at ${clock(end)}`}
        </p>
      </FrameHeader>
      <div className="flex flex-wrap items-start justify-center gap-x-3 gap-y-7 px-3 pt-4 pb-7">
        <Rack servers={places.length} site="Dublin" />
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 self-center text-muted-foreground @xl:hidden"
        />
        <Way copied={copied} copying={copying} onAgain={copyAgain} />
        <Rack servers={copied} site="Cork" />
      </div>
    </Frame>
  );
}
