'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

const copiedTime = 2000;

const note = `The disk in slot 3 had too many read errors. Swapped it for a new SSD, 960 GB, and started the rebuild at 08:20.

The rebuild was done at 10:45. No alert since then. The old disk is in the box for wiping, shelf B2.`;

const CopyNote = () => {
  const [isCopied, setIsCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(note);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), copiedTime);
  };

  return (
    <Button
      className="min-w-26 sm:min-w-23"
      icon={isCopied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
      onClick={copy}
      variant="outline"
    >
      <span aria-live="polite">{isCopied ? 'Copied' : 'Copy'}</span>
    </Button>
  );
};

const Head = () => (
  <div className="flex items-start justify-between gap-3">
    <div>
      <p className="font-semibold text-base leading-6">Disk alert in rack A4</p>
      <p className="text-muted-foreground text-sm leading-5">Rack server, 2U · SR-220, Hall 1</p>
    </div>
    <Badge size="lg" variant="success">
      Closed 15 Dec
    </Badge>
  </div>
);

const Foot = () => (
  <div className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)]">
      <AvatarFallback className="bg-citron-400/12 text-[.625rem] text-citron-700 dark:bg-citron-300/16 dark:text-citron-300">
        AK
      </AvatarFallback>
    </Avatar>
    <p className="min-w-0 flex-1 text-muted-foreground text-sm">Anton Klymko, 11:10</p>
    <CopyNote />
  </div>
);

export function Textarea19() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Head />
      <Field>
        <div className="flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <FieldLabel>What fixed it</FieldLabel>
          <FieldDescription>Closed, so read only</FieldDescription>
        </div>
        {/* Read only, not disabled: the words keep their full ink and can still be picked. */}
        <Textarea
          className="bg-muted shadow-none before:hidden dark:bg-muted"
          readOnly
          value={note}
        />
      </Field>
      <Foot />
    </div>
  );
}
