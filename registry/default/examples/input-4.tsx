import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input4() {
  return (
    <Field disabled>
      <FieldLabel>Order number</FieldLabel>
      <Input defaultValue="PO-48213" disabled type="text" />
    </Field>
  );
}
