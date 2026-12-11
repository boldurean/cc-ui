import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

const questions = [
  {
    answer: 'Orders placed before 2 pm ship the same working day.',
    question: 'When does my order ship?',
  },
  {
    answer: 'Yes, until the warehouse starts packing. Open the order and choose Change address.',
    question: 'Can I change the address?',
  },
  {
    answer:
      'We hold the rest of the order and ship it in one parcel once restocking is done, usually within five working days.',
    question: 'What if an item is out of stock?',
  },
];

// Closed panels stay in the page, so find in page reaches their text and opens them.
export const Accordion5 = () => (
  <Accordion className="w-full" hiddenUntilFound>
    {questions.map(({ answer, question }) => (
      <AccordionItem key={question} value={question}>
        <AccordionTrigger>{question}</AccordionTrigger>
        <AccordionPanel>{answer}</AccordionPanel>
      </AccordionItem>
    ))}
  </Accordion>
);
