'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const link = 'example.com/orders/48213';

export function InputGroup32() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(`https://${link}`);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Field>
      <FieldLabel>Link to the order</FieldLabel>
      <InputGroup>
        <InputGroupInput readOnly value={link} />
        <InputGroupAddon align="inline-end">
          <Button aria-label="Copy the link" onClick={copy} size="icon-xs" variant="ghost">
            {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <output className="sr-only">{copied ? 'Copied' : ''}</output>
    </Field>
  );
}
