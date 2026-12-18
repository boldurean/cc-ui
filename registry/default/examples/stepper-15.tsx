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
import {
  Stepper,
  StepperContent,
  StepperItem,
  StepperMarker,
  StepperPanel,
  StepperStatus,
  StepperTitle,
  StepperTrigger,
} from '@/registry/default/ui/stepper';

const tasks = [
  {
    title: 'Pick up your badge',
    help: 'At the front desk, until 17:00. Take your passport with you.',
    done: 'I have it',
  },
  {
    title: 'Sign in to your laptop',
    help: 'The first password is on the card under the lid.',
    done: 'I am signed in',
  },
  {
    title: 'Read the safety rules',
    help: 'Two pages about the server rooms.',
    done: 'I read them',
  },
  {
    title: 'Say hello to your team',
    help: 'Vasilii Boldurean waits for you in Hall 1 at 11:00.',
    done: 'Done',
  },
];

export function Stepper15() {
  const [step, setStep] = useState(2);
  const [done, setDone] = useState([1, 3]);
  const finish = (one: number) => {
    const all = [...done, one];
    setDone(all);
    setStep(tasks.findIndex((_task, index) => !all.includes(index + 1)) + 1);
  };
  const undo = (one: number) => setDone(done.filter((other) => other !== one));
  const stateOf = (one: number) => {
    if (one === step && !done.includes(one)) return 'current';
    return done.includes(one) ? 'done' : 'next';
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Your first day, Anton</CardTitle>
        <CardDescription>Four small things, in any order</CardDescription>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Your first day"
          canOpen={() => true}
          onValueChange={setStep}
          orientation="vertical"
          value={step}
        >
          {tasks.map(({ title, help, done: button }, index) => (
            <StepperItem key={title} state={stateOf(index + 1)} step={index + 1}>
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{title}</StepperTitle>
                </StepperContent>
              </StepperTrigger>
              <StepperPanel className="flex flex-col items-start gap-4 text-sm">
                <p className="text-muted-foreground">{help}</p>
                {done.includes(index + 1) ? (
                  <Button onClick={() => undo(index + 1)} variant="ghost">
                    Not done yet
                  </Button>
                ) : (
                  <Button onClick={() => finish(index + 1)} variant="outline">
                    {button}
                  </Button>
                )}
              </StepperPanel>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
      <CardFooter>
        <CardDescription render={<StepperStatus />}>
          {done.length === tasks.length
            ? 'All done. Welcome!'
            : `${done.length} of ${tasks.length} done`}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
