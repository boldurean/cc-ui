import { Field, FieldLabel } from '@/registry/default/ui/field';
import { InputGroup, InputGroupAddon, InputGroupText } from '@/registry/default/ui/input-group';
import { NumberField, NumberFieldInput } from '@/registry/default/ui/number-field';

export function InputGroup6() {
  return (
    <Field>
      <FieldLabel>Price</FieldLabel>
      <InputGroup>
        <NumberField defaultValue={10} min={0}>
          <NumberFieldInput className="text-left" />
        </NumberField>
        <InputGroupAddon>
          <InputGroupText>€</InputGroupText>
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupText>EUR</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </Field>
  );
}
