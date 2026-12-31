'use client';

import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';

const parts = ['Dock', 'Headset', 'Keyboard', 'Laptop', 'Monitor', 'Mouse'];

const PartPopup = () => (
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
);

export function AutocompleteStates() {
  return (
    <div className="flex flex-col gap-6">
      <Field disabled>
        <FieldLabel>Part that broke</FieldLabel>
        <Autocomplete defaultValue="Dock" items={parts}>
          <AutocompleteInput />
          <PartPopup />
        </Autocomplete>
      </Field>
      <Field>
        <FieldLabel>Part on its way</FieldLabel>
        <Autocomplete defaultValue="Monitor" items={parts} readOnly>
          <AutocompleteInput showClear />
          <PartPopup />
        </Autocomplete>
      </Field>
      <Field invalid>
        <FieldLabel>Part to send</FieldLabel>
        <Autocomplete items={parts}>
          <AutocompleteInput placeholder="e.g. Dock" />
          <PartPopup />
        </Autocomplete>
        <FieldError match>Say which part the site needs.</FieldError>
      </Field>
    </div>
  );
}
