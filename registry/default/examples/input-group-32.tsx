'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useCopy } from '@/registry/default/hooks/use-copy';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

const link = 'example.com/orders/48213';

const said = { copied: 'Copied', failed: 'Not copied', idle: '' };

export function InputGroup32() {
  const { copy, state } = useCopy();

  return (
    <Field>
      <FieldLabel>Link to the order</FieldLabel>
      <InputGroup>
        <InputGroupInput readOnly value={link} />
        <InputGroupAddon align="inline-end">
          <Button
            aria-label="Copy the link"
            onClick={() => copy(`https://${link}`)}
            size="icon-xs"
            variant="ghost"
          >
            {state === 'copied' ? (
              <CheckIcon aria-hidden="true" />
            ) : (
              <CopyIcon aria-hidden="true" />
            )}
          </Button>
        </InputGroupAddon>
      </InputGroup>
      <output className="sr-only">{said[state]}</output>
    </Field>
  );
}
