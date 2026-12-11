import { Checkbox } from '@/registry/default/ui/checkbox';
import { Field, FieldLabel } from '@/registry/default/ui/field';

export function Field12() {
  return (
    <Field>
      <FieldLabel>
        <Checkbox />
        Accept terms and conditions
      </FieldLabel>
    </Field>
  );
}
