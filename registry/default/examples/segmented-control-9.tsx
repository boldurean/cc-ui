import { CheckIcon, MinusIcon } from 'lucide-react';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Tabs, TabsList, TabsPanel, TabsTab } from '@/registry/default/ui/tabs';

const contracts = [
  {
    id: 'basic',
    name: 'Basic',
    price: '€720',
    other: 'Plus',
    covers: [
      { what: 'Fix in 8 hours', included: true, inOther: '2 hours' },
      { what: 'Help on weekends', included: false, inOther: 'Yes' },
      { what: 'A spare server', included: false, inOther: 'Yes' },
      { what: 'New disks for free', included: true, inOther: 'Yes' },
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    price: '€1,200',
    other: 'Basic',
    covers: [
      { what: 'Fix in 2 hours', included: true, inOther: '8 hours' },
      { what: 'Help on weekends', included: true, inOther: 'No' },
      { what: 'A spare server', included: true, inOther: 'No' },
      { what: 'New disks for free', included: true, inOther: 'Yes' },
    ],
  },
];

type Contract = (typeof contracts)[number];
type RowProps = Contract['covers'][number] & { other: string };

const Row = ({ what, included, inOther, other }: RowProps) => (
  <li className="flex items-center gap-2.5 border-t py-2.75">
    {included ? (
      <CheckIcon aria-label="Included" className="size-4 shrink-0 text-primary" strokeWidth={2.5} />
    ) : (
      <MinusIcon aria-label="Not included" className="size-4 shrink-0 text-muted-foreground" />
    )}
    <p className={`flex-1 ${included ? 'font-medium' : 'text-muted-foreground'}`}>{what}</p>
    <p className="w-13 text-muted-foreground">
      <span className="sr-only">In {other}: </span>
      {inOther}
    </p>
  </li>
);

const Offer = ({ name, price, other, covers }: Contract) => (
  <FramePanel className="p-4 text-sm leading-5 @max-xs:px-3">
    <p className="flex items-baseline gap-1.5 text-muted-foreground">
      <span className="font-semibold text-3xl text-foreground tabular-nums tracking-tight">
        {price}
      </span>
      a year
    </p>
    <p className="text-muted-foreground text-xs leading-4">Renew by 31 March</p>
    <p aria-hidden="true" className="ms-auto mt-2.5 mb-1.5 w-13 text-muted-foreground text-xs">
      In {other}
    </p>
    <ul aria-label={`What ${name} covers`}>
      {covers.map((cover) => (
        <Row {...cover} key={cover.what} other={other} />
      ))}
    </ul>
    <Button className="mt-1.5 w-full">Renew with {name}</Button>
  </FramePanel>
);

export function SegmentedControl9() {
  return (
    <Tabs className="w-full max-w-82" defaultValue="plus">
      <Frame className="@container">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2 @max-xs:ps-3">
          <FrameTitle>Support contract</FrameTitle>
          <TabsList aria-label="Contract" size="sm">
            {contracts.map(({ id, name }) => (
              <TabsTab className="@max-xs:px-1.5 @max-xs:text-sm" key={id} value={id}>
                {name}
              </TabsTab>
            ))}
          </TabsList>
        </FrameHeader>
        {contracts.map((contract) => (
          <TabsPanel key={contract.id} value={contract.id}>
            <Offer {...contract} />
          </TabsPanel>
        ))}
      </Frame>
    </Tabs>
  );
}
