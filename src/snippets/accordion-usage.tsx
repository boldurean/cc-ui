import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

export const DeliveryQuestions = () => (
  <Accordion defaultValue={['arrival']}>
    <AccordionItem value="arrival">
      <AccordionTrigger>When do the parts arrive?</AccordionTrigger>
      <AccordionPanel>Most orders arrive within two working days.</AccordionPanel>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger>Can I send a part back?</AccordionTrigger>
      <AccordionPanel>Yes, within 30 days, in its original box.</AccordionPanel>
    </AccordionItem>
  </Accordion>
);
