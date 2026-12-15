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
  NumberFieldGroup,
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
  { id: 'PC-204', name: 'Patch cable, 3 m', expected: 340 },
  { id: 'FC-210', name: 'Fiber cable, 3 m', expected: 96 },
  { id: 'CN-018', name: 'Cage nuts, 100', expected: 2400 },
];

type Counts = Record<string, number>;

const expectedCounts: Counts = Object.fromEntries(parts.map(({ id, expected }) => [id, expected]));

const Difference = ({ amount }: { amount: number }) => {
  if (amount === 0) return <span className="text-muted-foreground">0</span>;
  if (amount < 0)
    return <span className="font-semibold text-destructive-foreground">−{Math.abs(amount)}</span>;
  return <span className="font-semibold text-success-foreground">+{amount}</span>;
};

export function Table9() {
  const [counts, setCounts] = useState<Counts>({
    ...expectedCounts,
    'FC-210': 92,
    'CN-018': 2410,
  });
  const different = parts.filter(({ id, expected }) => counts[id] !== expected).length;

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Count, shelf B4</FrameTitle>
        <p className="text-muted-foreground text-sm">Vasilii Boldurean</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Count of shelf B4">
          <TableHeader>
            <TableRow>
              <TableHead>Part</TableHead>
              <TableHead className="text-right">Expected</TableHead>
              <TableHead className="w-28 text-right">Counted</TableHead>
              <TableHead className="w-24 text-right">Difference</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {parts.map(({ id, name, expected }) => (
              <TableRow key={id}>
                <TableCell>
                  <p className="font-medium leading-5">{name}</p>
                  <p className="text-muted-foreground text-xs leading-4">{id}</p>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">
                  {expected.toLocaleString('en')}
                </TableCell>
                <TableCell>
                  <NumberField
                    className="ms-auto w-21"
                    locale="en"
                    min={0}
                    onValueChange={(value) => setCounts({ ...counts, [id]: value ?? 0 })}
                    value={counts[id]}
                  >
                    <NumberFieldGroup>
                      <NumberFieldInput aria-label={`${name}, counted`} className="text-right" />
                    </NumberFieldGroup>
                  </NumberField>
                </TableCell>
                <TableCell className="text-right">
                  <Difference amount={(counts[id] ?? 0) - expected} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center justify-end gap-2 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="flex-1 text-muted-foreground text-sm @max-xs:basis-full">
          {different === 0
            ? 'Every count fits'
            : `${different} ${different === 1 ? 'count differs' : 'counts differ'}`}
        </p>
        <Button
          disabled={different === 0}
          onClick={() => setCounts(expectedCounts)}
          variant="ghost"
        >
          Undo all
        </Button>
        <Button>Save count</Button>
      </FrameFooter>
    </Frame>
  );
}
