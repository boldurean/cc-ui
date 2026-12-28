'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { writeToClipboard } from '@/registry/default/hooks/use-copy';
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
const answers = {
  copied: { said: 'Order number copied', tip: 'Copied' },
  failed: { said: 'Order number not copied', tip: 'Not copied' },
};
const answerMs = 2000;

const CopyButton = () => {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState<keyof typeof answers | null>(null);

  useEffect(() => {
    if (answer === null) return undefined;
    const timer = window.setTimeout(() => setOpen(false), answerMs);
    return () => window.clearTimeout(timer);
  }, [answer]);

  const copy = async () => {
    const worked = await writeToClipboard(orderNumber);
    setAnswer(worked ? 'copied' : 'failed');
    setOpen(true);
  };

  const resetWhenClosed = (isOpen: boolean) => {
    if (!isOpen) setAnswer(null);
  };

  return (
    <>
      <Tooltip onOpenChange={setOpen} onOpenChangeComplete={resetWhenClosed} open={open}>
        <TooltipTrigger
          closeOnClick={false}
          render={<Button aria-label={copyWords} onClick={copy} size="icon-xs" variant="ghost" />}
        >
          {answer === 'copied' ? (
            <CheckIcon aria-hidden="true" className="text-success-foreground" />
          ) : (
            <CopyIcon aria-hidden="true" />
          )}
        </TooltipTrigger>
        <TooltipPopup>{answer === null ? copyWords : answers[answer].tip}</TooltipPopup>
      </Tooltip>
      <output className="sr-only">{answer === null ? '' : answers[answer].said}</output>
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
