'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const parts = [
  { id: 'PC-204', name: 'Patch cable, 3 m', stock: 340 },
  { id: 'PW-112', name: 'Power cable set', stock: 40 },
  { id: 'SD-018', name: 'SSD, 960 GB', stock: 18 },
];

type Part = (typeof parts)[number];
type Moves = Record<string, number | null>;

const counted = (amount: number, one: string, many: string) =>
  `${amount} ${amount === 1 ? one : many}`;

type PartRowProps = {
  part: Part;
  move: number | null;
  onMoveChange: (move: number | null) => void;
};

const PartRow = ({ part: { id, name, stock }, move, onMoveChange }: PartRowProps) => {
  const stays = stock - (move ?? 0);

  return (
    <TableRow>
      <TableCell className="whitespace-normal">
        <p className="font-medium leading-5">{name}</p>
        <p className="text-muted-foreground text-xs leading-4">
          {id}
          <span className="@sm:hidden">, {stays} stay</span>
        </p>
      </TableCell>
      <TableCell className="text-right text-muted-foreground @max-sm:hidden">{stock}</TableCell>
      <TableCell>
        <NumberField
          className="w-28 sm:w-25"
          locale="en"
          max={stock}
          min={0}
          onValueChange={onMoveChange}
          size="sm"
          value={move}
        >
          <NumberFieldGroup>
            <NumberFieldDecrement aria-label={`Decrease ${name}`} />
            <NumberFieldInput
              aria-label={`${name}, pieces to move`}
              className="in-data-[size=sm]:px-0"
            />
            <NumberFieldIncrement aria-label={`Increase ${name}`} />
          </NumberFieldGroup>
        </NumberField>
      </TableCell>
      <TableCell className="text-right @max-sm:hidden">{stays}</TableCell>
    </TableRow>
  );
};

export function NumberField14() {
  const [moves, setMoves] = useState<Moves>({ 'PC-204': 40, 'PW-112': 8, 'SD-018': 0 });
  const amounts = parts.map(({ id }) => moves[id] ?? 0);
  const moved = amounts.filter((amount) => amount > 0).length;
  const pieces = amounts.reduce((sum, amount) => sum + amount, 0);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Move to Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">From Cork</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Parts to move from Cork to Dublin">
          <TableHeader>
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead className="text-right @max-sm:hidden">Cork</TableHead>
              <TableHead className="w-px text-center">Move</TableHead>
              <TableHead className="text-right @max-sm:hidden">Stays</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map((part) => (
              <PartRow
                key={part.id}
                move={moves[part.id] ?? null}
                onMoveChange={(move) => setMoves({ ...moves, [part.id]: move })}
                part={part}
              />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {counted(moved, 'part', 'parts')}, {counted(pieces, 'piece', 'pieces')}
        </p>
        <Button disabled={pieces === 0}>Move {counted(pieces, 'piece', 'pieces')}</Button>
      </FrameFooter>
    </Frame>
  );
}
