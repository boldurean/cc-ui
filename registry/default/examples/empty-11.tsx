'use client';

import { SearchIcon, UserPlusIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Combobox,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxFilter,
} from '@/registry/default/ui/combobox';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import { SelectButton } from '@/registry/default/ui/select';

type Engineer = { id: string; name: string; isNew?: boolean };

const team: Engineer[] = [
  { id: 'tim', name: 'Tim Collins' },
  { id: 'anton', name: 'Anton Klymko' },
  { id: 'anthony', name: 'Anthony Quane' },
  { id: 'michael', name: 'Michael Lever' },
];

const toId = (name: string) => name.toLowerCase().replaceAll(/\s+/g, '-');

const NoEngineer = ({ name }: { name: string }) => (
  <Empty className="px-4 py-8 md:py-8">
    <EmptyHeader>
      <EmptyTitle className="wrap-anywhere font-semibold text-foreground text-sm">
        No engineer called {name}
      </EmptyTitle>
      <EmptyDescription className="text-sm">
        Try a last name, or add a new engineer.
      </EmptyDescription>
    </EmptyHeader>
  </Empty>
);

const EngineerOption = ({ engineer }: { engineer: Engineer }) =>
  engineer.isNew === true ? (
    <ComboboxItem className="grid-cols-[0_minmax(0,1fr)] gap-0 font-medium" value={engineer}>
      <span className="flex items-center gap-2">
        <UserPlusIcon aria-hidden="true" className="opacity-80" />
        Add {engineer.name} as an engineer
      </span>
    </ComboboxItem>
  ) : (
    <ComboboxItem value={engineer}>{engineer.name}</ComboboxItem>
  );

const EngineerField = () => {
  const { contains } = useComboboxFilter();
  const [engineers, setEngineers] = useState(team);
  const [chosen, setChosen] = useState<Engineer | null>(null);
  const [query, setQuery] = useState('Tomas');
  const name = query.trim();
  const found = engineers.filter((engineer) => contains(engineer.name, name));
  const nobody = found.length === 0;

  const choose = (engineer: Engineer | null) => {
    if (engineer?.isNew !== true) return setChosen(engineer);
    const added = { id: toId(engineer.name), name: engineer.name };
    setEngineers([...engineers, added]);
    setChosen(added);
  };

  return (
    <Field>
      <FieldLabel>Engineer</FieldLabel>
      <Combobox
        autoHighlight
        filter={null}
        inputValue={query}
        isItemEqualToValue={(item: Engineer, value: Engineer) => item.id === value.id}
        itemToStringLabel={(engineer: Engineer) => engineer.name}
        items={nobody ? [{ id: 'new', isNew: true, name }] : found}
        onInputValueChange={setQuery}
        onValueChange={choose}
        value={chosen}
      >
        <ComboboxTrigger render={<SelectButton />}>
          <ComboboxValue placeholder="Choose an engineer" />
        </ComboboxTrigger>
        <ComboboxPopup aria-label="Choose an engineer">
          <div className="border-b p-2">
            <ComboboxInput
              aria-label="Search engineers"
              className="rounded-md before:rounded-[calc(var(--radius-md)-1px)]"
              placeholder="Search engineers"
              showTrigger={false}
              startAddon={<SearchIcon />}
            />
          </div>
          <ComboboxStatus className="p-0 font-normal not-empty:border-b">
            {nobody && <NoEngineer name={name} />}
          </ComboboxStatus>
          <ComboboxList>
            {(engineer: Engineer) => <EngineerOption engineer={engineer} key={engineer.id} />}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
    </Field>
  );
};

export function Empty11() {
  return (
    <div className="@container w-full max-w-md">
      <div className="grid grid-cols-[minmax(0,1fr)_9.5rem] gap-x-3 gap-y-4 *:last:col-span-full @max-sm:grid-cols-1">
        <Field>
          <FieldLabel>Order</FieldLabel>
          <Input defaultValue="PO-48213 to Dublin" />
        </Field>
        <Field>
          <FieldLabel>Day</FieldLabel>
          <Input defaultValue="16 December" />
        </Field>
        <EngineerField />
      </div>
    </div>
  );
}
