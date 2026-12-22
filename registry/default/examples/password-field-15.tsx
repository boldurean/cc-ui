'use client';

import { CheckIcon, CopyIcon, PrinterIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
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
import { PasswordField } from '@/registry/default/ui/password-field';

const network = 'dublin-guests';
const password = 'coffee lamp 28';

const CopyButton = ({ name, value }: { name: string; value: string }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
  };

  return (
    <>
      <Button aria-label={`Copy the ${name}`} onClick={copy} size="icon" variant="outline">
        {copied ? (
          <CheckIcon aria-hidden="true" className="text-success-foreground" />
        ) : (
          <CopyIcon aria-hidden="true" />
        )}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? `The ${name} is copied` : ''}
      </span>
    </>
  );
};

export function PasswordField15() {
  const [printed, setPrinted] = useState(false);

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Wi-Fi for guests</CardTitle>
        <CardDescription>Dublin, floor 2</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <Field>
          <FieldLabel>Network</FieldLabel>
          <div className="flex w-full gap-2">
            <Input className="min-w-0 flex-1" readOnly value={network} />
            <CopyButton name="network" value={network} />
          </div>
        </Field>
        <Field>
          <FieldLabel>Password</FieldLabel>
          <div className="flex w-full gap-2">
            <PasswordField
              autoComplete="off"
              className="flex-1"
              defaultRevealed
              readOnly
              value={password}
            />
            <CopyButton name="password" value={password} />
          </div>
          <FieldDescription>Works until Monday, 21 December.</FieldDescription>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button
          icon={<PrinterIcon aria-hidden="true" />}
          onClick={() => setPrinted(true)}
          variant="outline"
        >
          <span aria-live="polite">{printed ? 'Sent to the printer' : 'Print a sign'}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
