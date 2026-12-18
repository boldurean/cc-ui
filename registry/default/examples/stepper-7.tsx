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
  StepperNote,
  StepperPanel,
  StepperTitle,
  StepperTrigger,
} from '@/registry/default/ui/stepper';

const questions = {
  device: { title: 'What do you send back?', answers: ['A laptop', 'A server'] },
  disks: { title: 'What happens to the disks?', answers: ['Wipe them', 'Keep them here'] },
  reason: { title: 'Why?', answers: ['It is broken', 'Nobody needs it'] },
  day: { title: 'When can we pick it up?', answers: ['Tomorrow', 'Monday'] },
};

type Question = keyof typeof questions;
type Answers = Partial<Record<Question, string>>;

const all = Object.keys(questions) as Question[];

// A laptop has no disks to take out, so nobody is asked about them.
const isSkipped = (question: Question, { device }: Answers) =>
  question === 'disks' && device === 'A laptop';

export function Stepper7() {
  const [answers, setAnswers] = useState<Answers>({ device: 'A server' });
  const [open, setOpen] = useState<Question>();
  const [isAsked, setIsAsked] = useState(false);
  const missing = all.find(
    (question) => answers[question] === undefined && !isSkipped(question, answers)
  );
  const current = open ?? missing;
  const placeOf = (question?: Question) =>
    question === undefined ? all.length + 1 : all.indexOf(question) + 1;
  const noteOf = (question: Question) =>
    isSkipped(question, answers)
      ? 'Not needed for a laptop'
      : question !== current && answers[question];
  const answer = (question: Question, value: string) => {
    setAnswers({ ...answers, [question]: value });
    setOpen(undefined);
  };
  const startAgain = () => {
    setAnswers({});
    setIsAsked(false);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Send something back</CardTitle>
      </CardHeader>
      <CardPanel>
        <Stepper
          aria-label="Send something back"
          orientation="vertical"
          reached={placeOf(missing)}
          value={placeOf(current)}
        >
          {all.map((question, index) => (
            <StepperItem
              key={question}
              state={isSkipped(question, answers) ? 'next' : undefined}
              step={index + 1}
            >
              <StepperTrigger>
                <StepperMarker />
                <StepperContent>
                  <StepperTitle>{questions[question].title}</StepperTitle>
                  <StepperNote>{noteOf(question)}</StepperNote>
                </StepperContent>
              </StepperTrigger>
              {answers[question] !== undefined &&
                noteOf(question) === answers[question] &&
                !isAsked && (
                  <Button
                    aria-label={`Change: ${questions[question].title}`}
                    className="-my-1 sm:-my-0.5"
                    onClick={() => setOpen(question)}
                    size="sm"
                    variant="ghost"
                  >
                    Change
                  </Button>
                )}
              <StepperPanel className="flex flex-wrap gap-2">
                {questions[question].answers.map((value) => (
                  <Button key={value} onClick={() => answer(question, value)} variant="outline">
                    {value}
                  </Button>
                ))}
              </StepperPanel>
            </StepperItem>
          ))}
        </Stepper>
      </CardPanel>
      <CardFooter>
        <CardDescription>
          {isAsked && `Pick-up: ${answers.day}`}
          {!isAsked && (missing === undefined ? 'That is all we need' : 'Four short questions')}
        </CardDescription>
        {isAsked ? (
          <Button onClick={startAgain} variant="outline">
            Send more back
          </Button>
        ) : (
          <Button disabled={missing !== undefined} onClick={() => setIsAsked(true)}>
            Ask for the pick-up
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
