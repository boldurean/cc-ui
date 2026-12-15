'use client';

import { useState } from 'react';
import { z } from 'zod';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldCard, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form, type FormPrimitive } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

// One schema checks the whole form. The same schema can run again on the server.
const deliveryRequest = z.object({
  costCentre: z
    .string()
    .trim()
    .regex(/^CC-\d{4}$/, 'Use the form CC-1234.'),
  quantity: z.coerce
    .number('Enter a number.')
    .int('Enter a whole number.')
    .positive('Order at least 1.')
    .max(500, 'Order at most 500. Split bigger orders.'),
});

type Errors = Record<string, string[]>;

// Keeps the fields that have messages, in the shape the form takes.
const toErrors = (fieldErrors: Record<string, string[] | undefined>): Errors =>
  Object.fromEntries(
    Object.entries(fieldErrors).flatMap(([name, messages]) =>
      messages === undefined ? [] : [[name, messages]]
    )
  );

// Stands in for a request to your server, which answers with errors by field name.
const submitRequest = async (values: FormPrimitive.Values): Promise<Errors> => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const result = deliveryRequest.safeParse(values);
  return result.success ? {} : toErrors(z.flattenError(result.error).fieldErrors);
};

export const Form2 = () => {
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (values: FormPrimitive.Values) => {
    setPending(true);
    const fieldErrors = await submitRequest(values);
    setPending(false);
    setErrors(fieldErrors);
    setSent(Object.keys(fieldErrors).length === 0);
  };

  return (
    <Form className="flex w-full flex-col gap-4" errors={errors} onFormSubmit={submit}>
      <FieldCard>
        <Field name="costCentre">
          <FieldLabel>Cost center</FieldLabel>
          <Input placeholder="CC-1234" />
          <FieldError />
        </Field>
        <Field name="quantity">
          <FieldLabel>Quantity</FieldLabel>
          <Input inputMode="numeric" placeholder="1 to 500" />
          <FieldError />
        </Field>
      </FieldCard>
      <Button loading={pending} type="submit">
        Request delivery
      </Button>
      <p aria-live="polite" className="text-muted-foreground text-sm empty:hidden">
        {sent ? 'Request sent.' : ''}
      </p>
    </Form>
  );
};
