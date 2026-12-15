'use client';

import { ArrowUpRightIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Badge, type BadgeProps } from '@/registry/default/ui/badge';

const driveSlots = [29, 56, 83, 110, 137, 164, 191, 218];

const ServerDrawing = () => (
  <svg aria-hidden="true" className="w-full max-w-80" fill="none" viewBox="0 0 320 56">
    <rect
      className="fill-background stroke-muted-foreground"
      height="54"
      rx="5"
      strokeWidth="1.5"
      width="318"
      x="1"
      y="1"
    />
    <path className="stroke-muted-foreground" d="M17 1v54M303 1v54" />
    <g className="fill-muted stroke-muted-foreground/64">
      {driveSlots.map((x) => (
        <rect height="36" key={x} rx="2" width="21" x={x} y="10" />
      ))}
      <rect height="13" rx="2" width="36" x="254" y="33" />
      <path d="M254 13h20M254 18h20M254 23h20" strokeLinecap="round" strokeWidth="1.5" />
    </g>
    <circle className="fill-success" cx="286" cy="18" r="3" />
  </svg>
);

const SerialLink = ({ number, ...props }: BadgeProps & { number: string }) => (
  <Badge
    {...props}
    render={({ children, ...linkProps }) => (
      <a {...linkProps} href={`#${number}`}>
        {children}
      </a>
    )}
    size="lg"
  >
    {number}
    <ArrowUpRightIcon aria-hidden="true" />
  </Badge>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex min-h-9 items-center justify-between gap-4 border-t py-1.5">
    <dt className="text-muted-foreground">{name}</dt>
    <dd className="text-end">{children}</dd>
  </div>
);

export function Badge19() {
  return (
    <div className="w-full max-w-md rounded-2xl border bg-background p-3 pb-1 shadow-xs/5">
      <div className="flex h-22 items-center justify-center rounded-lg bg-muted px-4">
        <ServerDrawing />
      </div>
      <div className="px-1 pt-3 text-sm">
        <div className="flex items-center justify-between gap-4 pb-2.5">
          <p className="font-semibold text-base">Rack server, 2U</p>
          <p className="text-muted-foreground">SR-220</p>
        </div>
        <dl>
          <Fact name="Place">Dublin, rack A4</Fact>
          <Fact name="Serial number">
            <SerialLink
              className="underline underline-offset-2"
              number="SN-7204-4418"
              variant="cobalt"
            />
          </Fact>
          <Fact name="Took the place of">
            <SerialLink number="SN-5110-0932" variant="outline" />
          </Fact>
          <Fact name="Support">Until 30 June 2028</Fact>
        </dl>
      </div>
    </div>
  );
}
