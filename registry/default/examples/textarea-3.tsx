import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea3() {
  return (
    <Field>
      <FieldLabel>Damage on arrival</FieldLabel>
      <Textarea placeholder="e.g. One corner of the rack is crushed" size="lg" />
    </Field>
  );
}
