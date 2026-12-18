'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardFrame,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from '@/registry/default/ui/card';
import { Checkbox } from '@/registry/default/ui/checkbox';
import { CheckboxGroup } from '@/registry/default/ui/checkbox-group';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Field, FieldLabel } from '@/registry/default/ui/field';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const names = ['Person', 'Access', 'End', 'Check'];
const people = ['Fergal Coffey', 'Anton Klymko', 'Michael Lever'];
const places = ['File store', 'Monitoring', 'Server consoles'];
const ends = ['Friday, 18 December', 'Thursday, 31 December', 'Sunday, 31 January'];

const firstWish = { person: 'Fergal Coffey', access: ['File store'], end: 'Thursday, 31 December' };

type Wish = typeof firstWish;
type PartProps = { wish: Wish; change: (changes: Partial<Wish>) => void };

const Person = ({ wish, change }: PartProps) => (
  <Field>
    <FieldLabel>Who needs access</FieldLabel>
    <Select onValueChange={(person) => person && change({ person })} value={wish.person}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {people.map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  </Field>
);

const Access = ({ wish, change }: PartProps) => (
  <div className="flex flex-col gap-3">
    <p className="font-medium text-sm">What should {wish.person} reach from outside?</p>
    <CheckboxGroup
      aria-label="Places"
      onValueChange={(access) => change({ access })}
      value={wish.access}
    >
      {places.map((place) => (
        <Label key={place}>
          <Checkbox value={place} />
          {place}
        </Label>
      ))}
    </CheckboxGroup>
  </div>
);

const End = ({ wish, change }: PartProps) => (
  <div className="flex flex-col gap-3">
    <p className="font-medium text-sm">When should the access end?</p>
    <RadioGroup
      aria-label="End"
      onValueChange={(end) => change({ end: String(end) })}
      value={wish.end}
    >
      {ends.map((end) => (
        <Label key={end}>
          <Radio value={end} />
          {end}
        </Label>
      ))}
    </RadioGroup>
  </div>
);

const Check = ({ wish }: PartProps) => (
  <DescriptionList>
    <DescriptionItem>
      <DescriptionLabel>Person</DescriptionLabel>
      <DescriptionValue>{wish.person}</DescriptionValue>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionLabel>Access</DescriptionLabel>
      <DescriptionValue>{wish.access.join(', ')}</DescriptionValue>
    </DescriptionItem>
    <DescriptionItem>
      <DescriptionLabel>End</DescriptionLabel>
      <DescriptionValue>{wish.end}</DescriptionValue>
    </DescriptionItem>
  </DescriptionList>
);

const Sent = ({ wish }: PartProps) => (
  <p className="text-sm">
    Sent. {wish.person} gets a message as soon as the service desk opens the access.
  </p>
);

export function Stepper5() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [wish, setWish] = useState(firstWish);
  const isSent = step > names.length;
  const shared = {
    change: (changes: Partial<Wish>) => setWish({ ...wish, ...changes }),
    wish,
  };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isSent) restart();
    else goTo(step + 1);
  };

  return (
    <CardFrame className="w-full max-w-xl" render={<form onSubmit={submit} />}>
      <CardFrameHeader>
        <CardFrameTitle>Ask for remote access</CardFrameTitle>
      </CardFrameHeader>
      <Stepper
        aria-label="Ask for remote access"
        canOpen={isSent ? () => false : undefined}
        className="px-3 pb-3"
        onValueChange={goTo}
        reached={reached}
        value={step}
      >
        {names.map((name, index) => (
          <StepperItem key={name} step={index + 1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperTitle>{name}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      <StepperStatus className="sr-only">
        {isSent ? 'Sent' : `Step ${step} of ${names.length}`}
      </StepperStatus>
      <Card>
        <CardPanel className="min-h-50 sm:min-h-41">
          {step === 1 && <Person {...shared} />}
          {step === 2 && <Access {...shared} />}
          {step === 3 && <End {...shared} />}
          {step === 4 && <Check {...shared} />}
          {isSent && <Sent {...shared} />}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex gap-2 px-1 pt-2 pb-1">
        {step > 1 && !isSent && (
          <Button onClick={() => goTo(step - 1)} variant="ghost">
            Back
          </Button>
        )}
        <Button className="ms-auto" disabled={wish.access.length === 0} type="submit">
          {isSent ? 'Ask for somebody else' : step === names.length ? 'Send' : 'Continue'}
        </Button>
      </CardFrameFooter>
    </CardFrame>
  );
}
