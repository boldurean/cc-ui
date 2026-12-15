import { ChevronRightIcon } from 'lucide-react';
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@/registry/default/ui/collapsible';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const sections = [
  {
    title: 'Getting in',
    note: 'Ring the bell',
    open: true,
    facts: [
      { name: 'Gate', value: 'Ring the bell, Vasilii opens' },
      { name: 'Parking', value: 'Bays 4 to 9, behind Hall 2' },
      { name: 'Badge', value: 'At the desk, bring a photo ID' },
    ],
  },
  {
    title: 'Server room',
    note: '7:00 – 16:00',
    open: false,
    facts: [
      { name: 'Open', value: '7:00 – 16:00' },
      { name: 'Door', value: 'Hall 2, ground floor' },
      { name: 'Drinks', value: 'Leave them at the desk' },
    ],
  },
  {
    title: 'Who to call',
    note: '3 people',
    open: false,
    facts: [
      { name: 'Access', value: 'Vasilii Boldurean' },
      { name: 'Devices', value: 'Michael Lever' },
      { name: 'Racks', value: 'Tim Collins' },
    ],
  },
  {
    title: 'Fire and first aid',
    note: '2 exits',
    open: false,
    facts: [
      { name: 'Exits', value: 'Front door and loading dock' },
      { name: 'Meet', value: 'At the gate' },
      { name: 'First aid', value: 'Box at the desk' },
    ],
  },
];

type Section = (typeof sections)[number];

const SectionPanel = ({ section }: { section: Section }) => (
  <FramePanel className="p-0">
    <Collapsible defaultOpen={section.open}>
      <CollapsibleTrigger className="group flex min-h-10.5 w-full cursor-pointer items-center gap-3 rounded-xl px-4 text-start text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <ChevronRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-panel-open:rotate-90 motion-reduce:transition-none"
        />
        <span className="font-medium">{section.title}</span>
        <span className="ms-auto text-muted-foreground group-data-panel-open:hidden">
          {section.note}
        </span>
      </CollapsibleTrigger>
      <CollapsiblePanel>
        <dl className="flex flex-col gap-1.5 ps-11 pe-4 pb-4 text-sm">
          {section.facts.map(({ name, value }) => (
            <div className="flex gap-3" key={name}>
              <dt className="w-16 shrink-0 text-muted-foreground">{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </CollapsiblePanel>
    </Collapsible>
  </FramePanel>
);

export function Frame11() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Visiting Dublin</FrameTitle>
        <p className="text-muted-foreground text-sm">8 Dock Road</p>
      </FrameHeader>
      {sections.map((section) => (
        <SectionPanel key={section.title} section={section} />
      ))}
    </Frame>
  );
}
