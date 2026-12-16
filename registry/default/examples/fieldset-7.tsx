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
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';

const answers = [
  { id: 'back', name: 'Send it back', note: 'Hartmann picks it up' },
  { id: 'keep', name: 'Wipe it and keep it', note: 'Goes to shelf B4 as a spare' },
  { id: 'destroy', name: 'Have it destroyed', note: 'You get a paper that proves it' },
];

const Answer = ({ id, name, note }: (typeof answers)[number]) => (
  <Label className="items-start gap-2.5">
    <Radio className="mt-0.5" value={id} />
    <span>
      <span className="block text-sm leading-5">{name}</span>
      <span className="block font-normal text-muted-foreground text-xs leading-4">{note}</span>
    </span>
  </Label>
);

type PaperFieldProps = { email: string; onChange: (email: string) => void };

// The error takes the place of the hint, so the buttons below stay where they are.
const PaperField = ({ email, onChange }: PaperFieldProps) => (
  <Field className="group ps-7 pt-3.5 sm:ps-6.5">
    <FieldLabel>Send the paper to</FieldLabel>
    <Input autoComplete="off" onValueChange={onChange} required type="email" value={email} />
    <FieldDescription className="group-data-invalid:hidden">It comes as a PDF</FieldDescription>
    <FieldError>Type a whole email address</FieldError>
  </Field>
);

export function Fieldset7() {
  const [answer, setAnswer] = useState('destroy');
  const [email, setEmail] = useState('vasilii@example.com');

  return (
    <Card
      className="w-full max-w-82"
      render={<Form onSubmit={(event) => event.preventDefault()} />}
    >
      <CardHeader>
        <CardTitle>Swap a disk</CardTitle>
        <CardDescription>SSD, 960 GB · rack A1</CardDescription>
      </CardHeader>
      <CardPanel>
        <Fieldset className="min-w-0">
          <FieldsetLegend className="pb-3.5 text-sm leading-5">
            What happens to the old disk?
          </FieldsetLegend>
          <RadioGroup
            className="gap-4"
            onValueChange={(value) => setAnswer(String(value))}
            value={answer}
          >
            {answers.map((option) => (
              <Answer key={option.id} {...option} />
            ))}
          </RadioGroup>
          <Collapsible open={answer === 'destroy'}>
            {/* The panel cuts off what sticks out. Four more pixels keep the focus ring whole. */}
            <CollapsiblePanel className="-me-1 pe-1">
              <PaperField email={email} onChange={setEmail} />
            </CollapsiblePanel>
          </Collapsible>
        </Fieldset>
      </CardPanel>
      <CardFooter className="*:flex-1">
        <Button variant="outline">Back</Button>
        <Button type="submit">Order the swap</Button>
      </CardFooter>
    </Card>
  );
}
