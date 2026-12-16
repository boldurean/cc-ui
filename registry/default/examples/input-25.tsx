import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input25() {
  return (
    <Field>
      <FieldLabel>Order</FieldLabel>
      <Input readOnly value="PO-48213" />
      <FieldDescription>The number stays the same for good</FieldDescription>
    </Field>
  );
}
