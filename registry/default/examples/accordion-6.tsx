import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

const steps = [
  {
    id: 'call',
    title: 'Who to call first',
    text: 'Call the service desk. Give them the rack number and the name on the front of the server. They tell you if a new disk is on the shelf.',
  },
  {
    id: 'swap',
    title: 'How to swap a broken disk',
    text: 'Look for the disk with the orange light. Pull it out, wait ten seconds and push the new one in. The server copies the data back on its own, so leave it running until the light is green.',
  },
  {
    id: 'orange',
    title: 'When the light stays orange',
    text: 'Give it 30 minutes. If nothing changes, pull the new disk out and push it in again until it clicks. Still orange? Try another disk.',
  },
  {
    id: 'old',
    title: 'Where the old disk goes',
    text: 'Into the locked box next to the server room door. The data is still on it, so it never goes into a bag or a bin.',
  },
  {
    id: 'close',
    title: 'Who closes the ticket',
    text: 'You do. Write down the rack, the place of the disk and the number on the new one, then close it.',
  },
];

// A closed section points to the side, an open one points down.
const chevron =
  '*:data-[slot=accordion-indicator]:-rotate-90 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0';

export function Accordion6() {
  return (
    <Accordion className="w-full max-w-md" defaultValue={['swap']}>
      {steps.map(({ id, title, text }) => (
        <AccordionItem key={id} value={id}>
          <AccordionTrigger className={chevron}>{title}</AccordionTrigger>
          <AccordionPanel className="pe-8 pb-5">{text}</AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
