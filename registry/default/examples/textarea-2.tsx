import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea2() {
  return (
    <Field>
      <FieldLabel>Reason for the return</FieldLabel>
      <Textarea placeholder="e.g. The fan is too loud" size="sm" />
    </Field>
  );
}
