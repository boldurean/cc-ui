import { Field, FieldLabel } from '@/registry/default/ui/field';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberField23() {
  return (
    <Field>
      <FieldLabel>Servers in the order</FieldLabel>
      <NumberField min={0} readOnly value={4}>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease the servers" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="Increase the servers" />
        </NumberFieldGroup>
      </NumberField>
    </Field>
  );
}
