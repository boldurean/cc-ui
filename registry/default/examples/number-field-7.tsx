import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberField7() {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberField defaultValue={5} max={10} min={0}>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease quantity" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase quantity" />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
