'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Collapsible, CollapsiblePanel } from '@/registry/default/ui/collapsible';
import { Field, FieldDescription, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const ways = {
  fixed: { name: 'Fixed', note: 'It works again', action: 'Close ticket' },
  unseen: {
    name: 'Could not repeat',
    note: 'It did not happen while we looked',
    action: 'Close ticket',
  },
  same: {
    name: 'Same as another ticket',
    note: 'Both tickets close together',
    action: 'Close both',
  },
};

type Way = keyof typeof ways;

const thisTicket = 'INC-2231';

const otherTickets = [
  { id: 'INC-2187', title: 'A fan in rack A8 is loud' },
  { id: 'INC-2198', title: 'Rack A8 loses power at night' },
];

const start = { way: 'same', other: 'INC-2198' } as const;

const numberIn = (typed: string) => typed.trim().toUpperCase();
const findTicket = (typed: string) => otherTickets.find(({ id }) => id === numberIn(typed));

const problemOf = (typed: string) => {
  const number = numberIn(typed);
  if (number === '') return 'Enter the number of the other ticket';
  if (number === thisTicket) return 'Enter the other ticket, not this one';
  return findTicket(typed) === undefined ? 'Check the number, no ticket has it' : null;
};

const WayOption = ({ id }: { id: Way }) => (
  <Label className="items-start gap-2.5 font-normal">
    <Radio className="mt-0.5" value={id} />
    <span>
      <span className="block font-medium text-sm leading-5">{ways[id].name}</span>
      <span className="block text-muted-foreground text-xs leading-4">{ways[id].note}</span>
    </span>
  </Label>
);

type TicketFieldProps = { value: string; onChange: (value: string) => void };

// The line under the input shows the title of the ticket or the problem, so it is always there.
const TicketField = ({ value, onChange }: TicketFieldProps) => {
  const ticket = findTicket(value);

  return (
    <Field
      className="ps-8 pe-1 pt-3.5 sm:ps-7.5"
      name="other-ticket"
      validate={(typed) => problemOf(String(typed ?? ''))}
    >
      <FieldLabel>Ticket number</FieldLabel>
      <Input
        autoComplete="off"
        onValueChange={onChange}
        placeholder="e.g. INC-2198"
        value={value}
      />
      <div aria-live="polite" className="min-h-4">
        {ticket === undefined ? (
          <FieldError />
        ) : (
          <FieldDescription>{ticket.title}</FieldDescription>
        )}
      </div>
    </Field>
  );
};

export function RadioGroup18() {
  const [way, setWay] = useState<Way>(start.way);
  const [other, setOther] = useState<string>(start.other);

  const reset = () => {
    setWay(start.way);
    setOther(start.other);
  };

  return (
    <Card
      className="w-full max-w-md"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle id="ticket-solved">How was it solved?</CardTitle>
        <CardDescription>{thisTicket}, Switch in rack A8 reboots</CardDescription>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="ticket-solved"
          onValueChange={(value) => setWay(value as Way)}
          value={way}
        >
          <WayOption id="fixed" />
          <WayOption id="unseen" />
          <WayOption id="same" />
        </RadioGroup>
        <Collapsible open={way === 'same'}>
          {/* The panel cuts what sticks out, so the room for the focus ring lies inside it. */}
          <CollapsiblePanel className="-mx-1">
            <TicketField onChange={setOther} value={other} />
          </CollapsiblePanel>
        </Collapsible>
      </CardPanel>
      <CardFooter className="justify-end">
        <Button onClick={reset} variant="outline">
          Cancel
        </Button>
        {/* Both names of the button fit, so Cancel stays in its place. */}
        <Button className="min-w-30 sm:min-w-26" type="submit">
          {ways[way].action}
        </Button>
      </CardFooter>
    </Card>
  );
}
