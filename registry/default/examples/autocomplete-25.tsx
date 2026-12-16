'use client';

import { SearchIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  Autocomplete,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteRow,
  AutocompleteStatus,
} from '@/registry/default/ui/autocomplete';
import { Button } from '@/registry/default/ui/button';
import { Field } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';

const firstSearches = ['late orders Northlink', 'rack A8', 'laptops in Leeds', 'stock in Cork'];
const most = 5;

// What went away last, and the list as it was before that.
type Gone = { note: string; before: string[] };

const matching = (searches: string[], text: string) =>
  searches.filter((search) => search.toLowerCase().includes(text.trim().toLowerCase()));

const noteFor = (gone: Gone | undefined, count: number) => {
  if (gone !== undefined) return gone.note;
  return count === 0 ? 'Not searched before, press Enter to look' : 'Only you see these';
};

// Two cells in a row, so the arrow keys reach the words and the cross.
const SearchRow = ({ search, onForget }: { search: string; onForget: () => void }) => (
  <AutocompleteRow className="flex rounded-sm has-data-highlighted:bg-accent">
    <AutocompleteItem className="min-w-0 flex-1 data-highlighted:bg-transparent" value={search}>
      <span className="truncate">{search}</span>
    </AutocompleteItem>
    <AutocompleteItem
      aria-label={`Forget ${search}`}
      className="m-0.5 min-h-0 w-8 justify-center px-0 data-highlighted:bg-foreground/8 sm:min-h-0 sm:w-7"
      onClick={(event) => {
        // A press on the cross takes the row away. It does not search.
        event.preventBaseUIHandler();
        onForget();
      }}
      value={search}
    >
      <XIcon aria-hidden="true" className="size-3.5" />
    </AutocompleteItem>
  </AutocompleteRow>
);

type PastProps = {
  searches: string[];
  gone: Gone | undefined;
  onChange: (searches: string[], gone?: Gone) => void;
  text: string;
};

const PastSearches = ({ searches, gone, onChange, text }: PastProps) => {
  const rows = matching(searches, text);
  const forget = (search: string) =>
    onChange(
      searches.filter((other) => other !== search),
      { note: `“${search}” is gone`, before: searches }
    );

  return (
    <AutocompletePopup>
      <div className="flex h-8 items-center justify-between gap-3 ps-3 pe-1 pt-1">
        <p className="font-medium text-muted-foreground text-xs">Past searches</p>
        <Button
          className={rows.length === 0 ? 'invisible' : 'text-muted-foreground'}
          onClick={() => onChange([], { note: 'All past searches are gone', before: searches })}
          size="xs"
          variant="ghost"
        >
          Forget all
        </Button>
      </div>
      <AutocompleteList aria-label="Past searches">
        {rows.map((search) => (
          <SearchRow key={search} onForget={() => forget(search)} search={search} />
        ))}
      </AutocompleteList>
      <div className="mx-2 flex h-10 items-center justify-between gap-3 border-t">
        <AutocompleteStatus className="min-w-0 truncate px-1 font-normal">
          {noteFor(gone, rows.length)}
        </AutocompleteStatus>
        {gone !== undefined && (
          <Button onClick={() => onChange(gone.before)} size="xs" variant="ghost">
            Undo
          </Button>
        )}
      </div>
    </AutocompletePopup>
  );
};

export function Autocomplete25() {
  const field = useRef<HTMLInputElement>(null);
  const [searches, setSearches] = useState(firstSearches);
  const [gone, setGone] = useState<Gone>();
  const [text, setText] = useState('');
  const [shown, setShown] = useState('');

  const changeSearches = (next: string[], nextGone?: Gone) => {
    setSearches(next);
    setGone(nextGone);
    // The pressed button may be gone too, so the keyboard goes back to the field.
    field.current?.focus();
  };
  const search = () => {
    const words = text.trim();
    setShown(words);
    if (words === '') return;
    setSearches([words, ...searches.filter((other) => other !== words)].slice(0, most));
  };

  return (
    <Form className="w-full max-w-md" onFormSubmit={search}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold leading-5">Dublin</p>
        <p className="text-muted-foreground text-xs leading-4">Tue 15 Dec</p>
      </div>
      <Field className="mt-4">
        <Autocomplete
          grid
          onOpenChange={() => setGone(undefined)}
          onValueChange={setText}
          openOnInputClick
          submitOnItemClick
          value={text}
        >
          <AutocompleteInput
            aria-label="Search orders, racks and stock"
            enterKeyHint="search"
            placeholder="e.g. late orders Northlink"
            ref={field}
            startAddon={<SearchIcon />}
          />
          <PastSearches
            gone={gone}
            onChange={changeSearches}
            searches={searches}
            // The words on show are not a filter, so the whole list comes back.
            text={text.trim() === shown ? '' : text}
          />
        </Autocomplete>
        {/* The field brings a second, unseen input, so Enter needs a button to send the form. */}
        <button className="sr-only" tabIndex={-1} type="submit">
          Search
        </button>
        <p aria-live="polite" className="text-muted-foreground text-xs leading-4">
          {shown === '' ? 'Orders, racks and stock of this site' : `Found for “${shown}”`}
        </p>
      </Field>
    </Form>
  );
}
