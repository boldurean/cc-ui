import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldLabel } from '@/registry/default/ui/field';

const parts = [
  { value: 'dock-usb-c', label: 'USB-C dock' },
  { value: 'charger-65w', label: '65 W charger' },
  { value: 'monitor-27', label: '27 inch monitor' },
  { value: 'headset-wired', label: 'Wired headset' },
];

export const PartSearch = () => (
  <Field name="part">
    <FieldLabel>Part</FieldLabel>
    <Autocomplete items={parts}>
      <AutocompleteInput placeholder="e.g. dock" />
      <AutocompletePopup>
        <AutocompleteEmpty>No parts match.</AutocompleteEmpty>
        <AutocompleteList>
          {(part) => (
            <AutocompleteItem key={part.value} value={part}>
              {part.label}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  </Field>
);
