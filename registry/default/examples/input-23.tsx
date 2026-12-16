'use client';

import { ScanBarcodeIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

const serverCode = '2004820401205';

const answers = {
  found: {
    hint: 'Scanned just now',
    name: 'Rack server, 1U',
    note: 'SR-110 · Serial SN-204812 · Rack B4',
  },
  waiting: {
    hint: 'Waiting for a code',
    name: 'No device yet',
    note: `Scan the barcode or type its ${serverCode.length} digits`,
  },
  unknown: {
    hint: 'Not found',
    name: 'No device has this number',
    note: 'Check the digits or scan it again',
  },
} as const;

type Answer = keyof typeof answers;

const answerOf = (code: string): Answer => {
  if (code === serverCode) return 'found';
  return code.length < serverCode.length ? 'waiting' : 'unknown';
};

const digitsOf = (text: string) => text.replace(/\D/g, '').slice(0, serverCode.length);

const ServerDrawing = () => (
  <svg
    aria-hidden="true"
    className="fill-background stroke-muted-foreground"
    height="28"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.25"
    viewBox="0 0 32 28"
    width="32"
  >
    <path d="M1.5 9h3v10h-3zM27.5 9h3v10h-3zM4.5 9h23v10h-23z" />
    <path d="M7.5 12v4M10.5 12v4M13.5 12v4M16.5 12v4" />
    <circle className="fill-muted-foreground stroke-none" cx="23.5" cy="14" r="1.25" />
  </svg>
);

const Device = ({ answer }: { answer: Answer }) => (
  <div aria-live="polite" className="flex min-h-16 items-center gap-3 border-t py-2 ps-3 pe-4">
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted @max-sm:hidden ${answer === 'found' ? '' : 'opacity-50'}`}
    >
      <ServerDrawing />
    </span>
    <div className="min-w-0 flex-1">
      <p className="font-medium text-sm leading-5">{answers[answer].name}</p>
      <p className="text-muted-foreground text-xs leading-4">{answers[answer].note}</p>
    </div>
    {answer === 'found' && <Badge variant="success">On PO-48216</Badge>}
  </div>
);

export function Input23() {
  const [code, setCode] = useState(serverCode);
  const answer = answerOf(code);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Goods in</FrameTitle>
        <p className="text-muted-foreground text-sm">Box 2 of 3</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <Field className="p-3">
          <FieldLabel>Barcode</FieldLabel>
          <InputGroup>
            <InputGroupInput
              autoComplete="off"
              className="tabular-nums"
              inputMode="numeric"
              // A scanner types like a keyboard, so the next code replaces this one.
              onFocus={(event) => event.currentTarget.select()}
              onValueChange={(text) => setCode(digitsOf(text))}
              value={code}
            />
            <InputGroupAddon>
              <ScanBarcodeIcon aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupAddon align="inline-end" className="@max-sm:hidden">
              <InputGroupText aria-live="polite" className="text-xs">
                {answers[answer].hint}
              </InputGroupText>
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <Device answer={answer} />
      </FramePanel>
    </Frame>
  );
}
