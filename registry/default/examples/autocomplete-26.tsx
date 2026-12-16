'use client';

import { PencilIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
} from '@/registry/default/ui/autocomplete';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';

// A model without a code is one that people typed.
type Model = { name: string; code?: string };
type Models = { value: 'typed' | 'list'; items: Model[] };

const models: Model[] = [
  { name: 'Laptop, 14 inch', code: 'LT-140' },
  { name: 'Tablet, 11 inch', code: 'TB-110' },
  { name: 'Workstation, 16 inch', code: 'WS-160' },
];

const modelNamed = (text: string) => models.find(({ name }) => name === text);

// The first word says what people look for. The rest may well be new.
const likeTyped = (text: string) => {
  const [firstWord = ''] = text.toLowerCase().split(/[\s,]+/);
  return models.filter(({ name }) => name.toLowerCase().includes(firstWord));
};

const groupsFor = (text: string): Models[] => {
  const isNew = text !== '' && modelNamed(text) === undefined;
  const groups: Models[] = [
    { value: 'typed', items: isNew ? [{ name: text }] : [] },
    { value: 'list', items: likeTyped(text) },
  ];
  return groups.filter(({ items }) => items.length > 0);
};

// The start of a known name is not new yet. People may still be typing it.
const stateOf = (text: string) => {
  if (text === '') return '';
  if (modelNamed(text) !== undefined) return 'In the list';
  const isStart = models.some(({ name }) => name.toLowerCase().startsWith(text.toLowerCase()));
  return isStart ? '' : 'Not in the list yet';
};

const TypedItem = ({ model }: { model: Model }) => (
  <AutocompleteItem className="gap-2" value={model}>
    <PencilIcon aria-hidden="true" className="size-4 shrink-0" />
    <span className="min-w-0 truncate">Use “{model.name}” as typed</span>
  </AutocompleteItem>
);

const ListItem = ({ model }: { model: Model }) => (
  <AutocompleteItem className="justify-between gap-3" value={model}>
    <span className="min-w-0 truncate">{model.name}</span>
    <span className="shrink-0 text-muted-foreground text-xs">{model.code}</span>
  </AutocompleteItem>
);

const ModelGroup = ({ group, onTop }: { group: Models; onTop: boolean }) => (
  <>
    {group.value === 'list' && !onTop && <AutocompleteSeparator />}
    <AutocompleteGroup items={group.items}>
      {group.value === 'list' && <AutocompleteGroupLabel>From the list</AutocompleteGroupLabel>}
      <AutocompleteCollection>
        {(model: Model) =>
          model.code === undefined ? (
            <TypedItem key="typed" model={model} />
          ) : (
            <ListItem key={model.code} model={model} />
          )
        }
      </AutocompleteCollection>
    </AutocompleteGroup>
  </>
);

export function Autocomplete26() {
  const [text, setText] = useState('Laptop, 15 inch');
  const groups = groupsFor(text.trim());

  return (
    <div className="flex w-full max-w-82 flex-col gap-5">
      <p className="font-semibold leading-5">Ask for a laptop</p>
      <Field>
        <FieldLabel>For</FieldLabel>
        <Input autoComplete="off" defaultValue="New starter in Cork" />
      </Field>
      <Field>
        <div className="flex w-full items-baseline justify-between gap-3">
          <FieldLabel>Model</FieldLabel>
          <span aria-live="polite" className="text-muted-foreground text-xs leading-4">
            {stateOf(text.trim())}
          </span>
        </div>
        <Autocomplete
          autoHighlight
          filter={null}
          items={groups}
          itemToStringValue={({ name }: Model) => name}
          onValueChange={setText}
          openOnInputClick
          value={text}
        >
          <AutocompleteInput placeholder="e.g. Laptop, 14 inch" />
          <AutocompletePopup>
            <AutocompleteList>
              {(group: Models) => (
                <ModelGroup
                  group={group}
                  key={group.value}
                  onTop={groups.at(0)?.value === group.value}
                />
              )}
            </AutocompleteList>
          </AutocompletePopup>
        </Autocomplete>
      </Field>
    </div>
  );
}
