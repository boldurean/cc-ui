'use client';

import { CheckIcon, CopyIcon, LockIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const orderNumber = 'PO-48213';

const facts = [
  { label: 'Supplier', value: 'Hartmann' },
  { label: 'Deliver to', value: 'Dublin' },
  { label: 'Arrives', value: 'Today, 14:00 – 16:00' },
  { label: 'Ordered by', value: 'Vasilii Boldurean' },
  { label: 'Total', value: '€1,140' },
];

const CopyNumber = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Button
        aria-label="Copy the order number"
        className="-my-1 text-muted-foreground"
        onClick={copy}
        size="icon-xs"
        variant="ghost"
      >
        {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      </Button>
      <output className="sr-only">{copied ? 'Copied' : ''}</output>
    </>
  );
};

type ReadFieldProps = { label: string; className?: string; children: ReactNode };

// There is nothing to type in here, so the label is a term and the value is its text.
const ReadField = ({ label, className = '', children }: ReadFieldProps) => (
  <Field className={`min-w-0 gap-0.5 ${className}`}>
    <FieldLabel
      className="font-normal text-muted-foreground leading-5 sm:leading-5"
      nativeLabel={false}
      render={<dt />}
    >
      {label}
    </FieldLabel>
    <dd className="flex items-center gap-1 font-medium text-base leading-5 sm:text-sm">
      {children}
    </dd>
  </Field>
);

export function Field20() {
  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>Order</CardTitle>
        <CardAction>
          <Badge variant="info">On its way</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <dl className="grid grid-cols-2 gap-x-3 gap-y-4 @max-3xs:grid-cols-1">
          <ReadField label="Number">
            <span className="tabular-nums">{orderNumber}</span>
            <CopyNumber />
          </ReadField>
          {facts.map(({ label, value }) => (
            <ReadField key={label} label={label}>
              {value}
            </ReadField>
          ))}
          <ReadField className="col-span-full" label="Note for the field engineer">
            Bring it to Hall 2, the warehouse is full until Friday
          </ReadField>
        </dl>
      </CardPanel>
      <CardFooter>
        <CardDescription className="flex items-center gap-2">
          <LockIcon aria-hidden="true" className="size-4 shrink-0" />
          Sent, so it can’t be changed
        </CardDescription>
        <Button variant="outline">Order again</Button>
      </CardFooter>
    </Card>
  );
}
