import { useId } from 'react';
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

export const PartQuantity = () => {
  const id = useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <Label htmlFor={id}>Quantity</Label>
      <NumberField id={id} name="quantity" defaultValue={1} min={1} max={500}>
        <NumberFieldGroup>
          <NumberFieldDecrement aria-label="One part less" />
          <NumberFieldInput />
          <NumberFieldIncrement aria-label="One part more" />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
};
