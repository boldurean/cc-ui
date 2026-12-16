'use client';

import { MapPinIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  useAutocompleteFilter,
} from '@/registry/default/ui/autocomplete';
import { Button } from '@/registry/default/ui/button';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';
import { Input } from '@/registry/default/ui/input';

type Address = { street: string; town: string; postcode: string };

const addresses: Address[] = [
  { street: '3 Canal Street', town: 'Cork', postcode: 'T12 0AA0' },
  { street: '8 Dock Road', town: 'Dublin', postcode: 'D02 0AA0' },
  { street: '7 Station Road', town: 'Dublin', postcode: 'D08 0AA0' },
];

const addressOf = (text: string) => addresses.find(({ street }) => street === text);

const AddressField = ({ value, onChange }: { value: string; onChange: (next: string) => void }) => {
  const { contains } = useAutocompleteFilter();
  return (
    <Field>
      <FieldLabel>Address</FieldLabel>
      <Autocomplete
        autoHighlight
        // A picked address is not a search, so the list shows every address again.
        filter={({ street, town }: Address, query) =>
          addressOf(query) !== undefined || contains(`${street} ${town}`, query)
        }
        items={addresses}
        itemToStringValue={({ street }: Address) => street}
        onValueChange={onChange}
        openOnInputClick
        value={value}
      >
        <AutocompleteInput
          clearProps={{ 'aria-label': 'Clear the address' }}
          placeholder="e.g. 8 Dock Road"
          showClear
          startAddon={<MapPinIcon />}
        />
        <AutocompletePopup>
          <AutocompleteEmpty>No address matches</AutocompleteEmpty>
          <AutocompleteList>
            {(item: Address) => (
              <AutocompleteItem className="justify-between gap-3" key={item.street} value={item}>
                <span className="min-w-0 truncate">{item.street}</span>
                <span className="shrink-0 text-muted-foreground">{item.town}</span>
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompletePopup>
      </Autocomplete>
    </Field>
  );
};

type RestFieldProps = {
  label: string;
  value: string;
  filled: boolean;
  onChange: (next: string) => void;
};

// Filled means that the value came with the address, so there is nothing to type.
const RestField = ({ label, value, filled, onChange }: RestFieldProps) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Input
      autoComplete="off"
      className={filled ? 'bg-muted dark:bg-muted' : undefined}
      onValueChange={onChange}
      readOnly={filled}
      value={value}
    />
  </Field>
);

const noteFor = (street: string, filled: boolean) => {
  if (filled) return 'Both came with the address';
  return street.trim() === '' ? 'Both come with a known address' : 'A new address, type both';
};

const nothing = { town: '', postcode: '' };

export function Autocomplete19() {
  const [street, setStreet] = useState('8 Dock Road');
  // What people type for an address that is not in the list.
  const [typed, setTyped] = useState(nothing);
  const [saved, setSaved] = useState(false);
  const known = addressOf(street);
  const filled = known !== undefined;
  const { town, postcode } = known ?? typed;

  const changeStreet = (next: string) => {
    setStreet(next);
    setSaved(false);
    if (next === '') setTyped(nothing);
  };
  const changeRest = (part: Partial<typeof nothing>) => {
    setTyped({ ...typed, ...part });
    setSaved(false);
  };

  return (
    <Frame className="w-full max-w-82">
      <FramePanel className="flex flex-col gap-4 p-4">
        <AddressField onChange={changeStreet} value={street} />
        <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-x-3 gap-y-2">
          <RestField
            filled={filled}
            label="Town"
            onChange={(next) => changeRest({ town: next })}
            value={town}
          />
          <RestField
            filled={filled}
            label="Postcode"
            onChange={(next) => changeRest({ postcode: next })}
            value={postcode}
          />
          <p aria-live="polite" className="col-span-full text-muted-foreground text-xs">
            {noteFor(street, filled)}
          </p>
        </div>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved ? 'Saved' : 'For PO-48213'}
        </p>
        <Button disabled={street.trim() === '' || saved} onClick={() => setSaved(true)}>
          Save address
        </Button>
      </FrameFooter>
    </Frame>
  );
}
