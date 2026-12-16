'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';

const pieces = 2;
const price = 1850;
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;

const orderFormat = '[Pp][Oo]-[0-9]{5}';
const isOrderNumber = (text: string) => new RegExp(`^${orderFormat}$`).test(text);

const OrderNumberField = () => {
  const [order, setOrder] = useState('');

  return (
    <Field validationMode="onBlur">
      <FieldLabel className="w-full justify-between">
        PO number <span className="font-normal text-muted-foreground text-xs">Optional</span>
      </FieldLabel>
      <Input
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        onValueChange={setOrder}
        pattern={orderFormat}
        placeholder="e.g. PO-48213"
        spellCheck={false}
        value={order}
      />
      <div aria-live="polite">
        <FieldDescription className="data-invalid:hidden">
          {isOrderNumber(order)
            ? 'Northlink puts it on the invoice.'
            : 'Fergal Coffey adds it before Friday.'}
        </FieldDescription>
        <FieldError match="patternMismatch">Use the format PO-12345.</FieldError>
      </div>
    </Field>
  );
};

export function Field27() {
  return (
    <Form className="w-full max-w-82" onSubmit={(event) => event.preventDefault()}>
      <Frame>
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FrameTitle>Order for Cork</FrameTitle>
          <p className="text-muted-foreground text-sm">Northlink</p>
        </FrameHeader>
        <FramePanel className="flex items-center justify-between gap-4 px-4 py-2.5">
          <div>
            <p className="font-medium text-sm leading-5">Firewall</p>
            <p className="text-muted-foreground text-xs leading-4 tabular-nums">
              {pieces} × {euros(price)}
            </p>
          </div>
          <p className="font-semibold text-sm tabular-nums">{euros(pieces * price)}</p>
        </FramePanel>
        <FramePanel className="px-4 py-4.5">
          <OrderNumberField />
        </FramePanel>
        <FrameFooter className="px-1 pt-2 pb-1">
          <Button className="w-full" type="submit">
            Send order
          </Button>
        </FrameFooter>
      </Frame>
    </Form>
  );
}
