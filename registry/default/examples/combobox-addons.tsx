'use client';

import { SearchIcon } from 'lucide-react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const sites = ['Bristol', 'Cork', 'Dublin', 'Glasgow', 'Leeds'];

const SitePopup = () => (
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
);

export function ComboboxAddons() {
  return (
    <div className="flex flex-col gap-6">
      <Field>
        <FieldLabel>Spare parts from</FieldLabel>
        <Combobox defaultValue="Dublin" items={sites}>
          <ComboboxInput placeholder="e.g. Dublin" showClear />
          <SitePopup />
        </Combobox>
      </Field>
      <Field>
        <FieldLabel>Open a site</FieldLabel>
        <Combobox autoHighlight items={sites}>
          <ComboboxInput placeholder="e.g. Dublin" startAddon={<SearchIcon />} />
          <SitePopup />
        </Combobox>
      </Field>
    </div>
  );
}
