import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberField3() {
  return (
    <Field>
      <FieldLabel>Quantity</FieldLabel>
      <NumberField defaultValue={1} min={0} size="lg">
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease quantity" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase quantity" />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
