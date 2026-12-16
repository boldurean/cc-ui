'use client';

import { type FormEvent, useRef, useState } from 'react';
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/registry/default/ui/input-group';

const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

const hall = [
  { row: 'A', full: [1, 2, 3, 4, 5, 6, 7] },
  { row: 'B', full: [1, 2, 3, 4, 5, 6] },
  { row: 'C', full: [1, 3, 4] },
  { row: 'D', full: [1, 2] },
];

const freeRacks = hall.flatMap(({ row, full }) =>
  numbers.filter((number) => !full.includes(number)).map((number) => `${row}${number}`)
);

type Place = { row: string; number: number };

const readPlace = (text: string): Place | null => {
  const [, row, number] = text.match(/^([A-Z])([1-9]\d?)$/) ?? [];
  return row === undefined ? null : { row, number: Number(number) };
};

const problemWith = (text: string) => {
  const place = readPlace(text);
  if (place === null) return 'Type a row and a number, such as B7';
  const { row, number } = place;
  if (!hall.some((line) => line.row === row)) return 'Hall 1 has the rows A to D';
  if (freeRacks.includes(`${row}${number}`)) return null;
  const next = freeRacks.find((rack) => rack.startsWith(row));
  return numbers.includes(number)
    ? `Rack ${row}${number} is full. Try ${next}.`
    : `Row ${row} ends at rack ${row}8. Try ${next}.`;
};

const cells = {
  free: 'border border-input',
  full: 'bg-foreground/10',
  picked: 'bg-primary',
  wrong: 'border border-destructive border-dashed bg-destructive/8',
};

const cellOf = (rack: string, picked: boolean) => {
  const free = freeRacks.includes(rack);
  if (picked) return free ? cells.picked : cells.wrong;
  return free ? cells.free : cells.full;
};

const HallRow = ({ row, number }: { row: string; number?: number }) => (
  <>
    <span
      className={`self-center text-xs leading-none ${number === undefined ? 'text-muted-foreground' : 'font-semibold'}`}
    >
      {row}
    </span>
    {numbers.map((place) => (
      <span
        className={`aspect-square rounded-sm transition-colors ${cellOf(`${row}${place}`, place === number)}`}
        key={place}
      />
    ))}
    <span
      className={`aspect-square rounded-sm ${number === undefined || numbers.includes(number) ? '' : cells.wrong}`}
    />
  </>
);

const HallMap = ({ place }: { place: Place | null }) => (
  <div className="relative">
    <p className="sr-only">Free racks in Hall 1: {freeRacks.join(', ')}</p>
    <div
      aria-hidden="true"
      className="grid grid-cols-[1rem_repeat(9,minmax(0,1fr))] gap-2 @max-2xs:gap-1.5"
    >
      <span />
      {numbers.map((number) => (
        <span className="text-center text-muted-foreground text-xs" key={number}>
          {number}
        </span>
      ))}
      <span />
      {hall.map(({ row }) => (
        <HallRow key={row} number={place?.row === row ? place.number : undefined} row={row} />
      ))}
    </div>
  </div>
);

export function InputGroup26() {
  const field = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('B9');
  const [checked, setChecked] = useState(true);
  const [moved, setMoved] = useState(false);
  const problem = problemWith(text);
  const wrong = checked && problem !== null;

  // Red comes only after people leave the field, and goes as soon as the rack is right.
  const type = (next: string) => {
    const rack = next.toUpperCase().replace(/\s/g, '');
    setText(rack);
    setChecked(checked && problemWith(rack) !== null);
    setMoved(false);
  };
  const move = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked(true);
    setMoved(problem === null);
    if (problem !== null) field.current?.focus();
  };

  return (
    <Card className="@container w-full max-w-82" render={<form noValidate onSubmit={move} />}>
      <CardHeader>
        <CardTitle>Move the GPU server</CardTitle>
        <CardDescription>GPU server, 4U · SR-440</CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-4">
        <HallMap place={readPlace(text)} />
        <Field invalid={wrong}>
          <FieldLabel>New place in Hall 1</FieldLabel>
          <InputGroup>
            <InputGroupInput
              autoCapitalize="characters"
              autoComplete="off"
              autoCorrect="off"
              onBlur={() => setChecked(true)}
              onValueChange={type}
              ref={field}
              spellCheck={false}
              value={text}
            />
            <InputGroupAddon>
              <InputGroupText>Rack</InputGroupText>
            </InputGroupAddon>
            <InputGroupAddon align="inline-end">
              <InputGroupText>U 22</InputGroupText>
            </InputGroupAddon>
          </InputGroup>
          <div aria-live="polite" className="@max-2xs:min-h-8">
            {wrong ? (
              <FieldError match>{problem}</FieldError>
            ) : (
              <FieldDescription>
                {problem ?? (moved ? `The server moves to rack ${text}` : `Rack ${text} is free`)}
              </FieldDescription>
            )}
          </div>
        </Field>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Cancel</Button>
        <Button type="submit">Move</Button>
      </CardFooter>
    </Card>
  );
}
