'use client';

import { type KeyboardEvent, useState } from 'react';
import { Autocomplete, AutocompleteInput } from '@/registry/default/ui/autocomplete';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Kbd } from '@/registry/default/ui/kbd';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';

// The value of a site is how the names of its servers start.
const sites = [
  { label: 'Dublin', value: 'srv-dub-' },
  { label: 'Cork', value: 'srv-crk-' },
  { label: 'Leeds', value: 'srv-lds-' },
];

const firstNames = [
  'srv-dub-01',
  'srv-dub-02',
  'srv-dub-03',
  'srv-crk-01',
  'srv-crk-02',
  'srv-lds-01',
];

const numbersOf = (names: string[], start: string) =>
  names
    .filter((name) => name.startsWith(start))
    .map((name) => name.slice(start.length))
    .toSorted();

const firstFree = (taken: string[]) =>
  Array.from({ length: taken.length + 1 }, (_, place) => String(place + 1).padStart(2, '0')).find(
    (number) => !taken.includes(number)
  ) ?? '';

const takenNote = (taken: string[]) =>
  taken.length < 2
    ? `${taken.join('')} is taken`
    : `${taken.slice(0, -1).join(', ')} and ${taken.at(-1)} are taken`;

const problemWith = (name: string, names: string[], free: string) => {
  if (name.trim() === '' || name.endsWith('-')) return `Finish the name, ${free} is free`;
  return names.includes(name) ? `${name} is taken, ${free} is free` : null;
};

const SiteField = ({ value, onChange }: { value: string; onChange: (next: string) => void }) => (
  <Field>
    <FieldLabel>Site</FieldLabel>
    <Select items={sites} onValueChange={(next) => onChange(next ?? value)} value={value}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {sites.map((site) => (
          <SelectItem key={site.value} value={site.value}>
            {site.label}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

type RestProps = { text: string; rest: string; onFill: () => void };

// The gray end of the name. The typed part is there too, unseen, so the rest starts right after it.
const Rest = ({ text, rest, onFill }: RestProps) => (
  <>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center whitespace-pre px-3 text-base sm:text-sm"
    >
      <span className="invisible">{text}</span>
      <span className="text-muted-foreground">{rest}</span>
    </span>
    <Button
      aria-label={`Fill in ${text}${rest}`}
      className="absolute end-1 top-1/2 -translate-y-1/2"
      onClick={onFill}
      onMouseDown={(event) => event.preventDefault()}
      size="xs"
      tabIndex={-1}
      variant="ghost"
    >
      <span className="group-focus-within/name:pointer-fine:hidden">Fill in</span>
      <Kbd className="hidden group-focus-within/name:pointer-fine:inline-flex">Tab</Kbd>
    </Button>
  </>
);

type NameFieldProps = {
  text: string;
  free: string;
  names: string[];
  note: string;
  onChange: (next: string) => void;
};

const NameField = ({ text, free, names, note, onChange }: NameFieldProps) => {
  const rest = text !== '' && free.startsWith(text) ? free.slice(text.length) : '';
  const fillOnTab = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || event.shiftKey || rest === '') return;
    event.preventDefault();
    onChange(free);
  };

  return (
    <Field validate={(value) => problemWith(String(value), names, free)}>
      <FieldLabel>Host name</FieldLabel>
      <div className="group/name relative w-full">
        {/* One answer needs no list. It stands in the field itself, so the list stays closed. */}
        <Autocomplete mode="inline" onValueChange={onChange} open={false} value={text}>
          <AutocompleteInput
            className="*:data-[slot=autocomplete-input]:pe-16"
            onKeyDown={(event) => {
              // Without a list, Escape would empty the field.
              event.preventBaseUIHandler();
              fillOnTab(event);
            }}
            placeholder={`e.g. ${free}`}
          />
        </Autocomplete>
        {rest !== '' && <Rest onFill={() => onChange(free)} rest={rest} text={text} />}
      </div>
      <FieldDescription className="data-invalid:hidden">
        {note}
        {rest !== '' && <span className="sr-only">. Press Tab to fill in {free}</span>}
      </FieldDescription>
      <FieldError />
    </Field>
  );
};

export function Autocomplete21() {
  const [start, setStart] = useState('srv-dub-');
  const [text, setText] = useState('srv-dub-');
  const [names, setNames] = useState(firstNames);
  const [added, setAdded] = useState('');
  const taken = numbersOf(names, start);

  // A name of its own stays, only the start of the old site makes way.
  const changeSite = (next: string) => {
    setStart(next);
    if (text.startsWith(start)) setText(next);
  };
  const addServer = () => {
    setNames([...names, text]);
    setAdded(text);
    setText(start);
  };

  return (
    <Form className="w-full max-w-82" onFormSubmit={addServer}>
      <Card>
        <CardHeader>
          <CardTitle>New server</CardTitle>
          <CardDescription>Rack server, 1U, for rack A6</CardDescription>
        </CardHeader>
        <CardPanel className="flex flex-col gap-5">
          <SiteField onChange={changeSite} value={start} />
          <NameField
            free={`${start}${firstFree(taken)}`}
            names={names}
            note={takenNote(taken)}
            onChange={setText}
            text={text}
          />
        </CardPanel>
        <CardFooter>
          <CardDescription aria-live="polite">
            {added === '' ? 'Goes in at 11:30' : `${added} added`}
          </CardDescription>
          <Button type="submit">Add server</Button>
        </CardFooter>
      </Card>
    </Form>
  );
}
