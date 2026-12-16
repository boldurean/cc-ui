import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea20() {
  return (
    <Field>
      <FieldLabel>Note from the supplier</FieldLabel>
      <Textarea readOnly value="The truck has no lift. Please have two people at the door." />
    </Field>
  );
}
