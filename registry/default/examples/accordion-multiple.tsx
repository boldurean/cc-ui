import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

const questions = [
  { answer: 'Within two working days.', id: 'arrival', question: 'When do the parts arrive?' },
  {
    answer: 'Yes, within 30 days, in its original box.',
    id: 'returns',
    question: 'Can I send a part back?',
  },
  {
    answer: 'Yes, until the warehouse starts packing.',
    id: 'changes',
    question: 'Can I change an order?',
  },
];

const items = questions.map(({ answer, id, question }) => (
  <AccordionItem key={id} value={id}>
    <AccordionTrigger>{question}</AccordionTrigger>
    <AccordionPanel>{answer}</AccordionPanel>
  </AccordionItem>
));

export const AccordionMultiple = () => (
  <div className="grid w-full items-start gap-x-10 gap-y-8 sm:grid-cols-2">
    <div>
      <p className="text-muted-foreground text-xs">One at a time</p>
      <Accordion defaultValue={['arrival']}>{items}</Accordion>
    </div>
    <div>
      <p className="text-muted-foreground text-xs">Several</p>
      <Accordion defaultValue={['arrival', 'returns']} multiple>
        {items}
      </Accordion>
    </div>
  </div>
);
