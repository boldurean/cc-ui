'use client';

import { PlusIcon, XIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxPopup,
  useComboboxFilter,
} from '@/registry/default/ui/combobox';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', price: 4 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', price: 6 },
  { id: 'RK-220', name: 'Rail kit, 2U', price: 5 },
  { id: 'CN-018', name: 'Cage nuts, 100', price: 9 },
  { id: 'PW-112', name: 'Power cable set', price: 12.5 },
  { id: 'SD-018', name: 'SSD, 960 GB', price: 50 },
];

type Part = (typeof parts)[number];
type Line = { id: number; part: Part | null; pieces: number | null };

const partOf = (id: string) => parts.find((part) => part.id === id) ?? null;

const firstLines: Line[] = [
  { id: 1, part: partOf('PC-204'), pieces: 120 },
  { id: 2, part: partOf('FC-210'), pieces: 60 },
  { id: 3, part: null, pieces: null },
];

const emptyLine = (lines: Line[]): Line => ({
  id: Math.max(0, ...lines.map(({ id }) => id)) + 1,
  part: null,
  pieces: null,
});

const costOf = ({ part, pieces }: Line) => (part?.price ?? 0) * (pieces ?? 0);
const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const count = (amount: number, one: string, many: string) =>
  `${amount.toLocaleString('en')} ${amount === 1 ? one : many}`;

// Only a line with a part and a number of pieces counts.
const totalsOf = (lines: Line[]) => {
  const full = lines.filter((line) => costOf(line) > 0);
  return {
    lines: full.length,
    pieces: full.reduce((sum, { pieces }) => sum + (pieces ?? 0), 0),
    cost: full.reduce((sum, line) => sum + costOf(line), 0),
  };
};

const columns =
  'grid grid-cols-[minmax(0,1fr)_4.5rem_4rem_1.75rem] items-center gap-2 @max-sm:grid-cols-[4.5rem_minmax(0,1fr)_1.75rem]';

type PartFieldProps = {
  part: Part | null;
  label: string;
  autoFocus: boolean;
  onChange: (part: Part | null) => void;
};

const PartField = ({ part, label, autoFocus, onChange }: PartFieldProps) => {
  const { contains } = useComboboxFilter();

  return (
    <div className="relative @max-sm:col-span-full">
      <Combobox
        autoHighlight
        filter={({ id, name }: Part, query) => contains(id, query) || contains(name, query)}
        itemToStringLabel={({ name }: Part) => name}
        items={parts}
        onValueChange={onChange}
        value={part}
      >
        <ComboboxInput
          aria-label={label}
          autoFocus={autoFocus}
          className="*:data-[slot=combobox-input]:pe-16"
          placeholder="Name or number"
          showTrigger={false}
        />
        <ComboboxPopup>
          <ComboboxEmpty>No part like this</ComboboxEmpty>
          <ComboboxList>
            {(option: Part) => (
              <ComboboxItem key={option.id} value={option}>
                {option.name} <span className="ms-1 text-muted-foreground">{option.id}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxPopup>
      </Combobox>
      <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-muted-foreground text-sm">
        {part?.id}
      </span>
    </div>
  );
};

type LineRowProps = {
  line: Line;
  place: number;
  autoFocus: boolean;
  onChange: (change: Partial<Line>) => void;
  onRemove: () => void;
};

const LineRow = ({ line, place, autoFocus, onChange, onRemove }: LineRowProps) => {
  const { part, pieces } = line;
  const cost = costOf(line);

  return (
    <li className={columns}>
      <PartField
        autoFocus={autoFocus}
        label={`Part, line ${place}`}
        onChange={(next) => onChange({ part: next })}
        part={part}
      />
      <NumberField
        locale="en"
        min={0}
        onValueChange={(next) => onChange({ pieces: next })}
        value={pieces}
      >
        <NumberFieldGroup>
          <NumberFieldInput
            aria-label={`Pieces, line ${place}`}
            className="text-left"
            placeholder="0"
          />
        </NumberFieldGroup>
      </NumberField>
      <span className="text-right text-sm tabular-nums">{cost > 0 ? euros(cost) : '–'}</span>
      <Button
        aria-label={`Remove ${part?.name ?? 'the empty line'}`}
        className="text-muted-foreground"
        onClick={onRemove}
        size="icon-sm"
        variant="ghost"
      >
        <XIcon aria-hidden="true" />
      </Button>
    </li>
  );
};

const Totals = ({ lines }: { lines: Line[] }) => {
  const totals = totalsOf(lines);

  return (
    <FrameFooter
      aria-live="polite"
      className="flex items-center justify-between gap-4 px-4 py-3 text-sm tabular-nums"
    >
      <span className="text-muted-foreground">
        {count(totals.lines, 'line', 'lines')}, {count(totals.pieces, 'piece', 'pieces')}
      </span>
      <span className="me-9 font-semibold">{euros(totals.cost)}</span>
    </FrameFooter>
  );
};

export function Fieldset5() {
  const addRef = useRef<HTMLButtonElement>(null);
  const [lines, setLines] = useState(firstLines);
  // A line that was just added takes the focus. Nothing does when the page opens.
  const [added, setAdded] = useState<number | null>(null);

  const add = () => {
    const line = emptyLine(lines);
    setLines([...lines, line]);
    setAdded(line.id);
  };
  const change = (id: number, part: Partial<Line>) =>
    setLines(lines.map((line) => (line.id === id ? { ...line, ...part } : line)));
  const remove = (id: number) => {
    setLines(lines.filter((line) => line.id !== id));
    addRef.current?.focus();
  };

  return (
    <Fieldset className="w-full min-w-0 max-w-md">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FieldsetLegend className="text-sm">What to order</FieldsetLegend>
          <p className="text-muted-foreground text-sm">Hartmann</p>
        </FrameHeader>
        <FramePanel className="flex flex-col items-start gap-3 p-4 pt-3">
          <div
            aria-hidden="true"
            className={`${columns} w-full font-medium text-sm @max-sm:hidden`}
          >
            <span>Part</span>
            <span>Pieces</span>
            <span className="text-right">Cost</span>
          </div>
          <ul className="flex w-full flex-col gap-2 @max-sm:gap-5">
            {lines.map((line, index) => (
              <LineRow
                autoFocus={line.id === added}
                key={line.id}
                line={line}
                onChange={(part) => change(line.id, part)}
                onRemove={() => remove(line.id)}
                place={index + 1}
              />
            ))}
          </ul>
          <Button onClick={add} ref={addRef} size="sm" variant="outline">
            <PlusIcon aria-hidden="true" />
            Add line
          </Button>
        </FramePanel>
        <Totals lines={lines} />
      </Frame>
    </Fieldset>
  );
}
