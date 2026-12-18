'use client';

import { type FormEvent, useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { Field, FieldError, FieldLabel } from '@/registry/default/ui/field';
import { Input } from '@/registry/default/ui/input';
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

// What the switch in rack B2 really has.
const right = '10.20.0.41';
const answerTime = 1200;

const problemOf = (address: string) => `Nobody answers at ${address}. Its label says ${right}.`;

export function Stepper12() {
  const { step, reached, goTo, restart } = useSteps(1);
  const [address, setAddress] = useState('10.20.0.14');
  const [name, setName] = useState('SW-480, floor 2');
  const [isLooking, setIsLooking] = useState(false);
  const [problem, setProblem] = useState<string>();
  const isConnected = step > 2;

  const look = async (event: FormEvent) => {
    event.preventDefault();
    setIsLooking(true);
    await new Promise((resolve) => setTimeout(resolve, answerTime));
    setIsLooking(false);
    if (address.trim() !== right) return setProblem(problemOf(address));
    setProblem(undefined);
    goTo(2);
  };
  const type = (next: string) => {
    setAddress(next);
    setProblem(undefined);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Connect a switch</CardTitle>
        <CardDescription>Core switch, 48 ports, rack B2</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Connect a switch"
          orientation="vertical"
          reached={reached}
          value={step}
        >
          <StepperItem state={problem === undefined ? undefined : 'failed'} step={1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperContent>
                <StepperTitle>Address</StepperTitle>
                <StepperNote>{step > 1 && address}</StepperNote>
              </StepperContent>
            </StepperTrigger>
            <StepperPanel>
              <form className="flex flex-col items-start gap-4" onSubmit={look}>
                <Field className="w-full" invalid={problem !== undefined}>
                  <FieldLabel>Address in the network</FieldLabel>
                  <Input
                    inputMode="decimal"
                    onChange={({ target }) => type(target.value)}
                    readOnly={isLooking}
                    value={address}
                  />
                  <FieldError errors={[problem]} />
                </Field>
                <Button loading={isLooking} type="submit">
                  Find it
                </Button>
              </form>
            </StepperPanel>
          </StepperItem>
          <StepperItem step={2}>
            <StepperTrigger>
              <StepperMarker />
              <StepperContent>
                <StepperTitle>Name</StepperTitle>
                <StepperNote>{isConnected && name}</StepperNote>
              </StepperContent>
            </StepperTrigger>
            <StepperPanel className="flex flex-col items-start gap-4">
              <Field className="w-full">
                <FieldLabel>Name in the list</FieldLabel>
                <Input onChange={({ target }) => setName(target.value)} value={name} />
              </Field>
              <Button onClick={() => goTo(3)}>Connect</Button>
            </StepperPanel>
          </StepperItem>
        </Stepper>
      </CardPanel>
      <CardFooter className="min-h-13 sm:min-h-12">
        <CardDescription>
          {isConnected ? 'Connected, all 48 ports answer' : 'Not connected yet'}
        </CardDescription>
        {isConnected && (
          <Button onClick={restart} variant="outline">
            Connect another one
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
