import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Slider } from '@/registry/default/ui/slider';

export function Field16() {
  return (
    <Field className="items-stretch gap-3">
      <FieldLabel>Alarm volume</FieldLabel>
      <Slider defaultValue={50} />
      <FieldDescription>How loud the alarm in the server room is</FieldDescription>
    </Field>
  );
}
