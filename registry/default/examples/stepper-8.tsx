'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFrame, CardPanel } from '@/registry/default/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from '@/registry/default/ui/select';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const firstSite = { address: '14 Harbour Road, Cork', halls: 'One', lead: 'Tim Collins' };

type Site = typeof firstSite;
type Part = keyof Site;

const parts: { part: Part; title: string; label: string; help: string }[] = [
  {
    part: 'address',
    title: 'Address',
    label: 'Address of the site',
    help: 'Drivers and field engineers see it.',
  },
  {
    part: 'halls',
    title: 'Server rooms',
    label: 'How many server rooms',
    help: 'You can add more of them later.',
  },
  {
    part: 'lead',
    title: 'Site lead',
    label: 'Who looks after it',
    help: 'This person hears about every fault at the site.',
  },
];

const choices: Partial<Record<Part, string[]>> = {
  halls: ['One', 'Two', 'Three'],
  lead: ['Tim Collins', 'Anton Klymko', 'Vasilii Boldurean'],
};

type AnswerProps = { part: Part; site: Site; change: (value: string) => void };

const Answer = ({ part, site, change }: AnswerProps) =>
  choices[part] === undefined ? (
    <Input onChange={({ target }) => change(target.value)} value={site[part]} />
  ) : (
    <Select onValueChange={(value) => value && change(value)} value={site[part]}>
      <SelectTrigger>
        <SelectValue />
      </SelectTrigger>
      <SelectPopup>
        {choices[part].map((choice) => (
          <SelectItem key={choice} value={choice}>
            {choice}
          </SelectItem>
        ))}
      </SelectPopup>
    </Select>
  );

export function Stepper8() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [site, setSite] = useState(firstSite);
  const now = parts.at(step - 1);
  const isOpen = step > parts.length;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isOpen) restart();
    else goTo(Math.max(step + 1, reached));
  };

  return (
    <div className="@container w-full max-w-2xl">
      <CardFrame className="@lg:flex-row" render={<form onSubmit={submit} />}>
        <div className="shrink-0 p-3 @lg:w-52">
          <Stepper
            aria-label="Open a site in Cork"
            canOpen={isOpen ? () => false : undefined}
            onValueChange={goTo}
            orientation="vertical"
            reached={reached}
            value={step}
          >
            {parts.map(({ part, title }, index) => (
              <StepperItem key={part} step={index + 1}>
                <StepperTrigger>
                  <StepperMarker />
                  <StepperContent>
                    <StepperTitle>{title}</StepperTitle>
                    {index + 1 < reached && <StepperNote>{site[part]}</StepperNote>}
                  </StepperContent>
                </StepperTrigger>
              </StepperItem>
            ))}
          </Stepper>
        </div>
        <Card className="min-h-52 min-w-0 flex-1">
          <CardPanel className="flex flex-1 flex-col gap-4">
            <StepperStatus>{isOpen ? 'All done' : `Step ${step} of ${parts.length}`}</StepperStatus>
            {now === undefined ? (
              <p className="text-sm">Cork is open. {site.lead} can add the racks now.</p>
            ) : (
              <Field key={now.part}>
                <FieldLabel>{now.label}</FieldLabel>
                <Answer
                  change={(value) => setSite({ ...site, [now.part]: value })}
                  part={now.part}
                  site={site}
                />
                <FieldDescription>{now.help}</FieldDescription>
              </Field>
            )}
            <Button className="mt-auto self-end" type="submit">
              {isOpen ? 'Open another site' : step === parts.length ? 'Open the site' : 'Continue'}
            </Button>
          </CardPanel>
        </Card>
      </CardFrame>
    </div>
  );
}
