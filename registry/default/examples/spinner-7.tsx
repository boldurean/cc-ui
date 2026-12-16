'use client';

import { CheckIcon, XIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Spinner } from '@/registry/default/ui/spinner';

const labels = {
  server: { name: 'Rack server, 2U', serial: 'SN-7731-0048', rack: 'Rack B2', next: 'firewall' },
  firewall: { name: 'Firewall', serial: 'SN-2204-0615', rack: 'Rack A8', next: 'storage' },
  storage: { name: 'Storage, 4U', serial: 'SN-5386-0127', rack: 'Rack D6', next: 'server' },
} as const;

type LabelId = keyof typeof labels;

const answerTime = 3500;

// Each digit becomes a bar of 1 to 3 px with a gap of 2 px, so every serial number looks different.
const barsOf = (serial: string) =>
  [...serial.replaceAll(/\D/g, '')].map((digit) => `${(Number(digit) % 3) + 1} 2`).join(' ');

const DeviceLabel = ({ name, serial }: { name: string; serial: string }) => (
  <div className="flex w-38 flex-col gap-1.5 rounded-sm bg-foreground p-3 text-background text-xs leading-4">
    <p className="font-semibold">{name}</p>
    <svg aria-hidden="true" className="h-8.5 w-32" viewBox="0 0 128 34">
      <path d="M0 17H128" stroke="currentColor" strokeDasharray={barsOf(serial)} strokeWidth="34" />
    </svg>
    <p className="tabular-nums">{serial}</p>
  </div>
);

const Corners = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 size-full fill-none stroke-3 stroke-success-foreground"
    viewBox="0 0 180 136"
  >
    <path
      d="M2 22V12A10 10 0 0 1 12 2h10M158 2h10a10 10 0 0 1 10 10v10M178 114v10a10 10 0 0 1-10 10h-10M22 134H12a10 10 0 0 1-10-10v-10"
      strokeLinecap="round"
    />
  </svg>
);

const Answer = ({ rack }: { rack: string | null }) => (
  <span aria-live="polite" className="font-medium text-sm">
    {rack === null ? (
      <Spinner aria-label="Finding its rack" className="flex-row gap-2.5" showLabel />
    ) : (
      <span className="flex items-center gap-2">
        <CheckIcon aria-hidden="true" className="size-4 text-success-foreground" />
        {rack}
      </span>
    )}
  </span>
);

export function Spinner7() {
  const [id, setId] = useState<LabelId>('server');
  const [found, setFound] = useState(false);
  const answer = useRef<HTMLDivElement>(null);
  const { name, serial, rack, next } = labels[id];

  useEffect(() => {
    if (found) return undefined;
    const timer = window.setTimeout(() => setFound(true), answerTime);
    return () => window.clearTimeout(timer);
  }, [found]);

  // The pressed button goes away, so the focus moves to the answer it stood in.
  const scanNext = () => {
    answer.current?.focus();
    setId(next);
    setFound(false);
  };

  // A camera picture is dark in both themes.
  return (
    <div className="dark w-58 rounded-[2.125rem] bg-background p-1.5 text-foreground shadow-lg/10 ring-1 ring-foreground/16">
      <div className="flex h-92 flex-col items-center justify-between rounded-[1.75rem] bg-foreground/24 pt-3.5 pb-4.5">
        <div className="flex w-full items-center justify-between ps-5 pe-3.5">
          <p className="font-semibold text-sm">Scan a label</p>
          <Button aria-label="Close the camera" size="icon-sm" variant="ghost">
            <XIcon aria-hidden="true" />
          </Button>
        </div>
        <div className="relative grid h-34 w-45 place-items-center">
          <DeviceLabel name={name} serial={serial} />
          <Corners />
        </div>
        <div
          className={`flex h-10 items-center gap-3 rounded-full bg-background ps-4 outline-none focus-visible:ring-2 focus-visible:ring-ring ${found ? 'pe-1.5' : 'pe-4'}`}
          ref={answer}
          tabIndex={-1}
        >
          <Answer rack={found ? rack : null} />
          {found && (
            <Button className="rounded-full" onClick={scanNext} size="sm" variant="secondary">
              Scan next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
