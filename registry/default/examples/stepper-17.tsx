'use client';

import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardFrame, CardFrameFooter, CardPanel } from '@/registry/default/ui/card';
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

const steps = [
  { name: 'Place', question: 'Where is it?', answers: ['Floor 1', 'Floor 2', 'Floor 3'] },
  { name: 'Problem', question: 'What is wrong?', answers: ['No network', 'It is slow'] },
  { name: 'Since', question: 'Since when?', answers: ['Today', 'Yesterday', 'For days'] },
  { name: 'Reply', question: 'How do we reach you?', answers: ['By message', 'By phone'] },
  { name: 'Send', question: 'Send it to the service desk?', answers: [] },
];

const firstAnswers: Record<string, string> = {
  Place: 'Floor 2',
  Problem: 'No network',
  Since: 'Today',
  Reply: 'By message',
};

export function Stepper17() {
  const { step, reached, goTo, restart } = useSteps(2);
  const [answers, setAnswers] = useState(firstAnswers);
  const now = steps.at(step - 1);
  const isSent = step > steps.length;
  const isLast = step === steps.length;

  return (
    <CardFrame className="w-full max-w-80">
      <Stepper
        aria-label="Report a fault"
        canOpen={isSent ? () => false : undefined}
        className="px-3 py-2.5"
        onValueChange={goTo}
        reached={reached}
        value={step}
      >
        {steps.map(({ name }, index) => (
          <StepperItem key={name} step={index + 1}>
            <StepperTrigger>
              <StepperMarker />
              <StepperTitle>{name}</StepperTitle>
            </StepperTrigger>
          </StepperItem>
        ))}
      </Stepper>
      <Card>
        <CardPanel className="flex min-h-53 flex-col gap-4">
          <StepperStatus>{isSent ? 'Sent' : `Step ${step} of ${steps.length}`}</StepperStatus>
          <p className="font-semibold text-lg/6">{now?.question ?? 'We are on it'}</p>
          {now !== undefined && now.answers.length > 0 && (
            <RadioGroup
              aria-label={now.question}
              onValueChange={(next) => setAnswers({ ...answers, [now.name]: String(next) })}
              value={answers[now.name]}
            >
              {now.answers.map((answer) => (
                <Label className="text-base" key={answer}>
                  <Radio value={answer} />
                  {answer}
                </Label>
              ))}
            </RadioGroup>
          )}
          {(isLast || isSent) && (
            <p className="text-base text-muted-foreground">
              {answers.Problem} on {answers.Place?.toLowerCase()}, {answers.Since?.toLowerCase()}
            </p>
          )}
        </CardPanel>
      </Card>
      <CardFrameFooter className="flex gap-2 px-1 pt-2 pb-1 *:flex-1">
        {step > 1 && !isSent && (
          <Button onClick={() => goTo(step - 1)} size="xl" variant="outline">
            Back
          </Button>
        )}
        <Button onClick={() => (isSent ? restart() : goTo(step + 1))} size="xl">
          {isSent && 'Report another one'}
          {isLast && 'Send'}
          {!isSent && !isLast && 'Continue'}
        </Button>
      </CardFrameFooter>
    </CardFrame>
  );
}
