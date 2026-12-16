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
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import { Textarea } from '@/registry/default/ui/textarea';

const answers = { all: 'All 8 arrived', some: 'Some are missing' };

type Answer = keyof typeof answers;
type MissingProps = { value: string; onChange: (value: string) => void };

const Missing = ({ value, onChange }: MissingProps) => (
  <Field>
    <FieldLabel>What is missing?</FieldLabel>
    <Textarea
      className="*:min-h-24"
      onChange={({ currentTarget }) => onChange(currentTarget.value)}
      placeholder="Two boxes of patch cables"
      value={value}
    />
    <FieldDescription>Vasilii and Northlink can read this</FieldDescription>
  </Field>
);

export function RadioGroup17() {
  const [answer, setAnswer] = useState<Answer>('some');
  const [missing, setMissing] = useState('One box of SSDs, 960 GB');
  const unclear = answer === 'some' && missing.trim() === '';

  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle id="boxes-arrived">Did all 8 boxes arrive?</CardTitle>
      </CardHeader>
      <CardPanel>
        <RadioGroup
          aria-labelledby="boxes-arrived"
          className="gap-2"
          onValueChange={(value) => setAnswer(value as Answer)}
          value={answer}
        >
          {Object.entries(answers).map(([id, name]) => (
            <Label
              className="h-11 gap-2.5 rounded-lg border border-input px-3 has-data-checked:border-primary has-data-checked:ring-1 has-data-checked:ring-primary"
              key={id}
            >
              <Radio value={id} />
              {name}
            </Label>
          ))}
        </RadioGroup>
        <Collapsible open={answer === 'some'}>
          {/* The panel cuts what sticks out, so the room for the focus ring lies inside it. */}
          <CollapsiblePanel className="-mx-1">
            <div className="px-1 pt-4">
              <Missing onChange={setMissing} value={missing} />
            </div>
          </CollapsiblePanel>
        </Collapsible>
      </CardPanel>
      <CardFooter>
        <CardDescription aria-live="polite">
          {unclear ? 'Say what is missing' : 'PO-48209'}
        </CardDescription>
        <Button disabled={unclear}>Send</Button>
      </CardFooter>
    </Card>
  );
}
