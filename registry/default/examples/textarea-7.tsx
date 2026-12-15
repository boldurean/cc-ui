import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Textarea } from '@/registry/default/ui/textarea';

export function Textarea7() {
  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Note</FieldLabel>
      <Textarea placeholder="What should the next shift know?" />
    </Field>
  );
}
