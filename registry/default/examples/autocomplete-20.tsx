'use client';

import { CornerDownLeftIcon, SearchIcon } from 'lucide-react';
import { useState } from 'react';
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteSeparator,
  AutocompleteStatus,
  useAutocompleteFilter,
  useAutocompleteFilteredItems,
} from '@/registry/default/ui/autocomplete';
import { Badge } from '@/registry/default/ui/badge';
import { Kbd } from '@/registry/default/ui/kbd';

// A ticket has a state, a rack and a device have a note.
type Thing = { id: string; title: string; state?: string; note?: string };
type Kind = { value: string; items: Thing[] };

const kinds: Kind[] = [
  {
    value: 'Tickets',
    items: [
      { id: 'INC-2231', title: 'Switch in rack A8 reboots', state: 'Open' },
      { id: 'INC-2190', title: 'New power cable for rack A8', state: 'Done' },
      { id: 'INC-2228', title: 'No picture on the screen in room 4', state: 'Open' },
    ],
  },
  {
    value: 'Racks',
    items: [
      { id: 'A8', title: 'Dublin, Hall 1', note: '14 units free' },
      { id: 'A6', title: 'Dublin, Hall 1', note: '6 units free' },
    ],
  },
  {
    value: 'Devices',
    items: [
      { id: 'SW-0077', title: 'Core switch in rack A8', note: '48 ports' },
      { id: 'SR-0112', title: 'Rack server in rack A6', note: '1U' },
    ],
  },
];

const allThings = kinds.flatMap(({ items }) => items);

const wordsOf = ({ id, title }: Thing) => `${id} ${title}`;

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = query === '' ? -1 : text.toLowerCase().indexOf(query.toLowerCase());
  if (start === -1) return text;
  const end = start + query.length;
  return (
    <>
      {text.slice(0, start)}
      <mark className="bg-transparent font-semibold text-foreground">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
};

const ThingItem = ({ thing, query }: { thing: Thing; query: string }) => (
  <AutocompleteItem className="gap-3" value={thing}>
    <span className="w-18 shrink-0 text-muted-foreground">
      <Match query={query} text={thing.id} />
    </span>
    <span className="min-w-0 flex-1 truncate">
      <Match query={query} text={thing.title} />
    </span>
    <span className="@max-xs:hidden shrink-0 text-muted-foreground text-xs">
      {thing.note ?? (
        <Badge className="in-data-highlighted:bg-background" variant="secondary">
          {thing.state}
        </Badge>
      )}
    </span>
  </AutocompleteItem>
);

const Found = () => {
  const count = useAutocompleteFilteredItems<Kind>().flatMap(({ items }) => items).length;
  return (
    <>
      {count > 0 && <AutocompleteSeparator className="my-0" />}
      <div className="flex items-center justify-between">
        <AutocompleteStatus className="py-2.5">{count > 0 && `${count} found`}</AutocompleteStatus>
        {count > 0 && (
          <span
            aria-hidden="true"
            className="flex items-center gap-1.5 pe-3 text-muted-foreground text-xs pointer-coarse:hidden"
          >
            <Kbd>
              <CornerDownLeftIcon />
            </Kbd>
            Open
          </span>
        )}
      </div>
    </>
  );
};

const Results = ({ query }: { query: string }) => (
  <AutocompletePopup>
    <AutocompleteEmpty>Nothing matches</AutocompleteEmpty>
    <AutocompleteList className="@container">
      {({ value, items }: Kind) => (
        <AutocompleteGroup items={items} key={value}>
          <AutocompleteGroupLabel>{value}</AutocompleteGroupLabel>
          <AutocompleteCollection>
            {(thing: Thing) => <ThingItem key={thing.id} query={query} thing={thing} />}
          </AutocompleteCollection>
        </AutocompleteGroup>
      )}
    </AutocompleteList>
    <Found />
  </AutocompletePopup>
);

export function Autocomplete20() {
  const [text, setText] = useState('A8');
  const [opened, setOpened] = useState<Thing>();
  const { contains } = useAutocompleteFilter();

  return (
    <div className="w-full max-w-md">
      <div className="group/search relative">
        <Autocomplete
          autoHighlight
          filter={(thing: Thing, query) => contains(wordsOf(thing), query)}
          items={kinds}
          itemToStringValue={({ id }: Thing) => id}
          onValueChange={(next, { reason }) => {
            setText(next);
            setOpened(
              reason === 'item-press' ? allThings.find(({ id }) => id === next) : undefined
            );
          }}
          openOnInputClick
          value={text}
        >
          <AutocompleteInput
            aria-label="Search tickets, racks and devices"
            className="*:data-[slot=autocomplete-input]:pe-12"
            enterKeyHint="go"
            placeholder="e.g. A8"
            size="lg"
            startAddon={<SearchIcon />}
          />
          <Results query={text.trim()} />
        </Autocomplete>
        {/* Escape closes the list, and a second one empties the field. */}
        {text !== '' && (
          <Kbd
            aria-hidden="true"
            className="absolute end-2 top-1/2 hidden -translate-y-1/2 group-focus-within/search:pointer-fine:inline-flex"
          >
            Esc
          </Kbd>
        )}
      </div>
      <p aria-live="polite" className="mt-2 truncate text-muted-foreground text-xs leading-4">
        {opened === undefined
          ? 'Tickets, racks and devices of all sites'
          : `Opened ${opened.id}, ${opened.title}`}
      </p>
    </div>
  );
}
