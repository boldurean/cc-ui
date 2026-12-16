'use client';

import { type FormEvent, useState } from 'react';
import { z } from 'zod';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel, FieldRequired } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

const orderNumber = z
  .string()
  .startsWith('PO-', 'Start with PO-.')
  .regex(/\d{5}$/, 'End with five digits.');

export const Field19 = () => {
  const [issues, setIssues] = useState<z.core.$ZodIssue[]>([]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('order');
    setIssues(orderNumber.safeParse(value).error?.issues ?? []);
  };

  return (
    <form className="flex w-full flex-col gap-4" noValidate onSubmit={handleSubmit}>
      <Field name="order" invalid={issues.length > 0}>
        <FieldLabel>
          Order number <FieldRequired />
        </FieldLabel>
        <Input
          autoCapitalize="characters"
          autoCorrect="off"
          defaultValue="48213-A"
          required
          spellCheck={false}
        />
        <FieldError errors={issues} />
      </Field>
      <Button type="submit">Find order</Button>
    </form>
  );
};
