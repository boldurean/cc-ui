'use client';

import { FramePanel } from '@/registry/default/ui/frame';
import { Meter } from '@/registry/default/ui/meter';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const score = 4.8;
const steps = [1, 2, 3, 4, 5];

const facts = [
  { name: 'Last delivery', value: '11 December, on time' },
  { name: 'Open orders', value: '4 for €2,590' },
];

const filled = (step: number) => Math.min(1, Math.max(0, score - step + 1)) * 100;

const Score = () => (
  <Meter
    aria-label="Score"
    getAriaValueText={() => `${score} out of ${steps.length}`}
    max={steps.length}
    value={score}
  >
    <div aria-hidden="true" className="flex gap-1">
      {steps.map((step) => (
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10" key={step}>
          <span
            className="block h-full rounded-full bg-primary"
            style={{ width: `${filled(step)}%` }}
          />
        </span>
      ))}
    </div>
  </Meter>
);

const SupplierCard = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-lg border bg-muted font-semibold text-base"
      >
        H
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-base leading-5">Hartmann</p>
        <p className="text-muted-foreground">Servers, racks, cables</p>
      </div>
      <p className="font-bold text-3xl tabular-nums">{score}</p>
    </div>
    <div className="flex flex-col gap-1.5">
      <Score />
      <p className="text-muted-foreground text-xs">Out of 5, from 214 orders this year</p>
    </div>
    <dl className="flex flex-col gap-2 border-t pt-3">
      {facts.map(({ name, value }) => (
        <div className="flex justify-between gap-4" key={name}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="text-end tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export function PreviewCard9() {
  return (
    <FramePanel className="w-full max-w-82 p-0 text-sm">
      <ul aria-label="Offers">
        <li className="flex h-11 items-center justify-between gap-3 px-4">
          Northlink
          <span className="text-muted-foreground tabular-nums">€3.20 each</span>
        </li>
        <li className="flex h-11 items-center justify-between gap-3 border-t px-4">
          <PreviewCard>
            <PreviewCardTrigger className={linkClassName} href="#hartmann">
              Hartmann
            </PreviewCardTrigger>
            <PreviewCardPopup align="start" className="w-74" sideOffset={8}>
              <SupplierCard />
            </PreviewCardPopup>
          </PreviewCard>
          <span className="text-muted-foreground tabular-nums">€2.60 each</span>
        </li>
      </ul>
    </FramePanel>
  );
}
