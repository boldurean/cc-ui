import { MailIcon } from 'lucide-react';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/registry/default/ui/input-group';

export function InputGroup2() {
  return (
    <Field>
      <FieldLabel>Email</FieldLabel>
      <InputGroup>
        <InputGroupInput autoComplete="email" placeholder="e.g. tim@example.com" type="email" />
        <InputGroupAddon align="inline-end">
          <MailIcon aria-hidden="true" />
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
