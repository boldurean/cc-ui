import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea1() {
  return (
    <Field>
      <FieldLabel>Note for the driver</FieldLabel>
      <Textarea placeholder="e.g. Ring the bell at gate 3" />
    </Field>
  );
}
