'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

const pieces = 120;
const cents = { maximumFractionDigits: 2, minimumFractionDigits: 2 };

const readPrice = (text: string) =>
  /^\d+([.,]\d{0,2})?$/.test(text.trim()) ? Number(text.trim().replace(',', '.')) : null;

export function InputGroup18() {
  const [text, setText] = useState('4.00');
  const price = readPrice(text);

  return (
    <Field className="w-full max-w-82" invalid={price === null}>
      <FieldLabel>Price per piece</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <InputGroupText>€</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput
          autoComplete="off"
          inputMode="decimal"
          onBlur={() => setText(price?.toFixed(2) ?? text)}
          onValueChange={setText}
          value={text}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupText>EUR</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription aria-live="polite" className="tabular-nums">
        {price === null
          ? 'Type a price such as 4.00'
          : `${pieces} patch cables make €${(pieces * price).toLocaleString('en', cents)}`}
      </FieldDescription>
    </Field>
  );
}
