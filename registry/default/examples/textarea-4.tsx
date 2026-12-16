import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea4() {
  return (
    <Field disabled>
      <FieldLabel>Note for the driver</FieldLabel>
      <Textarea defaultValue="Ring the bell at gate 3" disabled />
    </Field>
  );
}
