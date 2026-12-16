'use client';

import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Progress } from '@/registry/default/ui/progress';
import { ToastPrimitive, ToastProvider } from '@/registry/default/ui/toast';

const toastId = 'box-is-in';
const serials = ['SN-7731-0050', 'SN-7731-0051', 'SN-7731-0052', 'SN-7731-0053'];
const scannedBefore = 2;

// The phone is an app of its own, so it has its own toasts.
const phoneToasts = ToastPrimitive.createToastManager();

const StatusBar = () => (
  <div
    aria-hidden="true"
    className="absolute inset-x-0 top-0 flex h-9 items-center justify-between px-5"
  >
    <span className="font-semibold text-sm">14:32</span>
    <svg className="fill-none stroke-foreground" height="12" viewBox="0 0 22 12" width="22">
      <rect height="11" rx="3" width="18" x=".5" y=".5" />
      <rect
        className="fill-foreground stroke-none"
        height="7"
        rx="1.5"
        width="11"
        x="2.5"
        y="2.5"
      />
      <path d="M21 4.5v3" strokeLinecap="round" strokeWidth="1.5" />
    </svg>
  </div>
);

// A box on the floor, its label, and the corners of the scanner around it.
const Camera = () => (
  <svg aria-hidden="true" className="block h-auto w-full" viewBox="0 0 246 330">
    <path className="fill-foreground/32" d="M0 0h246v330H0Z" />
    <path className="fill-foreground/16" d="M0 280h246v50H0Z" />
    <path className="fill-background/48" d="M22 140 46 116h154l24 24Z" />
    <path className="fill-background/32" d="M22 140h202v154H22Z" />
    <path className="fill-foreground/8" d="M112 116h22l4 24v34h-30v-34Z" />
    <rect className="fill-background" height="76" rx="3" width="114" x="66" y="186" />
    <path
      className="fill-none stroke-foreground"
      d="M79 215h88"
      strokeDasharray="3 2 1 2 2 2 4 2 1 2 3 2 2 2 1 2 4 2 2 2 1 2"
      strokeWidth="38"
    />
    <path
      className="fill-none stroke-foreground/24"
      d="M81 244h56M81 252h32"
      strokeLinecap="round"
      strokeWidth="4"
    />
    <path
      className="fill-none stroke-white"
      d="M54 190v-8a8 8 0 0 1 8-8h8M176 174h8a8 8 0 0 1 8 8v8M192 258v8a8 8 0 0 1-8 8h-8M70 274h-8a8 8 0 0 1-8-8v-8"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="3"
    />
  </svg>
);

const Order = () => {
  const [count, setCount] = useState(scannedBefore);
  const serial = serials.at(count);

  const scan = () => {
    setCount(count + 1);
    phoneToasts.add({
      id: toastId,
      type: 'success',
      title: `${serial} is in`,
      description: 'Rack server, 1U',
    });
  };
  const startOver = () => {
    setCount(scannedBefore);
    phoneToasts.close(toastId);
  };

  return (
    <div className="flex flex-col gap-3 px-4 pt-4">
      <div className="flex justify-between gap-4 text-sm leading-5">
        <p className="font-semibold">PO-48219</p>
        <p aria-live="polite" className="text-muted-foreground tabular-nums">
          {count} of {serials.length} in
        </p>
      </div>
      <Progress
        aria-label="Boxes that are in"
        getAriaValueText={() => `${count} of ${serials.length}`}
        max={serials.length}
        value={count}
      />
      <Button
        onClick={serial === undefined ? startOver : scan}
        variant={serial === undefined ? 'outline' : 'default'}
      >
        {serial === undefined ? 'Start over' : 'Scan the next box'}
      </Button>
    </div>
  );
};

export function Toast22() {
  const dock = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full max-w-65 rounded-[2.375rem] border bg-background p-1.5 shadow-lg/5">
      <div className="relative overflow-hidden rounded-[calc(2.375rem-7px)]">
        <Camera />
        <StatusBar />
        <Order />
        <div aria-hidden="true" className="mx-auto mt-6 mb-2 h-1 w-21 rounded-full bg-foreground" />
        {/* The toasts stand below the status bar. With contain they keep to the phone and not to the window. */}
        <div
          className="absolute inset-x-0 top-7.5 contain-layout **:data-[slot=toast-viewport]:[--toast-inset:--spacing(3)]"
          ref={dock}
        />
        <ToastProvider
          portalProps={{ container: dock }}
          position="top-center"
          toastManager={phoneToasts}
        />
      </div>
    </div>
  );
}
