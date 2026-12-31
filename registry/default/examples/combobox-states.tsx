'use client';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from '@/registry/default/ui/combobox';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';

const sites = ['Bristol', 'Cork', 'Dublin', 'Leeds'];
const picked = ['Dublin', 'Cork'];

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

export function ComboboxStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field disabled>
        <FieldLabel>Billed to</FieldLabel>
        <Combobox defaultValue="Leeds" items={sites}>
          <ComboboxInput />
          <SitePopup />
        </Combobox>
      </Field>
      <Field>
        <FieldLabel>Sites in the report</FieldLabel>
        <Combobox items={sites} multiple readOnly value={picked}>
          <ComboboxChips>
            <ComboboxValue>
              {(value: string[]) => (
                <>
                  {value.map((site) => (
                    <ComboboxChip aria-label={site} key={site}>
                      {site}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <SitePopup />
        </Combobox>
      </Field>
      <Field invalid>
        <FieldLabel>Deliver to</FieldLabel>
        <Combobox items={sites}>
          <ComboboxInput placeholder="e.g. Dublin" />
          <SitePopup />
        </Combobox>
        <FieldError match>Pick the site that gets the laptops.</FieldError>
      </Field>
    </div>
  );
}
