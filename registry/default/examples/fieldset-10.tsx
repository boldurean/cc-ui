'use client';

import { cn } from 'cn';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Frame, FrameFooter, FrameHeader, FramePanel } from '@/registry/default/ui/frame';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const people = [
  {
    id: 'tim',
    name: 'Tim Collins',
    role: 'Field engineer',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    id: 'anton',
    name: 'Anton Klymko',
    role: 'Field engineer',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  {
    id: 'michael',
    name: 'Michael Lever',
    role: 'Service desk',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
];

type Person = (typeof people)[number];
type Ways = { mail: boolean; call: boolean };
type Choice = Record<string, Ways>;

// What was saved the last time.
const saved: Choice = {
  tim: { mail: true, call: true },
  anton: { mail: true, call: false },
  michael: { mail: false, call: false },
};

const none: Ways = { mail: false, call: false };

const callText = (called: Person[], choice: Choice) => {
  const caller = called.at(0);
  if (caller === undefined) return 'nobody gets a call';
  if (called.length > 1) return `${called.length} get a call`;
  return `${caller.name} gets a call${choice[caller.id]?.mail ? ' too' : ''}`;
};

const summaryOf = (choice: Choice) => {
  const reached = people.filter(({ id }) => choice[id]?.mail || choice[id]?.call);
  const called = people.filter(({ id }) => choice[id]?.call);
  if (reached.length === 0) return 'Nobody gets the alert yet';
  return `${reached.length === 1 ? '1 person' : `${reached.length} people`}, ${callText(called, choice)}`;
};

type PersonRowProps = { person: Person; ways: Ways; onChange: (ways: Ways) => void };

const PersonRow = ({ person, ways, onChange }: PersonRowProps) => (
  <TableRow>
    <TableCell className="whitespace-normal py-2">
      <div className="flex items-center gap-3">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(7)] @max-xs:hidden">
          <AvatarFallback className={cn('text-[.625rem]', person.color)}>
            {person.initials}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-medium text-sm leading-5">{person.name}</p>
          <p className="text-muted-foreground text-xs leading-4">{person.role}</p>
        </div>
      </div>
    </TableCell>
    <TableCell className="px-0 text-center">
      <Checkbox
        aria-label={`Email to ${person.name}`}
        checked={ways.mail}
        onCheckedChange={(mail) => onChange({ ...ways, mail })}
      />
    </TableCell>
    <TableCell className="ps-0 text-center">
      <Checkbox
        aria-label={`Call to ${person.name}`}
        checked={ways.call}
        onCheckedChange={(call) => onChange({ ...ways, call })}
      />
    </TableCell>
  </TableRow>
);

export function Fieldset10() {
  const [choice, setChoice] = useState(saved);

  return (
    <Fieldset className="w-full min-w-0 max-w-md">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
          <FieldsetLegend className="text-sm">Who gets the alert</FieldsetLegend>
          <p className="text-muted-foreground text-sm @max-2xs:hidden">Server room, Dublin</p>
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="h-9 text-xs">Name</TableHead>
                <TableHead className="h-9 w-16 px-0 text-center text-xs">Email</TableHead>
                <TableHead className="h-9 w-14 ps-0 text-center text-xs">Call</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {people.map((person) => (
                <PersonRow
                  key={person.id}
                  onChange={(ways) => setChoice({ ...choice, [person.id]: ways })}
                  person={person}
                  ways={choice[person.id] ?? none}
                />
              ))}
            </TableBody>
          </Table>
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1 @max-2xs:flex-col @max-2xs:items-stretch @max-2xs:gap-2 @max-2xs:ps-1">
          {/* Two lines are kept free on a phone, so the button stays where it is. */}
          <p
            aria-live="polite"
            className="flex items-center text-muted-foreground text-sm @max-md:min-h-10 @max-2xs:px-3"
          >
            {summaryOf(choice)}
          </p>
          <Button>Save alerts</Button>
        </FrameFooter>
      </Frame>
    </Fieldset>
  );
}
