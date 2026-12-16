import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export const SerialNumberField = () => (
  <Field name="serial">
    <FieldLabel>Serial number</FieldLabel>
    <Input
      placeholder="e.g. 5CD1234XYZ"
      autoCapitalize="characters"
      autoComplete="off"
      autoCorrect="off"
      spellCheck={false}
    />
  </Field>
);
