import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
} from '@/registry/default/ui/combobox';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const sites = [
  { value: 'bristol', label: 'Bristol' },
  { value: 'cardiff', label: 'Cardiff' },
  { value: 'glasgow', label: 'Glasgow' },
  { value: 'newcastle-upon-tyne', label: 'Newcastle upon Tyne' },
];

export const DeliverySite = () => (
  <Field name="site">
    <FieldLabel>Delivery site</FieldLabel>
    <Combobox items={sites}>
      <ComboboxInput placeholder="e.g. Bristol" />
      <ComboboxPopup>
        <ComboboxEmpty>No sites match.</ComboboxEmpty>
        <ComboboxList>
          {(site) => (
            <ComboboxItem key={site.value} value={site}>
              {site.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  </Field>
);
