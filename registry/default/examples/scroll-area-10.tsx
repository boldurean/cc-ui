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

// Free units of the racks 1 to 8 in each row.
const rows = [
  { row: 'A', hall: 'Hall 1', free: [9, 14, 4, 0, 12, 8, 20, 2] },
  { row: 'B', hall: 'Hall 1', free: [16, 6, 0, 11, 24, 3, 10, 18] },
  { row: 'C', hall: 'Hall 2', free: [7, 0, 21, 13, 5, 30, 1, 15] },
  { row: 'D', hall: 'Hall 2', free: [22, 8, 17, 0, 4, 26, 12, 42] },
];

const racks = rows.flatMap(({ row, hall, free }) =>
  free.map((units, place) => {
    const name = `${row}${place + 1}`;
    return { value: name, label: `${name}, ${hall}`, name, units };
  })
);

type Rack = (typeof racks)[number];

const RackOption = ({ rack }: { rack: Rack }) => (
  <ComboboxItem disabled={rack.units === 0} value={rack}>
    <span className="flex items-baseline justify-between gap-3">
      {rack.name}
      <span className="text-muted-foreground text-xs tabular-nums">
        {rack.units === 0 ? 'Full' : `${rack.units} U free`}
      </span>
    </span>
  </ComboboxItem>
);

export function ScrollArea10() {
  const search = `Search ${racks.length} racks`;

  return (
    <Field className="w-full max-w-72">
      <FieldLabel>Rack for the new server</FieldLabel>
      <Combobox defaultValue={racks.find(({ name }) => name === 'A7')} items={racks}>
        <ComboboxTrigger render={<SelectButton />}>
          <ComboboxValue />
        </ComboboxTrigger>
        {/* A low popup cuts a row in half, so people see that the list goes on. */}
        <ComboboxPopup aria-label="Rack for the new server" className="max-h-64">
          <div className="border-b p-2">
            <ComboboxInput
              aria-label={search}
              className="rounded-md before:rounded-[calc(var(--radius-md)-1px)]"
              placeholder={search}
              showTrigger={false}
              startAddon={<SearchIcon />}
            />
          </div>
          <ComboboxEmpty>No racks match.</ComboboxEmpty>
          <ComboboxList>{(rack: Rack) => <RackOption key={rack.value} rack={rack} />}</ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </Field>
  );
}
