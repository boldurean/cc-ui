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
  { street: '12 Canal Road', town: 'Dublin', postcode: 'D02 0AA0' },
  { street: '7 Station Road', town: 'Dublin', postcode: 'D08 0AA0' },
  { street: '3 Canal Street', town: 'Cork', postcode: 'T12 0AA0' },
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
          placeholder="Street and number"
          showClear
          startAddon={<MapPinIcon />}
        />
        <AutocompletePopup>
          <AutocompleteEmpty>No address found</AutocompleteEmpty>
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

const FilledField = ({ label, value = '' }: { label: string; value?: string }) => (
  <Field>
    <FieldLabel>{label}</FieldLabel>
    <Input className="bg-muted dark:bg-muted" readOnly value={value} />
  </Field>
);

export function Autocomplete19() {
  const [street, setStreet] = useState('12 Canal Road');
  const [saved, setSaved] = useState(false);
  const address = addressOf(street);

  const changeStreet = (next: string) => {
    setStreet(next);
    setSaved(false);
  };

  return (
    <Frame className="w-full max-w-82">
      <FramePanel className="flex flex-col gap-4 p-4">
        <AddressField onChange={changeStreet} value={street} />
        <div className="grid grid-cols-[minmax(0,1fr)_7rem] gap-x-3 gap-y-2">
          <FilledField label="Town" value={address?.town} />
          <FilledField label="Postcode" value={address?.postcode} />
          <p aria-live="polite" className="col-span-full text-muted-foreground text-xs">
            {address === undefined ? 'Both come with the address' : 'Both came with the address'}
          </p>
        </div>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {saved ? 'Saved' : 'For PO-48213'}
        </p>
        <Button disabled={address === undefined || saved} onClick={() => setSaved(true)}>
          Save address
        </Button>
      </FrameFooter>
    </Frame>
  );
}
