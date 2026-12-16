'use client';

import { InfoIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';
import { Popover, PopoverPopup, PopoverTrigger } from '@/registry/default/ui/popover';

export function InputGroup7() {
  return (
    <Field>
      <FieldLabel>New password</FieldLabel>
      <InputGroup>
        <InputGroupInput autoComplete="new-password" type="password" />
        <InputGroupAddon align="inline-end">
          <Popover>
            <PopoverTrigger
              openOnHover
              render={<Button aria-label="Why 12 characters" size="icon-xs" variant="ghost" />}
            >
              <InfoIcon aria-hidden="true" />
            </PopoverTrigger>
            <PopoverPopup side="top" tooltipStyle>
              <p>A long password is harder to guess</p>
            </PopoverPopup>
          </Popover>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>At least 12 characters</FieldDescription>
    </Field>
  );
}
