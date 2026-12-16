import { useId } from 'react';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export function NumberField10() {
  const id = useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Laptops</Label>
      <NumberField className="w-32" defaultValue={4} id={id} locale="en" min={0}>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="Decrease laptops" />
          <NumberFieldInput className="px-0" />
          <NumberFieldIncrement aria-label="Increase laptops" />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
}
