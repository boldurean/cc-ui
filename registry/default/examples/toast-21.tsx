'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { anchoredToastManager } from '@/registry/default/ui/toast';

const toastId = 'serial-number-copied';
const serial = 'SN-7731-0048';

const facts = [
  { name: 'Part number', value: 'SR-110' },
  { name: 'Bought', value: '12 March 2025' },
  { name: 'Support until', value: '12 March 2028' },
];

// Where each disk starts, and the holes in the ears that hold the server in its rack.
const disks = [22, 40, 58, 76, 94, 112, 130, 148];
const ears = [1, 201];

const ServerDrawing = () => (
  <svg
    aria-hidden="true"
    className="h-auto w-full max-w-54 fill-background stroke-muted-foreground"
    viewBox="0 0 216 72"
  >
    {ears.map((x) => (
      <g key={x}>
        <rect height="32" rx="2" width="14" x={x} y="20" />
        <circle cx={x + 7} cy="28" r="2" />
        <circle cx={x + 7} cy="44" r="2" />
      </g>
    ))}
    <rect height="40" rx="3" width="186" x="15" y="16" />
    <g className="fill-muted stroke-muted-foreground/72">
      {disks.map((x) => (
        <rect height="26" key={x} rx="2" width="15" x={x} y="23" />
      ))}
      <path d="M172 27h20M172 33h20M172 39h20" strokeLinecap="round" />
    </g>
    <g className="fill-muted-foreground/72 stroke-none">
      <circle cx="174" cy="46" r="2" />
      <circle cx="182" cy="46" r="2" />
    </g>
  </svg>
);

const CopyButton = () => {
  const button = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => () => anchoredToastManager.close(toastId), []);

  const copy = () => {
    navigator.clipboard.writeText(serial);
    setCopied(true);
    anchoredToastManager.add({
      id: toastId,
      title: 'Copied',
      timeout: 2000,
      data: { tooltipStyle: true },
      positionerProps: { anchor: button.current },
      // The tick goes together with the toast.
      onClose: () => setCopied(false),
    });
  };

  return (
    <Button
      aria-label="Copy serial number"
      onClick={copy}
      ref={button}
      size="icon-xs"
      variant="ghost"
    >
      {copied ? (
        <CheckIcon aria-hidden="true" className="text-success-foreground" />
      ) : (
        <CopyIcon aria-hidden="true" />
      )}
    </Button>
  );
};

export function Toast21() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rack server, 1U</CardTitle>
        <CardDescription>Dublin, rack B2, place 14</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4 pb-2">
        <div className="flex h-40 items-center justify-center rounded-lg bg-muted px-4">
          <ServerDrawing />
        </div>
        <Field>
          <FieldLabel>Serial number</FieldLabel>
          <InputGroup>
            <InputGroupInput autoComplete="off" readOnly spellCheck={false} value={serial} />
            <InputGroupAddon align="inline-end">
              <CopyButton />
            </InputGroupAddon>
          </InputGroup>
        </Field>
        <dl className="text-sm">
          {facts.map(({ name, value }) => (
            <div
              className="flex justify-between gap-4 border-t py-3 leading-5 first:border-t-0"
              key={name}
            >
              <dt className="font-medium">{name}</dt>
              <dd className="text-right tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardPanel>
    </Card>
  );
}
