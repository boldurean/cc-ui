'use client';

import { MapPinIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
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

type Reader = { name: string; note: string; initials?: string; color?: string };

const vasilii: Reader = {
  name: 'Vasilii Boldurean',
  note: 'vasilii@example.com',
  initials: 'VB',
  color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
};
const tim: Reader = {
  name: 'Tim Collins',
  note: 'tim.collins@example.com',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};
const michael: Reader = {
  name: 'Michael Lever',
  note: 'michael.lever@example.com',
  initials: 'ML',
  color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
};
const fergal: Reader = {
  name: 'Fergal Coffey',
  note: 'fergal.coffey@example.com',
  initials: 'FC',
  color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
};
const dublin: Reader = { name: 'Everyone in Dublin', note: '14 people' };

const readers = [michael, tim, vasilii, fergal, dublin];

// A site has no initials, so it gets a pin in a square.
const Face = ({ reader: { initials, color }, size }: { reader: Reader; size: string }) =>
  initials === undefined ? (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-md border bg-muted ${size}`}
    >
      <MapPinIcon className="size-3.5" />
    </span>
  ) : (
    <Avatar aria-hidden="true" className={size}>
      <AvatarFallback className={color}>{initials}</AvatarFallback>
    </Avatar>
  );

const Match = ({ text, query }: { text: string; query: string }) => {
  const start = text.toLowerCase().indexOf(query.toLowerCase());
  const end = start + query.length;
  return query === '' || start === -1 ? (
    text
  ) : (
    <>
      {text.slice(0, start)}
      <strong className="font-semibold">{text.slice(start, end)}</strong>
      {text.slice(end)}
    </>
  );
};

const ReaderOption = ({ reader, query }: { reader: Reader; query: string }) => (
  <span className="flex items-center gap-2.5">
    <Face reader={reader} size="size-7 text-[.625rem]" />
    <span className="min-w-0 flex-1">
      <span className="block truncate leading-5">
        <Match query={query} text={reader.name} />
      </span>
      <span className="block truncate text-muted-foreground text-xs leading-4">{reader.note}</span>
    </span>
  </span>
);

const ReaderChip = ({ reader }: { reader: Reader }) => (
  <ComboboxChip
    aria-label={reader.name}
    removeProps={{ 'aria-label': `Remove ${reader.name}` }}
    render={<Badge variant="secondary" />}
  >
    <Face reader={reader} size="-ms-1 me-0.5 size-4.5 text-[.5rem]" />
    {reader.name}
  </ComboboxChip>
);

const ReaderField = ({ id }: { id: string }) => (
  <ComboboxChips>
    <ComboboxValue>
      {(picked: Reader[]) => (
        <>
          {picked.map((reader) => (
            <ReaderChip key={reader.name} reader={reader} />
          ))}
          <ComboboxChipsInput
            id={id}
            placeholder={picked.length > 0 ? undefined : 'A name or a site'}
          />
        </>
      )}
    </ComboboxValue>
  </ComboboxChips>
);

export function Badge18() {
  const id = useId();
  const [picked, setPicked] = useState([vasilii, tim]);
  const [query, setQuery] = useState('');

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Share the plan of rack A4</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col items-start gap-2">
        <Label htmlFor={id}>Send to</Label>
        <Combobox
          autoHighlight
          inputValue={query}
          itemToStringLabel={({ name }: Reader) => name}
          items={readers}
          multiple
          onInputValueChange={setQuery}
          onValueChange={setPicked}
          value={picked}
        >
          <ReaderField id={id} />
          <ComboboxPopup>
            <ComboboxEmpty>Nobody has that name</ComboboxEmpty>
            <ComboboxList>
              {(reader: Reader) => (
                <ComboboxItem className="py-1.5" key={reader.name} value={reader}>
                  <ReaderOption query={query.trim()} reader={reader} />
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </Combobox>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {picked.length === 0 ? 'Pick who gets it' : 'They can look, not edit'}
        </CardDescription>
        <Button disabled={picked.length === 0}>Send</Button>
      </CardFooter>
    </Card>
  );
}
