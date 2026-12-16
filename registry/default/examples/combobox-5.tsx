'use client';

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

const items = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Grape', value: 'grape' },
  { label: 'Kiwi', value: 'kiwi' },
  { label: 'Mango', value: 'mango' },
  { label: 'Orange', value: 'orange' },
  { label: 'Peach', value: 'peach' },
  { label: 'Pear', value: 'pear' },
  { label: 'Pineapple', value: 'pineapple' },
  { label: 'Strawberry', value: 'strawberry' },
];

export function Combobox5() {
  return (
    <Field className="w-full">
      <FieldLabel>Fruit</FieldLabel>
      <Combobox items={items}>
        <ComboboxInput placeholder="e.g. Mango" />
        <ComboboxPopup>
          <ComboboxEmpty>No fruits match.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription>Pick one for the basket on Monday</FieldDescription>
    </Field>
  );
}
