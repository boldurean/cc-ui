import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea7() {
  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Note for the next shift</FieldLabel>
      <Textarea placeholder="e.g. Rack B4 is off until noon" />
    </Field>
  );
}
