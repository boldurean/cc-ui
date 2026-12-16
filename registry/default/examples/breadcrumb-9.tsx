'use client';

import { type CSSProperties, Fragment, type MouseEvent, useRef, useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/registry/default/ui/breadcrumb';
import { Button } from '@/registry/default/ui/button';
import { Card, CardPanel } from '@/registry/default/ui/card';
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';
import { Tooltip, TooltipPopup, TooltipTrigger } from '@/registry/default/ui/tooltip';

const path = ['Dublin', 'Hall 2', 'Rack C4', 'SR-220'] as const;

type PlaceName = (typeof path)[number];
type Block = { name: string; label?: string; style?: CSSProperties };
type Place = { note: string; facts: Record<string, string>; plan: string; blocks: Block[] };

// The highest unit of each device and its height in units. Unit 1 is at the bottom.
const devices = [
  { top: 42, units: 1 },
  { top: 41, units: 1 },
  { top: 39, units: 2 },
  { top: 37, units: 2 },
  { top: 31, units: 1 },
  { top: 30, units: 1 },
  { top: 29, units: 1 },
  { top: 25, units: 4 },
  { top: 21, units: 4 },
  { top: 17, units: 2 },
  { top: 13, units: 2, name: 'SR-220' },
  { top: 11, units: 2 },
  { top: 9, units: 2 },
  { top: 4, units: 2 },
  { top: 2, units: 2 },
];

const usedUnits = devices.reduce((sum, { units }) => sum + units, 0);

const halls = ['Hall 1', 'Hall 2'].map((name) => ({ name, label: name }));

const racks = [1, 2, 3, 4, 5, 6].flatMap((row) =>
  ['A', 'B', 'C'].map((column) => ({
    name: `Rack ${column}${row}`,
    label: `${column}${row}`,
  }))
);

const rack = {
  plan: 'grid-rows-42 gap-px *:rounded-xs',
  blocks: devices.map(({ top, units, name = `Unit ${top}` }) => ({
    name,
    style: { gridRow: `${43 - top} / span ${units}` },
  })),
};

const places: Record<PlaceName, Place> = {
  Dublin: {
    note: 'Site with 2 halls',
    facts: { Racks: '30', Power: '140 kW', 'Site lead': 'Vasilii Boldurean' },
    plan: 'grid-rows-2 gap-1 text-xs *:rounded-sm',
    blocks: halls,
  },
  'Hall 2': {
    note: `Server room with ${racks.length} racks`,
    facts: { Power: '86 kW', Cooling: '22 °C', Door: 'Badge and PIN' },
    plan: 'grid-cols-3 grid-rows-6 gap-1 text-[.625rem] *:rounded-sm',
    blocks: racks,
  },
  'Rack C4': {
    ...rack,
    note: 'SR-220 sits in units 12 and 13',
    facts: {
      Devices: String(devices.length),
      Used: `${usedUnits} of 42 units`,
      Power: '5.6 kW',
    },
  },
  'SR-220': {
    ...rack,
    note: 'Rack server, 2U',
    facts: { Units: '12 and 13 of 42', Power: '410 W', Support: 'Until March 2028' },
  },
};

type PlaceProps = { here: PlaceName; onGo: (name: PlaceName) => void };

const linkTo = (name: PlaceName, onGo: PlaceProps['onGo']) => ({
  href: `#${name.toLowerCase().replace(' ', '-')}`,
  onClick: (event: MouseEvent) => {
    event.preventDefault();
    onGo(name);
  },
});

type FoldedProps = { names: readonly PlaceName[]; onGo: PlaceProps['onGo'] };

const FoldedSteps = ({ names, onGo }: FoldedProps) => (
  <>
    <BreadcrumbItem className="@xs:hidden">
      <Menu>
        <MenuTrigger
          aria-label="Show the steps in between"
          render={<Button className="-my-1" size="icon-xs" variant="secondary" />}
        >
          <BreadcrumbEllipsis />
        </MenuTrigger>
        <MenuPopup align="start">
          {names.map((name) => (
            <MenuLinkItem key={name} {...linkTo(name, onGo)}>
              {name}
            </MenuLinkItem>
          ))}
        </MenuPopup>
      </Menu>
    </BreadcrumbItem>
    <BreadcrumbSeparator className="@xs:hidden" />
  </>
);

const Trail = ({ here, onGo }: PlaceProps) => {
  const [top, ...between] = path.slice(0, path.indexOf(here));

  return (
    <Breadcrumb className="@max-[26rem]:col-span-2">
      <BreadcrumbList className="sm:gap-1.5 @[26rem]:gap-2.5">
        {top && (
          <>
            <BreadcrumbItem>
              <BreadcrumbLink {...linkTo(top, onGo)}>{top}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        {between.map((name) => (
          <Fragment key={name}>
            <BreadcrumbItem className="@max-xs:hidden">
              <BreadcrumbLink {...linkTo(name, onGo)}>{name}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="@max-xs:hidden" />
          </Fragment>
        ))}
        {between.length > 0 && <FoldedSteps names={between} onGo={onGo} />}
        <BreadcrumbItem>
          <BreadcrumbPage>{here}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};

const NextBlock = ({ block, onOpen }: { block: Block; onOpen: () => void }) => (
  <Tooltip>
    <TooltipTrigger
      aria-label={`Open ${block.name}`}
      className="relative grid cursor-pointer place-items-center bg-primary text-primary-foreground outline-none after:absolute after:inset-x-0 after:-inset-y-2 hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background"
      onClick={onOpen}
      style={block.style}
    >
      {block.label}
    </TooltipTrigger>
    <TooltipPopup>Open {block.name}</TooltipPopup>
  </Tooltip>
);

// One drawing per level. The blue block is the way back down.
const Plan = ({ here, onGo }: PlaceProps) => {
  const { plan, blocks } = places[here];
  const next = path.at(path.indexOf(here) + 1);

  return (
    <div
      className={`col-start-2 row-span-2 row-start-1 grid h-66.75 w-23 rounded-md border border-input bg-muted p-1.75 leading-none @max-[26rem]:row-span-1 @max-[26rem]:row-start-2 @max-xs:w-18 ${plan}`}
    >
      {blocks.map((block) =>
        next && block.name === next ? (
          <NextBlock block={block} key={block.name} onOpen={() => onGo(next)} />
        ) : (
          <span
            aria-hidden="true"
            className={`grid place-items-center ${block.name === here ? 'bg-primary' : 'bg-foreground/12'}`}
            key={block.name}
            style={block.style}
          >
            {block.label}
          </span>
        )
      )}
    </div>
  );
};

const Facts = ({ facts }: Pick<Place, 'facts'>) => (
  <dl className="mt-3 text-sm leading-5">
    {Object.entries(facts).map(([name, value]) => (
      <div className="flex border-t py-2 @max-[26rem]:flex-col" key={name}>
        <dt className="w-22 shrink-0 text-muted-foreground">{name}</dt>
        <dd>{value}</dd>
      </div>
    ))}
  </dl>
);

export function Breadcrumb9() {
  const [here, setHere] = useState<PlaceName>('SR-220');
  const title = useRef<HTMLParagraphElement>(null);
  const { note, facts } = places[here];

  // The pressed step is gone on the next page, so the focus moves to the title.
  const goTo = (name: PlaceName) => {
    setHere(name);
    title.current?.focus({ preventScroll: true });
  };

  return (
    <Card className="@container w-full max-w-md">
      <CardPanel className="grid grid-cols-[minmax(0,1fr)_auto] grid-rows-[auto_1fr] gap-x-6 @max-[26rem]:gap-x-4 @max-[26rem]:gap-y-5">
        <Trail here={here} onGo={goTo} />
        <div className="self-end">
          <p
            className="font-bold font-heading text-xl leading-7 outline-none"
            ref={title}
            tabIndex={-1}
          >
            {here}
          </p>
          <p className="text-muted-foreground text-sm">{note}</p>
          <Facts facts={facts} />
        </div>
        <Plan here={here} onGo={goTo} />
      </CardPanel>
    </Card>
  );
}
