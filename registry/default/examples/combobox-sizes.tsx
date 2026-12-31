'use client';

import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';

const sites = ['Bristol', 'Cork', 'Dublin', 'Glasgow', 'Leeds'];

const sizes = ['sm', 'default', 'lg'] as const;

export function ComboboxSizes() {
  return (
    <div className="flex flex-col gap-4">
      {sizes.map((size) => (
        <Combobox items={sites} key={size}>
          <ComboboxInput aria-label="Site" placeholder="e.g. Dublin" size={size} />
          <ComboboxPopup>
            <ComboboxEmpty>No sites match.</ComboboxEmpty>
            <ComboboxList>
              {(site: string) => (
                <ComboboxItem key={site} value={site}>
                  {site}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </Combobox>
      ))}
    </div>
  );
}
