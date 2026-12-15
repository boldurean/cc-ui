'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';

// The answer is what the closed row shows.
const questions = [
  {
    id: 'place',
    title: 'Goes to',
    options: [
      { name: 'Gate 1', note: 'Dublin, small vans', answer: 'Dublin, gate 1' },
      { name: 'Gate 2', note: 'Dublin, any truck', answer: 'Dublin, gate 2' },
      { name: 'Front desk', note: 'Cork, by hand', answer: 'Cork, front desk' },
    ],
  },
  {
    id: 'pack',
    title: 'Packed as',
    options: [
      { name: 'Boxes', note: 'Up to 60 kg', answer: 'Boxes' },
      { name: 'Half pallet', note: 'Up to 300 kg', answer: 'Half pallet' },
      { name: 'Full pallet', note: 'Up to 800 kg', answer: 'Full pallet' },
    ],
  },
  {
    id: 'day',
    title: 'Arrives',
    options: [
      { name: 'Thursday', note: '17 December', answer: 'Thursday, 17 December' },
      { name: 'Friday', note: '18 December', answer: 'Friday, 18 December' },
      { name: 'Monday', note: '21 December', answer: 'Monday, 21 December' },
    ],
  },
  {
    id: 'person',
    title: 'Signed by',
    options: [
      { name: 'Fergal', note: 'Purchasing', answer: 'Fergal Coffey' },
      { name: 'Vasilii', note: 'Site lead', answer: 'Vasilii Boldurean' },
      { name: 'Tim', note: 'Field engineer', answer: 'Tim Collins' },
    ],
  },
];

type Question = (typeof questions)[number];
type QuestionProps = { question: Question; answer: string; onAnswer: (answer: string) => void };

const firstAnswers: Record<string, string> = {
  place: 'Dublin, gate 2',
  pack: 'Half pallet',
  day: 'Thursday, 17 December',
  person: 'Fergal Coffey',
};

const QuestionItem = ({ question, answer, onAnswer }: QuestionProps) => (
  <AccordionItem value={question.id}>
    <AccordionTrigger className="group *:data-[slot=accordion-indicator]:-rotate-90 rounded-xl px-4 py-3.5 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
      {question.title}
      <span className="ms-auto text-end font-normal text-muted-foreground group-data-panel-open:hidden">
        {answer}
      </span>
    </AccordionTrigger>
    <AccordionPanel className="px-4">
      <RadioGroupPrimitive
        aria-label={question.title}
        className="grid grid-cols-3 gap-2 @max-sm:grid-cols-1"
        onValueChange={(value) => onAnswer(String(value))}
        value={answer}
      >
        {question.options.map((option) => (
          <RadioPrimitive.Root
            className="flex cursor-pointer flex-col rounded-lg border px-3 py-2 text-start text-foreground outline-none transition-colors hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring data-checked:border-primary data-checked:bg-primary/4"
            key={option.answer}
            value={option.answer}
          >
            <span className="font-medium text-sm leading-5">{option.name}</span>
            <span className="text-muted-foreground text-xs leading-4">{option.note}</span>
          </RadioPrimitive.Root>
        ))}
      </RadioGroupPrimitive>
    </AccordionPanel>
  </AccordionItem>
);

export function Accordion8() {
  const [answers, setAnswers] = useState(firstAnswers);

  return (
    <div className="@container w-full max-w-md rounded-2xl border bg-background shadow-xs/5">
      <div className="flex flex-col gap-1 border-b p-4">
        <p className="font-semibold text-base leading-6">How to ship PO-48207</p>
        <p className="text-muted-foreground text-sm leading-5">80 rail kits, 1U</p>
      </div>
      <Accordion defaultValue={['pack']}>
        {questions.map((question) => (
          <QuestionItem
            answer={answers[question.id] ?? ''}
            key={question.id}
            onAnswer={(answer) => setAnswers({ ...answers, [question.id]: answer })}
            question={question}
          />
        ))}
      </Accordion>
    </div>
  );
}
