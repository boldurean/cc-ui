'use client';

import { useState } from 'react';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxStatus,
  useComboboxFilter,
  useComboboxFilteredItems,
} from '@/registry/default/ui/combobox';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';

type Part = { id: string; name: string; stock: number };

const parts: Part[] = [
  { id: 'DK-040', name: 'Docking station', stock: 120 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', stock: 96 },
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340 },
  { id: 'PW-112', name: 'Power cable set', stock: 40 },
  { id: 'RK-220', name: 'Rail kit, 2U', stock: 12 },
];

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-inherit">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

const PartsFound = () => {
  const { length } = useComboboxFilteredItems<Part>();
  return (
    <ComboboxStatus className="flex justify-between pe-5 pb-0.5">
      {length > 0 && (
        <>
          {length === 1 ? '1 part' : `${length} parts`}
          <span aria-hidden="true">In stock</span>
        </>
      )}
    </ComboboxStatus>
  );
};

const PartLine = ({ part: { id, name, stock }, query }: { part: Part; query: string }) => (
  <span className="flex items-center gap-3">
    <span className="min-w-0 flex-1">
      <span className="block text-sm leading-5">
        <Match query={query} text={name} />
      </span>
      <span className="block text-muted-foreground text-xs leading-4">
        <Match query={query} text={id} />
      </span>
    </span>
    <span className="shrink-0 tabular-nums">{stock}</span>
  </span>
);

export function Combobox24() {
  const [part, setPart] = useState<Part | null>(null);
  const [text, setText] = useState('');
  const { contains } = useComboboxFilter();
  // The name of the picked part stands in the field. It is not a search.
  const query = text === part?.name ? '' : text.trim();

  return (
    <Field className="w-full max-w-82">
      <FieldLabel>Add a part</FieldLabel>
      <Combobox
        autoHighlight
        filter={({ id, name }: Part, search) => contains(id, search) || contains(name, search)}
        itemToStringLabel={({ name }: Part) => name}
        items={parts}
        onInputValueChange={setText}
        onValueChange={setPart}
        value={part}
      >
        <ComboboxInput
          placeholder="e.g. PC-204"
          triggerProps={{ 'aria-label': 'Show all parts' }}
        />
        <ComboboxPopup>
          <PartsFound />
          <ComboboxEmpty>No part with that number or name</ComboboxEmpty>
          <ComboboxList>
            {(item: Part) => (
              <ComboboxItem className="py-1.5" key={item.id} value={item}>
                <PartLine part={item} query={query} />
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <FieldDescription aria-live="polite">
        {part === null ? 'By number or name' : `${part.id}, ${part.stock} in stock`}
      </FieldDescription>
    </Field>
  );
}
