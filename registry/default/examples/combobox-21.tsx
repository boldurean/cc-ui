'use client';

import { PlusIcon } from 'lucide-react';
import { useId, useState } from 'react';
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  ComboboxValue,
} from '@/registry/default/ui/combobox';
import { Label } from '@/registry/default/ui/label';

type Tag = { id: string; label: string; isNew?: boolean };

const startingTags: Tag[] = [
  { id: 'fragile', label: 'Fragile' },
  { id: 'gift', label: 'Gift' },
  { id: 'return', label: 'Return' },
  { id: 'urgent', label: 'Urgent' },
];

const toId = (label: string) => label.trim().toLowerCase().replaceAll(/\s+/g, '-');

const sameLabel = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

const fromAToZ = (a: Tag, b: Tag) => a.label.localeCompare(b.label);

const TagOption = ({ tag }: { tag: Tag }) =>
  tag.isNew === true ? (
    <span className="flex items-center gap-2">
      <PlusIcon aria-hidden="true" className="size-4" />
      Create “{tag.label}”
    </span>
  ) : (
    tag.label
  );

export const Combobox21 = () => {
  const id = useId();
  const [tags, setTags] = useState(startingTags);
  const [selected, setSelected] = useState<Tag[]>([]);
  const [query, setQuery] = useState('');
  const text = query.trim();

  // When no tag has the typed name, offer one that does.
  const offerNew = text !== '' && !tags.some((tag) => sameLabel(tag.label, text));
  const items = offerNew ? [...tags, { id: `new:${toId(text)}`, isNew: true, label: text }] : tags;

  const choose = (next: Tag[]) => {
    const created = next
      .filter((tag) => tag.isNew === true)
      .map(({ label }) => ({ id: toId(label), label }));
    setTags((current) => [...current, ...created].toSorted(fromAToZ));
    setSelected([...next.filter((tag) => tag.isNew !== true), ...created]);
    setQuery('');
  };

  return (
    <Combobox
      inputValue={query}
      isItemEqualToValue={(item: Tag, value: Tag) => item.id === value.id}
      itemToStringLabel={(tag: Tag) => tag.label}
      items={items}
      multiple
      onInputValueChange={setQuery}
      onValueChange={choose}
      value={selected}
    >
      <div className="flex w-72 max-w-full flex-col items-start gap-2">
        <Label htmlFor={id}>Tags</Label>
        <ComboboxChips>
          <ComboboxValue>
            {(value: Tag[]) => (
              <>
                {value.map((tag) => (
                  <ComboboxChip aria-label={tag.label} key={tag.id}>
                    {tag.label}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id={id}
                  placeholder={value.length > 0 ? undefined : 'e.g. Fragile'}
                />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
      </div>
      <ComboboxPopup>
        <ComboboxEmpty>Type a name to create a tag.</ComboboxEmpty>
        <ComboboxList>
          {(tag: Tag) => (
            <ComboboxItem key={tag.id} value={tag}>
              <TagOption tag={tag} />
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxPopup>
    </Combobox>
  );
};
