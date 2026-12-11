'use client';

import { useId } from 'react';
import {
  Autocomplete,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompleteValue,
} from '@/registry/default/ui/autocomplete';
import { Label } from '@/registry/default/ui/label';

type Part = { name: string; number: string };

const parts: Part[] = [
  { name: 'USB-C dock, 100 W', number: 'HP-2041' },
  { name: 'Monitor, 27 inch', number: 'DL-2724' },
  { name: 'Keyboard, UK layout', number: 'LG-0510' },
  { name: 'Wireless mouse', number: 'LG-0320' },
  { name: 'Laptop stand', number: 'RN-1180' },
  { name: 'Noise-canceling headset', number: 'JB-7700' },
  { name: 'HDMI cable, 2 m', number: 'BL-0020' },
  { name: 'Webcam, full HD', number: 'LG-0925' },
];

type Match = { indices: number[]; position: number };

// Every typed letter must appear in the text, in order, with anything in between.
// So "dck" finds "USB-C dock" and "mntr" finds "Monitor".
const matchLetters = (text: string, query: string): Match =>
  [...query.toLowerCase().replaceAll(' ', '')].reduce<Match>(
    (match, letter) => {
      if (match.position < 0) return match;
      const found = text.toLowerCase().indexOf(letter, match.position);
      return found < 0
        ? { indices: [], position: -1 }
        : { indices: [...match.indices, found], position: found + 1 };
    },
    { indices: [], position: 0 }
  );

const fuzzyFilter = (part: Part, query: string) =>
  matchLetters(part.name, query).position >= 0 || matchLetters(part.number, query).position >= 0;

type Segment = { matched: boolean; start: number; text: string };

const toSegments = (text: string, indices: number[]) =>
  [...text].reduce<Segment[]>((segments, letter, position) => {
    const matched = indices.includes(position);
    const last = segments.at(-1);
    return last?.matched === matched
      ? [...segments.slice(0, -1), { ...last, text: last.text + letter }]
      : [...segments, { matched, start: position, text: letter }];
  }, []);

// Bolds the letters that matched, so people see why a result is in the list.
const Highlight = ({ query, text }: { query: string; text: string }) =>
  toSegments(text, matchLetters(text, query).indices).map(({ matched, start, text: part }) =>
    matched ? (
      <mark className="bg-transparent font-semibold text-foreground" key={start}>
        {part}
      </mark>
    ) : (
      <span key={start}>{part}</span>
    )
  );

export const Autocomplete15 = () => {
  const id = useId();

  return (
    <Autocomplete filter={fuzzyFilter} itemToStringValue={(part: Part) => part.name} items={parts}>
      <div className="flex w-72 flex-col items-start gap-2">
        <Label htmlFor={id}>Find a part</Label>
        <AutocompleteInput id={id} placeholder="Try “dck” or “mntr”" />
      </div>
      <AutocompletePopup>
        <AutocompleteEmpty>No parts match.</AutocompleteEmpty>
        <AutocompleteList>
          {(part: Part) => (
            <AutocompleteItem key={part.number} value={part}>
              <AutocompleteValue>
                {(query: string) => (
                  <span className="flex w-full justify-between gap-3">
                    <span>
                      <Highlight query={query} text={part.name} />
                    </span>
                    <span className="text-muted-foreground text-xs">{part.number}</span>
                  </span>
                )}
              </AutocompleteValue>
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompletePopup>
    </Autocomplete>
  );
};
