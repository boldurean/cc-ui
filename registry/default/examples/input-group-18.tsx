'use client';

import { useState } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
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
  const [checked, setChecked] = useState(false);
  const price = readPrice(text);
  const wrong = checked && price === null;

  // A price turns red only after people leave the box, and back as soon as it is right.
  const type = (next: string) => {
    setText(next);
    setChecked(checked && readPrice(next) === null);
  };
  const check = () => {
    setText(price?.toFixed(2) ?? text);
    setChecked(price === null);
  };

  return (
    <Field className="w-full max-w-82" invalid={wrong}>
      <FieldLabel>Price per piece</FieldLabel>
      <InputGroup>
        <InputGroupInput
          autoComplete="off"
          inputMode="decimal"
          onBlur={check}
          onValueChange={type}
          value={text}
        />
        <InputGroupAddon>
          <InputGroupText>€</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>EUR</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <div aria-live="polite">
        {wrong ? (
          <FieldError match>Type a price such as 4.00</FieldError>
        ) : (
          <FieldDescription className="tabular-nums">
            {price === null
              ? 'Type a price such as 4.00'
              : `${pieces} patch cables make €${(pieces * price).toLocaleString('en', cents)}`}
          </FieldDescription>
        )}
      </div>
    </Field>
  );
}
