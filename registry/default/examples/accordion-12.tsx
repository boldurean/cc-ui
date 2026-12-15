import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';

const placeCount = 12;
const diskCount = 8;
const places = Array.from({ length: placeCount }, (_, place) => place + 1);

const sections = [
  {
    title: 'Height',
    facts: [
      { name: 'In the rack', value: '2 units' },
      { name: 'Measured', value: '8.7 cm' },
      { name: 'Depth', value: '74 cm' },
    ],
  },
  {
    title: 'Weight',
    facts: [
      { name: 'Empty', value: '21 kg' },
      { name: 'With all disks', value: '22 kg' },
      { name: 'Lift it with', value: '2 people' },
    ],
  },
  {
    title: 'Disks',
    facts: [
      { name: 'In it now', value: `${diskCount} × SSD, 960 GB` },
      { name: 'Free places', value: `${placeCount - diskCount} of ${placeCount}` },
      { name: 'Swap while it runs', value: 'Yes' },
    ],
  },
  {
    title: 'Power',
    facts: [
      { name: 'Power supplies', value: '2 × 800 W' },
      { name: 'Runs on one', value: 'Yes' },
      { name: 'In normal use', value: '310 W' },
    ],
  },
];

const Screws = () => (
  <span className="flex h-full flex-col justify-between py-1">
    <span className="size-1.5 rounded-full border border-foreground/40" />
    <span className="size-1.5 rounded-full border border-foreground/40" />
  </span>
);

const Place = ({ filled }: { filled: boolean }) => {
  if (!filled)
    return <span className="flex-1 rounded-sm border border-foreground/24 border-dashed" />;

  return (
    <span className="flex flex-1 flex-col items-center justify-between rounded-sm border border-foreground/24 bg-muted/72 py-2">
      <span className="h-0.5 w-1/2 rounded-full bg-foreground/40" />
      <span className="size-1 rounded-full bg-success" />
    </span>
  );
};

// The front of the server. The facts below say the same in words.
const ServerFront = () => (
  <div
    aria-hidden="true"
    className="mb-2 flex h-18 items-center gap-3 rounded-lg border border-foreground/20 p-2 @max-sm:gap-2"
  >
    <Screws />
    <div className="flex h-full min-w-0 flex-1 gap-1 @max-sm:gap-0.5">
      {places.map((place) => (
        <Place filled={place <= diskCount} key={place} />
      ))}
    </div>
    <Screws />
  </div>
);

export function Accordion12() {
  return (
    <div className="@container flex w-full max-w-md flex-col gap-3.5">
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-semibold text-base leading-6">Rack server, 2U</p>
        <p className="text-muted-foreground text-sm">SR-220</p>
      </div>
      <Accordion className="flex flex-col gap-1.5" defaultValue={['Disks']}>
        {sections.map(({ title, facts }) => (
          <AccordionItem className="border-b-0" key={title} value={title}>
            <AccordionTrigger className="*:data-[slot=accordion-indicator]:-rotate-90 rounded-lg bg-muted/72 px-3.5 py-2.5 hover:bg-muted data-panel-open:*:data-[slot=accordion-indicator]:rotate-0">
              {title}
            </AccordionTrigger>
            <AccordionPanel className="px-3.5 pt-3.5 pb-3">
              {title === 'Disks' ? <ServerFront /> : null}
              <dl>
                {facts.map(({ name, value }) => (
                  <div
                    className="flex justify-between gap-4 border-t py-1.75 first:border-t-0"
                    key={name}
                  >
                    <dt>{name}</dt>
                    <dd className="text-end text-foreground tabular-nums">{value}</dd>
                  </div>
                ))}
              </dl>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
