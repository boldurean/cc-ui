'use client';

import { type FormEvent, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Fieldset, FieldsetLegend } from '@/registry/default/ui/fieldset';
import { Form } from '@/registry/default/ui/form';
import { Input } from '@/registry/default/ui/input';

// The two facts with a `fix` are the ones people can ask to change.
const facts = [
  { name: 'Supplier', value: 'Northlink', fix: '' },
  { name: 'Covers', value: '3 core switches', fix: 'Type what it covers' },
  { name: 'Ends', value: '31 March 2027', fix: 'Type the last day' },
  { name: 'Cost', value: '€4,800 a year', fix: '' },
];

type Fact = (typeof facts)[number];
type Step = 'signed' | 'asking' | 'asked';

const agreed: Record<string, string> = Object.fromEntries(
  facts.filter(({ fix }) => fix !== '').map(({ name, value }) => [name, value])
);

const notes: Record<Step, string> = {
  signed: 'Signed by Fergal Coffey on 1 December',
  asking: 'Northlink answers with a new price',
  asked: 'You asked for a change today',
};

const FactText = ({ name, value, fix }: Fact) => (
  <div className={`flex flex-col gap-1 ${fix === '' ? '' : 'min-h-15 sm:min-h-14'}`}>
    <dt className="text-muted-foreground text-sm">{name}</dt>
    <dd className="font-medium text-sm">{value}</dd>
  </div>
);

type FactFieldProps = {
  fact: Fact;
  value: string;
  autoFocus: boolean;
  onChange: (value: string) => void;
};

const FactField = ({ fact, value, autoFocus, onChange }: FactFieldProps) => (
  <Field className="min-w-0 gap-1">
    <dt className="flex h-5 items-center">
      <FieldLabel>{fact.name}</FieldLabel>
    </dt>
    <dd className="w-full">
      <Input
        autoComplete="off"
        autoFocus={autoFocus}
        onValueChange={onChange}
        required
        value={value}
      />
      <FieldError className="pt-1">{fact.fix}</FieldError>
    </dd>
  </Field>
);

type ActionsProps = { step: Step; moved: boolean; same: boolean; onStep: (step: Step) => void };

// The focus follows the buttons that change places, but never on the first view of the page.
const Actions = ({ step, moved, same, onStep }: ActionsProps) => {
  if (step === 'asking')
    return (
      <>
        <Button className="@max-md:flex-1" onClick={() => onStep('signed')} variant="outline">
          Cancel
        </Button>
        <Button className="@max-md:flex-1" disabled={same} key="send" type="submit">
          Send request
        </Button>
      </>
    );
  return (
    <Button
      autoFocus={moved}
      className="@max-md:flex-1"
      key={step}
      onClick={() => onStep(step === 'signed' ? 'asking' : 'signed')}
      variant="outline"
    >
      {step === 'signed' ? 'Ask for a change' : 'Take it back'}
    </Button>
  );
};

export function Fieldset14() {
  const [moved, setMoved] = useState(false);
  const [step, setStep] = useState<Step>('signed');
  const [wish, setWish] = useState(agreed);
  const same = Object.entries(agreed).every(([name, value]) => wish[name]?.trim() === value);

  const go = (next: Step) => {
    setMoved(true);
    setStep(next);
    setWish(agreed);
  };
  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    go('asked');
  };

  return (
    <Form className="w-full max-w-2xl" onSubmit={send}>
      <Fieldset className="min-w-0">
        <Card className="@container">
          <CardHeader>
            <FieldsetLegend className="font-heading text-base leading-5">
              Support contract
            </FieldsetLegend>
            <CardDescription>Hall 1, Dublin</CardDescription>
            <CardAction>
              <Badge variant="success">Signed</Badge>
            </CardAction>
          </CardHeader>
          <CardPanel className="pb-4">
            <dl className="grid grid-cols-4 gap-x-4 gap-y-2 border-t pt-4 @max-xl:grid-cols-2 @max-sm:grid-cols-1">
              {facts.map((fact) =>
                step === 'asking' && fact.fix !== '' ? (
                  <FactField
                    autoFocus={fact.name === 'Covers'}
                    fact={fact}
                    key={fact.name}
                    onChange={(value) => setWish({ ...wish, [fact.name]: value })}
                    value={wish[fact.name] ?? ''}
                  />
                ) : (
                  <FactText key={fact.name} {...fact} />
                )
              )}
            </dl>
          </CardPanel>
          <CardFooter className="@max-md:flex-wrap">
            <CardDescription aria-live="polite" className="@max-md:basis-full @max-md:py-1">
              {notes[step]}
            </CardDescription>
            <Actions moved={moved} onStep={go} same={same} step={step} />
          </CardFooter>
        </Card>
      </Fieldset>
    </Form>
  );
}
