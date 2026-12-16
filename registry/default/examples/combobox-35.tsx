'use client';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const sites = ['Dublin', 'Leeds', 'Bristol', 'Cork'];
const picked = ['Dublin', 'Cork'];

export function Combobox35() {
  return (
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
        <ComboboxPopup>
          <ComboboxList>
            {(site: string) => (
              <ComboboxItem key={site} value={site}>
                {site}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </Field>
  );
}
