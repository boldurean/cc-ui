'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import {
  Field,
  FieldCard,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRequired,
} from '@/registry/default/ui/field';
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
      <FieldCard>
        <Field name="fullName">
          <FieldLabel>
            Full name <FieldRequired />
          </FieldLabel>
          <Input placeholder="John Doe" required type="text" />
          <FieldError>Please enter a valid name.</FieldError>
        </Field>

        <Field name="email">
          <FieldLabel>
            Email <FieldRequired />
          </FieldLabel>
          <Input placeholder="john@example.com" required type="email" />
          <FieldError>Please enter a valid email.</FieldError>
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
          <FieldDescription>Optional.</FieldDescription>
        </Field>
      </FieldCard>
      <Field className="px-4" name="newsletter">
        <div className="flex items-center gap-2">
          <Checkbox />
          <FieldLabel className="cursor-pointer">Subscribe to newsletter</FieldLabel>
        </div>
      </Field>

      <Button loading={loading} type="submit">
        Submit
      </Button>
    </Form>
  );
}
