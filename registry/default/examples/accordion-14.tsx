import { PlusIcon } from 'lucide-react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Card, CardDescription, CardTitle } from '@/registry/default/ui/card';

type ServerId = 'small' | 'large';
type Values = Record<ServerId, string>;
type Fact = { name: string; values: Values; accent?: ServerId };
type Section = { title: string; short: Values; facts: Fact[] };

const placeCount = 12;
const diskCount = 8;
const places = Array.from({ length: placeCount }, (_, place) => place);
const bays = Array.from({ length: 4 }, (_, bay) => bay);

const sections: Section[] = [
  {
    title: 'Memory',
    short: { small: '128 GB', large: '256 GB' },
    facts: [
      { name: 'Modules', values: { small: '4 × 32 GB', large: '8 × 32 GB' } },
      { name: 'Goes up to', values: { small: '512 GB', large: '1,024 GB' } },
    ],
  },
  {
    title: 'Storage',
    short: { small: '3.8 TB', large: '7.7 TB' },
    facts: [
      { name: 'Disks in it', values: { small: '4 × 960 GB', large: `${diskCount} × 960 GB` } },
      {
        name: 'Free places',
        values: { small: 'None', large: `${placeCount - diskCount} of ${placeCount}` },
        accent: 'large',
      },
    ],
  },
  {
    title: 'Power',
    short: { small: 'Up to 500 W', large: 'Up to 800 W' },
    facts: [
      { name: 'Power supplies', values: { small: '2 × 500 W', large: '2 × 800 W' } },
      { name: 'In normal use', values: { small: '180 W', large: '310 W' } },
    ],
  },
  {
    title: 'Size',
    short: { small: '1 unit, 15 kg', large: '2 units, 22 kg' },
    facts: [
      { name: 'Height', values: { small: '4.4 cm', large: '8.7 cm' } },
      { name: 'Depth', values: { small: '70 cm', large: '74 cm' } },
    ],
  },
];

const SmallFront = () => (
  <svg aria-hidden="true" className="h-auto w-full" viewBox="0 0 184 24">
    <rect
      className="fill-muted stroke-foreground/24"
      height="23"
      rx="3.5"
      width="183"
      x=".5"
      y=".5"
    />
    <circle className="fill-none stroke-foreground/36" cx="7" cy="12" r="2" />
    <circle className="fill-none stroke-foreground/36" cx="177" cy="12" r="2" />
    {bays.map((bay) => (
      <g key={bay} transform={`translate(${14 + bay * 39.5} 5)`}>
        <rect className="fill-foreground/64" height="14" rx="2" width="37" />
        <circle className="fill-success" cx="32" cy="7" r="1.5" />
      </g>
    ))}
  </svg>
);

const LargeFront = () => (
  <svg aria-hidden="true" className="h-auto w-full" viewBox="0 0 184 48">
    <rect
      className="fill-muted stroke-foreground/24"
      height="47"
      rx="3.5"
      width="183"
      x=".5"
      y=".5"
    />
    <g className="fill-none stroke-foreground/36">
      <circle cx="7" cy="9" r="2" />
      <circle cx="7" cy="39" r="2" />
      <circle cx="177" cy="9" r="2" />
      <circle cx="177" cy="39" r="2" />
    </g>
    {places.map((place) => (
      <g key={place} transform={`translate(${14 + place * 13.1} 5)`}>
        {place < diskCount ? (
          <>
            <rect className="fill-foreground/64" height="38" rx="2" width="11" />
            <circle className="fill-success" cx="5.5" cy="33" r="1.5" />
          </>
        ) : (
          <rect
            className="fill-primary/12 stroke-primary"
            height="37"
            rx="2"
            width="10"
            x=".5"
            y=".5"
          />
        )}
      </g>
    ))}
  </svg>
);

const servers = [
  { id: 'small', name: 'Rack server, 1U', price: 3420, Front: SmallFront },
  { id: 'large', name: 'Rack server, 2U', price: 5800, Front: LargeFront },
] as const;

const columns =
  'grid grid-cols-[minmax(0,7fr)_minmax(0,6fr)_minmax(0,6fr)] gap-x-4 @max-lg:grid-cols-2';

const Head = () => (
  <div className={`${columns} items-end gap-y-5 px-5 pt-6 pb-4`}>
    <div className="@max-lg:col-span-2">
      <CardTitle>Compare servers</CardTitle>
      <CardDescription>Both from Hartmann</CardDescription>
    </div>
    {servers.map(({ id, name, price, Front }) => (
      <div className="flex flex-col gap-3 text-sm" key={id}>
        <Front />
        <div>
          <p className="font-semibold">{name}</p>
          <p className="text-muted-foreground tabular-nums">€{price.toLocaleString('en')}</p>
        </div>
      </div>
    ))}
  </div>
);

// The upright line of the plus folds away while the section is open, so a minus is left.
const Sign = () => (
  <PlusIcon
    aria-hidden="true"
    className="size-4 shrink-0 text-muted-foreground [&>path:last-child]:origin-center [&>path:last-child]:transition-transform [&>path:last-child]:duration-200 [&>path:last-child]:ease-in-out group-data-panel-open:[&>path:last-child]:scale-y-0"
  />
);

const Trigger = ({ title, short }: Pick<Section, 'title' | 'short'>) => (
  <AccordionTrigger
    className={`group ${columns} gap-y-1 px-4 py-3 *:data-[slot=accordion-indicator]:hidden focus-visible:ring-inset focus-visible:ring-offset-0`}
  >
    <span className="flex items-center gap-2.5 @max-lg:col-span-2">
      <Sign />
      {title}
    </span>
    {servers.map(({ id, name }) => (
      <span
        className="font-normal text-muted-foreground tabular-nums @lg:group-data-panel-open:invisible"
        key={id}
      >
        <span className="sr-only">{name}: </span>
        {short[id]}
      </span>
    ))}
  </AccordionTrigger>
);

const FactRow = ({ name: fact, values, accent }: Fact) => (
  <div className={`${columns} py-1`}>
    <dt className="ps-6.5 @max-lg:col-span-2 @max-lg:ps-0">{fact}</dt>
    {servers.map(({ id, name }) => (
      <dd
        className={`tabular-nums ${id === accent ? 'font-medium text-primary' : 'text-foreground'}`}
        key={id}
      >
        <span className="sr-only">{name}: </span>
        {values[id]}
      </dd>
    ))}
  </div>
);

export function Accordion14() {
  return (
    <Card className="@container w-full max-w-2xl">
      <Head />
      <Accordion className="mx-1 mb-1 border-t" defaultValue={['Storage', 'Power']} multiple>
        {sections.map(({ title, short, facts }) => (
          <AccordionItem key={title} value={title}>
            <Trigger short={short} title={title} />
            <AccordionPanel className="px-4 pb-3">
              <dl>
                {facts.map((fact) => (
                  <FactRow key={fact.name} {...fact} />
                ))}
              </dl>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  );
}
