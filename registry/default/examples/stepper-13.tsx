'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardFrame,
  CardFrameFooter,
  CardFrameHeader,
  CardFrameTitle,
  CardPanel,
} from '@/registry/default/ui/card';
import {
  DescriptionItem,
  DescriptionLabel,
  DescriptionList,
  DescriptionValue,
} from '@/registry/default/ui/description-list';
import { Label } from '@/registry/default/ui/label';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Stepper,
  StepperItem,
  StepperMarker,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const choices = {
  Work: ['Swap a battery', 'Add a disk', 'Check the cables'],
  Place: ['Leeds, Hall 1, rack C2', 'Leeds, Hall 1, rack C3', 'Cork, Hall 1, rack A1'],
  Time: ['Monday, 21 December at 09:00', 'Monday, 21 December at 13:00'],
};

type Part = keyof typeof choices;

const parts = Object.keys(choices) as Part[];
const names = [...parts, 'Check'];
const last = names.length;
const firstVisit: Record<Part, string> = {
  Work: 'Swap a battery',
  Place: 'Leeds, Hall 1, rack C2',
  Time: 'Monday, 21 December at 09:00',
};

type ChoiceProps = { part: Part; value: string; onPick: (choice: string) => void };

const Choice = ({ part, value, onPick }: ChoiceProps) => (
  <RadioGroup aria-label={part} onValueChange={(next) => onPick(String(next))} value={value}>
    {choices[part].map((choice) => (
      <Label key={choice}>
        <Radio value={choice} />
        {choice}
      </Label>
    ))}
  </RadioGroup>
);

type CheckProps = { visit: Record<Part, string>; onChange: (step: number) => void };

const Check = ({ visit, onChange }: CheckProps) => (
  <DescriptionList>
    {parts.map((part, index) => (
      <DescriptionItem key={part}>
        <DescriptionLabel>{part}</DescriptionLabel>
        <DescriptionValue
          action={
            <Button
              aria-label={`Change ${part.toLowerCase()}`}
              className="-me-2"
              onClick={() => onChange(index + 1)}
              size="sm"
              variant="ghost"
            >
              Change
            </Button>
          }
        >
          {visit[part]}
        </DescriptionValue>
      </DescriptionItem>
    ))}
  </DescriptionList>
);

export function Stepper13() {
  const { step, reached, goTo, restart } = useSteps(last);
  const [visit, setVisit] = useState(firstVisit);
  const part = parts.at(step - 1);
  const isPlanned = step > last;
  const hasSeenAll = reached >= last;

  const next = () => (isPlanned ? restart() : goTo(hasSeenAll && step < last ? last : step + 1));
  const isLast = step === last;

  return (
    <CardFrame className="w-full max-w-xl">
      <CardFrameHeader>
        <CardFrameTitle>Plan a visit for Tim Collins</CardFrameTitle>
      </CardFrameHeader>
      <Stepper
        aria-label="Plan a visit"
        canOpen={isPlanned ? () => false : undefined}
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
        {isPlanned ? 'Planned' : `Step ${step} of ${last}`}
      </StepperStatus>
      <Card>
        <CardPanel className="min-h-41">
          {isPlanned && <p className="text-sm">Planned. Tim Collins has it in the calendar.</p>}
          {isLast && <Check onChange={goTo} visit={visit} />}
          {part !== undefined && (
            <Choice
              onPick={(choice) => setVisit({ ...visit, [part]: choice })}
              part={part}
              value={visit[part]}
            />
          )}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex justify-end px-1 pt-2 pb-1">
        <Button onClick={next}>
          {isPlanned && 'Plan another one'}
          {isLast && 'Send to Tim'}
          {part !== undefined && (hasSeenAll ? 'Back to the check' : 'Continue')}
        </Button>
      </CardFrameFooter>
    </CardFrame>
  );
}
