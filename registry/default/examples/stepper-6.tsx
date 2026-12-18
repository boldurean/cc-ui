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
import { Label } from '@/registry/default/ui/label';
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/registry/default/ui/number-field';
import { Radio, RadioGroup } from '@/registry/default/ui/radio-group';
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
  useSteps,
} from '@/registry/default/ui/stepper';

const price = 3420;
const sites = ['Dublin, Hall 1', 'Leeds, Hall 1'];
const days = ['Monday, 21 December', 'Tuesday, 22 December'];
const money = (amount: number) => `€${amount.toLocaleString('en-US')}`;

type HeadProps = {
  title: string;
  /** What was picked, once the step is done. */
  picked?: string | false;
  onChange?: () => void;
};

const Head = ({ title, picked, onChange }: HeadProps) => (
  <>
    <StepperTrigger>
      <StepperMarker />
      <StepperContent>
        <StepperTitle>{title}</StepperTitle>
        <StepperNote>{picked}</StepperNote>
      </StepperContent>
    </StepperTrigger>
    {onChange && (
      <Button
        aria-label={`Change ${title.toLowerCase()}`}
        className="-my-1 sm:-my-0.5"
        onClick={onChange}
        size="sm"
        variant="ghost"
      >
        Change
      </Button>
    )}
  </>
);

type ChoiceProps = {
  label: string;
  choices: readonly string[];
  value: string;
  onPick: (choice: string) => void;
};

const Choice = ({ label, choices, value, onPick }: ChoiceProps) => (
  <RadioGroup aria-label={label} onValueChange={(next) => onPick(String(next))} value={value}>
    {choices.map((choice) => (
      <Label key={choice}>
        <Radio value={choice} />
        {choice}
      </Label>
    ))}
  </RadioGroup>
);

export function Stepper6() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [count, setCount] = useState(2);
  const [site, setSite] = useState('Dublin, Hall 1');
  const [day, setDay] = useState('Monday, 21 December');
  const isOrdered = step > 4;
  const servers = count === 1 ? 'One server' : `${count} servers`;
  const goOn = () => goTo(Math.max(step + 1, reached));
  const isDone = (one: number) => one < reached && one !== step;
  const changeAt = (one: number) => (isDone(one) && !isOrdered ? () => goTo(one) : undefined);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack servers, 1U</CardTitle>
        <CardDescription>{money(price)} each</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper aria-label="Order" orientation="vertical" reached={reached} value={step}>
          <StepperItem step={1}>
            <Head onChange={changeAt(1)} picked={isDone(1) && servers} title="How many" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <NumberField
                className="max-w-36"
                max={8}
                min={1}
                onValueChange={(next) => setCount(next ?? 1)}
                value={count}
              >
                <NumberFieldGroup>
                  <NumberFieldDecrement aria-label="One less" />
                  <NumberFieldInput aria-label="Servers" />
                  <NumberFieldIncrement aria-label="One more" />
                </NumberFieldGroup>
              </NumberField>
              <Button onClick={goOn}>Continue</Button>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={2}>
            <Head onChange={changeAt(2)} picked={isDone(2) && site} title="Where to" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <Choice choices={sites} label="Where to" onPick={setSite} value={site} />
              <Button onClick={goOn}>Continue</Button>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={3}>
            <Head onChange={changeAt(3)} picked={isDone(3) && day} title="Which day" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <Choice choices={days} label="Which day" onPick={setDay} value={day} />
              <Button onClick={goOn}>Continue</Button>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={4}>
            <Head title="Order" />
            <StepperPanel className="flex flex-col items-start gap-4">
              <p className="text-sm">
                {servers} for {site}
              </p>
              <Button onClick={goOn}>Order</Button>
            </StepperPanel>
          </StepperItem>
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isOrdered ? `It comes on ${day.split(',').at(0)}` : `${money(count * price)} in total`}
        </CardDescription>
        {isOrdered && (
          <Button onClick={restart} variant="outline">
            Order more
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
