import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const sections = [
  {
    title: 'Getting in',
    note: 'Ring the bell',
    facts: [
      { name: 'Gate', value: 'Ring the bell, Vasilii opens' },
      { name: 'Parking', value: 'Bays 4 to 9, behind Hall 2' },
      { name: 'Badge', value: 'At the desk, bring a photo ID' },
    ],
  },
  {
    title: 'Server room',
    note: '7:00 – 16:00',
    facts: [
      { name: 'Open', value: '7:00 – 16:00' },
      { name: 'Door', value: 'Hall 2, ground floor' },
      { name: 'Drinks', value: 'Leave them at the desk' },
    ],
  },
  {
    title: 'Who to call',
    note: '3 people',
    facts: [
      { name: 'Access', value: 'Vasilii Boldurean' },
      { name: 'Devices', value: 'Michael Lever' },
      { name: 'Racks', value: 'Tim Collins' },
    ],
  },
  {
    title: 'Fire and first aid',
    note: '2 exits',
    facts: [
      { name: 'Exits', value: 'Front door and loading dock' },
      { name: 'Meet', value: 'At the gate' },
      { name: 'First aid', value: 'Box at the desk' },
    ],
  },
];

type Section = (typeof sections)[number];

const SectionPanel = ({ section: { title, note, facts } }: { section: Section }) => (
  <FramePanel className="p-0">
    <AccordionItem value={title}>
      <AccordionTrigger className="group *:data-[slot=accordion-indicator]:-rotate-90 min-h-10.5 items-center gap-3 rounded-xl px-4 py-0 *:data-[slot=accordion-indicator]:order-first *:data-[slot=accordion-indicator]:translate-y-0 data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
        <span className="flex-1">{title}</span>
        <span className="font-normal text-muted-foreground group-data-panel-open:hidden">
          {note}
        </span>
      </AccordionTrigger>
      <AccordionPanel className="ps-11 pe-4">
        <dl className="flex flex-col gap-1.5">
          {facts.map(({ name, value }) => (
            <div className="flex gap-3" key={name}>
              <dt className="w-16 shrink-0">{name}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </AccordionPanel>
    </AccordionItem>
  </FramePanel>
);

export function Frame11() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Visiting Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">8 Dock Road</p>
      </FrameHeader>
      <Accordion className="flex flex-col gap-1" defaultValue={['Getting in']}>
        {sections.map((section) => (
          <SectionPanel key={section.title} section={section} />
        ))}
      </Accordion>
    </Frame>
  );
}
