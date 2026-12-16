'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldError, FieldLabel, FieldRequired } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

export function Field18() {
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    const data = {
      email: formData.get('email'),
      fullName: formData.get('fullName'),
      newsletter: formData.get('newsletter'),
      role: formData.get('role'),
    };
    alert(
      `Full name: ${data.fullName || ''}\nEmail: ${data.email || ''}\nRole: ${
        data.role || ''
      }\nNewsletter: ${data.newsletter}`
    );
  };
  return (
    <Form className="flex w-full flex-col gap-4" onSubmit={onSubmit}>
      <Field name="fullName">
        <FieldLabel>
          Full name <FieldRequired />
        </FieldLabel>
        <Input autoComplete="name" placeholder="e.g. Tim Collins" required type="text" />
        <FieldError>Enter your full name.</FieldError>
      </Field>

      <Field name="email">
        <FieldLabel>
          Email <FieldRequired />
        </FieldLabel>
        <Input autoComplete="email" placeholder="e.g. tim@example.com" required type="email" />
        <FieldError>Enter an email such as tim@example.com.</FieldError>
      </Field>

      <Field name="role">
        <FieldLabel>Role</FieldLabel>
        <Select
          items={[
            { label: 'Select your role', value: null },
            { label: 'Developer', value: 'developer' },
            { label: 'Designer', value: 'designer' },
            { label: 'Product manager', value: 'manager' },
            { label: 'Other', value: 'other' },
          ]}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectPopup>
            <SelectItem value="developer">Developer</SelectItem>
            <SelectItem value="designer">Designer</SelectItem>
            <SelectItem value="manager">Product manager</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectPopup>
        </Select>
      </Field>

      <Field name="newsletter">
        <FieldLabel>
          <Checkbox />
          Subscribe to the newsletter
        </FieldLabel>
      </Field>

      <Button loading={loading} type="submit">
        Create account
      </Button>
    </Form>
  );
}
