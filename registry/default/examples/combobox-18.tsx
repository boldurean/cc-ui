'use client';

import { SearchIcon } from 'lucide-react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxTrigger,
  ComboboxValue,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { SelectButton } from '@/registry/default/ui/select';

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

export function Combobox18() {
  return (
    <Field className="w-full">
      <FieldLabel>Fruit</FieldLabel>
      <Combobox items={items}>
        <ComboboxTrigger render={<SelectButton />}>
          <ComboboxValue placeholder="Select a fruit" />
        </ComboboxTrigger>
        <ComboboxPopup aria-label="Select a fruit">
          <div className="border-b p-2">
            <ComboboxInput
              className="rounded-md before:rounded-[calc(var(--radius-md)-1px)]"
              aria-label="Find a fruit"
              placeholder="e.g. Mango"
              showTrigger={false}
              startAddon={<SearchIcon />}
            />
          </div>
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
    </Field>
  );
}
