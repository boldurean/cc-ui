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
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const rights = {
  see: { name: 'See', can: 'can only see now' },
  order: { name: 'Order', can: 'can order now' },
  approve: { name: 'Approve', can: 'can approve now' },
};

const people = {
  vasilii: { first: 'Vasilii', last: 'Boldurean', role: 'Site lead' },
  tim: { first: 'Tim', last: 'Collins', role: 'Field engineer' },
  michael: { first: 'Michael', last: 'Lever', role: 'Service desk' },
  fergal: { first: 'Fergal', last: 'Coffey', role: 'Purchasing' },
};

const ids = ['vasilii', 'tim', 'michael', 'fergal'] as const;

type Right = keyof typeof rights;
type PersonId = keyof typeof people;
type Given = Record<PersonId, Right>;

const start: Given = { vasilii: 'approve', tim: 'see', michael: 'order', fergal: 'approve' };

type RowProps = {
  person: (typeof people)[PersonId];
  right: Right;
  onChange: (right: Right) => void;
};

// The three choices share one cell, so the table stays a table and the radios stay one group.
const PersonRow = ({ person: { first, last, role }, right, onChange }: RowProps) => (
  <TableRow>
    <TableCell className="pe-0">
      <p className="font-medium leading-5">
        {first} <span className="@max-xs:hidden">{last}</span>
      </p>
      <p className="text-muted-foreground text-xs leading-4">{role}</p>
    </TableCell>
    <TableCell className="p-0 in-data-[slot=frame]:last:pe-0" colSpan={3}>
      <RadioGroup
        aria-label={`What ${first} can do`}
        className="grid grid-cols-3 gap-0"
        onValueChange={(value) => onChange(value as Right)}
        value={right}
      >
        {Object.entries(rights).map(([id, { name }]) => (
          <Label className="h-12 justify-center" key={id}>
            <Radio value={id} />
            <span className="sr-only">{name}</span>
          </Label>
        ))}
      </RadioGroup>
    </TableCell>
  </TableRow>
);

type Change = { id: PersonId; before: Right };

export function RadioGroup16() {
  const [given, setGiven] = useState(start);
  const [change, setChange] = useState<Change | null>({ id: 'michael', before: 'see' });

  const give = (id: PersonId, right: Right) => {
    setChange({ id, before: given[id] });
    setGiven({ ...given, [id]: right });
  };

  const undo = ({ id, before }: Change) => {
    setGiven({ ...given, [id]: before });
    setChange(null);
  };

  return (
    <Frame className="@container w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Who can do what</FrameTitle>
        <p className="text-muted-foreground text-sm">{ids.length} people</p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <Table aria-label="Who can do what">
          <TableHeader>
            <TableRow>
              <TableHead className="h-9 pe-0 text-xs">Person</TableHead>
              {Object.entries(rights).map(([id, { name }]) => (
                <TableHead
                  className="h-9 w-14 px-0 text-center text-xs in-data-[slot=frame]:last:pe-0 @max-xs:w-12"
                  key={id}
                >
                  {name}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {ids.map((id) => (
              <PersonRow
                key={id}
                onChange={(right) => give(id, right)}
                person={people[id]}
                right={given[id]}
              />
            ))}
          </TableBody>
        </Table>
      </FramePanel>
      <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {change === null
            ? 'All saved'
            : `${people[change.id].first} ${rights[given[change.id]].can}`}
        </p>
        <Button
          disabled={change === null}
          onClick={() => change !== null && undo(change)}
          variant="outline"
        >
          Undo
        </Button>
      </FrameFooter>
    </Frame>
  );
}
