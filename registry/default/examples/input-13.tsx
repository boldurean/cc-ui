import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

export function Input13() {
  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Rack</FieldLabel>
      <Input
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        className="w-24"
        defaultValue="B4"
        spellCheck={false}
      />
      <FieldDescription>The letter is the row, the number is the rack</FieldDescription>
    </Field>
  );
}
