import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRequired,
} from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function FieldStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>
          Order number <FieldRequired />
        </FieldLabel>
        <Input placeholder="e.g. PO-48213" required />
        <FieldError>Enter the order number.</FieldError>
      </Field>
      <Field disabled>
        <FieldLabel>Email</FieldLabel>
        <Input defaultValue="tim@example.com" type="email" />
        <FieldDescription>Only an admin can change it</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel>Serial number</FieldLabel>
        <Input defaultValue="5CD12" />
        <FieldError match>Type all ten characters, such as 5CD1234XYZ.</FieldError>
      </Field>
    </div>
  );
}
