'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

const limit = 40;

const Barcode = () => (
  <svg
    aria-hidden="true"
    className="shrink-0 fill-foreground"
    height="40"
    viewBox="0 0 48 40"
    width="48"
  >
    <path d="M0 0h3v40H0zM5 0h1v40H5zM9 0h2v40H9zM13 0h4v40h-4zM19 0h1v40h-1zM22 0h2v40h-2zM27 0h1v40h-1zM30 0h4v40h-4zM36 0h1v40h-1zM39 0h2v40h-2zM43 0h1v40h-1zM46 0h2v40h-2z" />
  </svg>
);

const RackLabel = ({ text }: { text: string }) => (
  <div className="flex justify-center rounded-lg bg-muted p-4">
    <div className="flex w-full max-w-60 items-center justify-between gap-3 rounded-sm border bg-background px-3.5 py-2.5">
      <div className="wrap-anywhere min-w-0">
        <p className="font-bold text-2xl leading-7">B4</p>
        <p className="min-h-4 text-xs leading-4">{text}</p>
      </div>
      <Barcode />
    </div>
  </div>
);

export function Input15() {
  const [text, setText] = useState('Hall 1, network, storage');
  const [printed, setPrinted] = useState<string>();

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Print a rack label</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-3.5">
        <Field>
          <div className="flex w-full items-center justify-between gap-4">
            <FieldLabel>Text under the number</FieldLabel>
            <FieldDescription aria-live="polite" className="shrink-0 tabular-nums">
              {text.length} of {limit}
            </FieldDescription>
          </div>
          <Input autoComplete="off" maxLength={limit} onValueChange={setText} value={text} />
        </Field>
        <RackLabel text={text} />
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {printed === text ? '1 label is printing' : '1 label'}
        </CardDescription>
        <Button onClick={() => setPrinted(text)} variant="outline">
          Print
        </Button>
      </CardFooter>
    </Card>
  );
}
