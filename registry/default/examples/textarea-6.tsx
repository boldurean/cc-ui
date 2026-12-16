'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea6() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    alert(`Message: ${formData.get('message') || ''}`);
  };

  return (
    <Form className="flex w-full max-w-64 flex-col gap-4" onSubmit={onSubmit}>
      <Field>
        <FieldLabel>Message to support</FieldLabel>
        <Textarea name="message" placeholder="e.g. Rack B4 has no power" required />
        <FieldError>Write a short message first.</FieldError>
      </Field>
      <Button loading={loading} type="submit">
        Send message
      </Button>
    </Form>
  );
}
