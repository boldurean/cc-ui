'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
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
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const orderNumber = 'PO-48213';
const copyWords = 'Copy order number';
const copiedMs = 2000;

const CopyButton = () => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setOpen(false), copiedMs);
    return () => window.clearTimeout(timer);
  }, [copied]);

  // Opens by hand, so a quick press and a finger see the answer too.
  const copy = async () => {
    await navigator.clipboard.writeText(orderNumber);
    setCopied(true);
    setOpen(true);
  };

  // The words go back only when the tooltip is gone, so they never change while it fades.
  const resetWhenClosed = (isOpen: boolean) => {
    if (!isOpen) setCopied(false);
  };

  return (
    <>
      <Tooltip onOpenChange={setOpen} onOpenChangeComplete={resetWhenClosed} open={open}>
        <TooltipTrigger
          closeOnClick={false}
          render={<Button aria-label={copyWords} onClick={copy} size="icon-xs" variant="ghost" />}
        >
          {copied ? (
            <CheckIcon aria-hidden="true" className="text-success-foreground" />
          ) : (
            <CopyIcon aria-hidden="true" />
          )}
        </TooltipTrigger>
        <TooltipPopup>{copied ? 'Copied' : copyWords}</TooltipPopup>
      </Tooltip>
      <output className="sr-only">{copied ? 'Order number copied' : ''}</output>
    </>
  );
};

export function Tooltip16() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order sent to Hartmann</CardTitle>
      </CardHeader>
      <CardPanel>
        <Field>
          <FieldLabel>Order number</FieldLabel>
          <InputGroup>
            <InputGroupInput autoComplete="off" readOnly spellCheck={false} value={orderNumber} />
            <InputGroupAddon align="inline-end">
              <CopyButton />
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </CardPanel>
      <CardFooter>
        <CardDescription>Rack server, 2U · €5,800</CardDescription>
        <Button variant="outline">Open order</Button>
      </CardFooter>
    </Card>
  );
}
