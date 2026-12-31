'use client';

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';

const parts = ['Dock', 'Headset', 'Keyboard', 'Laptop', 'Monitor', 'Mouse'];

const sizes = ['sm', 'default', 'lg'] as const;

export function AutocompleteSizes() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Autocomplete items={parts} key={size}>
          <AutocompleteInput aria-label="Part" placeholder="e.g. Dock" size={size} />
          <AutocompletePopup>
            <AutocompleteEmpty>No parts match.</AutocompleteEmpty>
            <AutocompleteList>
              {(part: string) => (
                <AutocompleteItem key={part} value={part}>
                  {part}
                </AutocompleteItem>
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </Autocomplete>
      ))}
    </div>
  );
}
