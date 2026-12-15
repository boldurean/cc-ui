'use client';

import { useState } from 'react';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const stock = [
  { site: 'Leeds', pieces: 6 },
  { site: 'Bristol', pieces: 3 },
  { site: 'Cork', pieces: 2 },
  { site: 'Dublin', pieces: 1 },
];

const total = stock.reduce((sum, { pieces }) => sum + pieces, 0);

const screws = [6, 234].flatMap((x) => [16, 48].map((y) => ({ x, y })));
const drives = [10.5, 25.5, 40.5].flatMap((y) => [17, 64, 111, 158].map((x) => ({ x, y })));

const ServerFront = () => (
  <svg
    aria-label="Front of the server with twelve drives"
    className="w-60 fill-popover stroke-[1.5] stroke-foreground/72"
    role="img"
    viewBox="0 0 240 64"
  >
    <path
      className="fill-muted"
      d="M3 6h234a2 2 0 0 1 2 2v48a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"
    />
    <rect height="52" rx="2" width="218" x="11" y="6" />
    {screws.map(({ x, y }) => (
      <circle className="fill-foreground/72 stroke-none" cx={x} cy={y} key={`${x}-${y}`} r="1.75" />
    ))}
    {drives.map(({ x, y }) => (
      <g className="stroke-foreground/32" key={`${x}-${y}`}>
        <rect className="fill-muted stroke-1" height="13" rx="2" width="44" x={x} y={y} />
        <path d={`M${x + 38} ${y + 3.5}v6`} strokeLinecap="round" />
      </g>
    ))}
    <circle cx="215.5" cy="18" r="4.5" />
    <path className="stroke-foreground/32" d="M211 32h9M211 37h9" strokeLinecap="round" />
    <rect className="fill-foreground/72 stroke-none" height="5" rx="1" width="9" x="211" y="44" />
  </svg>
);

const PartCard = () => (
  <div className="flex flex-col gap-3">
    <div className="-mx-3 -mt-3 flex h-30 items-center justify-center rounded-md bg-muted">
      <ServerFront />
    </div>
    <div className="flex items-baseline justify-between gap-3">
      <div>
        <p className="font-semibold text-base leading-5">Rack server, 2U</p>
        <p className="text-muted-foreground">SR-220, {total} in stock</p>
      </div>
      <p className="font-semibold tabular-nums">€5,800</p>
    </div>
    <dl className="grid grid-cols-4 gap-2 border-t pt-2.5">
      {stock.map(({ site, pieces }) => (
        <div className="flex flex-col-reverse" key={site}>
          <dt className="text-muted-foreground text-xs">{site}</dt>
          <dd className="font-medium tabular-nums">{pieces}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export function PreviewCard8() {
  const [done, setDone] = useState(false);

  return (
    <div className="flex w-full max-w-82 items-center gap-2.5 text-sm">
      <Checkbox aria-labelledby="mount-server" checked={done} onCheckedChange={setDone} />
      <p className={done ? 'text-muted-foreground line-through' : undefined} id="mount-server">
        Mount{' '}
        <PreviewCard>
          <PreviewCardTrigger className={linkClassName} href="#sr-220">
            Rack server, 2U
          </PreviewCardTrigger>
          <PreviewCardPopup align="start" className="w-74">
            <PartCard />
          </PreviewCardPopup>
        </PreviewCard>{' '}
        in rack A3
      </p>
    </div>
  );
}
