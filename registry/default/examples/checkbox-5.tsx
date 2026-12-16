'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';

export function Checkbox5() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    alert(`Terms: ${formData.get('terms')}`);
  };
  return (
    <Form className="flex w-auto flex-col gap-4" onSubmit={onSubmit}>
      <Field name="terms">
        <FieldLabel>
          <Checkbox required value="yes" />
          Accept terms and conditions
        </FieldLabel>
        <FieldError>Accept the terms to go on</FieldError>
      </Field>
      <Button loading={loading} type="submit">
        Create account
      </Button>
    </Form>
  );
}
