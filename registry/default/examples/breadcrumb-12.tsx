'use client';

import { ChevronRightIcon, HouseIcon } from 'lucide-react';
import { Fragment, type MouseEvent, useRef, useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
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
import { Menu, MenuLinkItem, MenuPopup, MenuTrigger } from '@/registry/default/ui/menu';

type Place = { name: string; note?: string; left?: number; inside?: Place[] };
type Amounts = { kit1: number; kit2: number; patch: number; fiber: number };

const shelves = (name: string, note: string, { kit1, kit2, patch, fiber }: Amounts): Place => ({
  name,
  note,
  inside: [
    {
      name: 'Rail kits',
      note: '1U and 2U',
      inside: [
        { name: 'Rail kit, 1U', note: 'RK-300', left: kit1 },
        { name: 'Rail kit, 2U', note: 'RK-220', left: kit2 },
      ],
    },
    {
      name: 'Cables',
      note: 'Patch and fiber',
      inside: [
        { name: 'Patch cable, 3 m', note: 'PC-204', left: patch },
        { name: 'Fiber cable, 3 m', note: 'FC-210', left: fiber },
      ],
    },
  ],
});

const home: Place = {
  name: 'Home',
  inside: [
    {
      name: 'Dublin',
      note: '2 halls, 30 racks',
      inside: [
        shelves('Stock', 'Shelves in hall 1', { kit1: 0, kit2: 12, patch: 40, fiber: 12 }),
        shelves('Van', 'Parts for repairs', { kit1: 2, kit2: 2, patch: 20, fiber: 0 }),
      ],
    },
    {
      name: 'Leeds',
      note: '1 hall, 12 racks',
      inside: [
        shelves('Stock', 'Shelves in the warehouse', { kit1: 0, kit2: 5, patch: 340, fiber: 40 }),
        shelves('Van', 'Parts for repairs', { kit1: 1, kit2: 0, patch: 15, fiber: 10 }),
      ],
    },
  ],
};

type Path = readonly string[];
type GoProps = { onGo: (path: Path) => void };

const placeAt = (path: Path) =>
  path.reduce<Place>(
    (place, name) => place.inside?.find((row) => row.name === name) ?? place,
    home
  );

const linkTo = (path: Path, onGo: GoProps['onGo']) => ({
  href: `#${path.join('-').toLowerCase().replaceAll(' ', '-')}`,
  onClick: (event: MouseEvent) => {
    event.preventDefault();
    onGo(path);
  },
});

// The icon is 16 px, the box around it 28 px, so a thumb and the focus ring have room.
const homeClassName = '-ms-1.5 grid size-7 place-items-center rounded-md [&_svg]:size-4';

const HomeStep = ({ isHere, onGo }: GoProps & { isHere: boolean }) =>
  isHere ? (
    <BreadcrumbPage className={homeClassName}>
      <HouseIcon aria-hidden="true" />
      <span className="sr-only">Home</span>
    </BreadcrumbPage>
  ) : (
    <BreadcrumbLink aria-label="Home" className={homeClassName} {...linkTo([], onGo)}>
      <HouseIcon aria-hidden="true" />
    </BreadcrumbLink>
  );

type FoldedProps = GoProps & { steps: { name: string; path: Path }[] };

const FoldedSteps = ({ steps, onGo }: FoldedProps) => (
  <>
    <BreadcrumbSeparator className="@2xs:hidden" />
    <BreadcrumbItem className="@2xs:hidden">
      <Menu>
        <MenuTrigger
          aria-label="Show the steps in between"
          render={<Button size="icon-xs" variant="secondary" />}
        >
          <BreadcrumbEllipsis />
        </MenuTrigger>
        <MenuPopup align="start">
          {steps.map(({ name, path }) => (
            <MenuLinkItem key={name} {...linkTo(path, onGo)}>
              {name}
            </MenuLinkItem>
          ))}
        </MenuPopup>
      </Menu>
    </BreadcrumbItem>
  </>
);

const Trail = ({ path, onGo }: GoProps & { path: Path }) => {
  const here = path.at(-1);
  const between = path
    .map((name, index) => ({ name, path: path.slice(0, index + 1) }))
    .slice(0, -1);

  return (
    <Breadcrumb className="flex h-7 items-center">
      <BreadcrumbList>
        <BreadcrumbItem>
          <HomeStep isHere={path.length === 0} onGo={onGo} />
        </BreadcrumbItem>
        {between.map((step) => (
          <Fragment key={step.name}>
            <BreadcrumbSeparator className="@max-2xs:hidden" />
            <BreadcrumbItem className="@max-2xs:hidden">
              <BreadcrumbLink {...linkTo(step.path, onGo)}>{step.name}</BreadcrumbLink>
            </BreadcrumbItem>
          </Fragment>
        ))}
        {between.length > 0 && <FoldedSteps onGo={onGo} steps={between} />}
        {here && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{here}</BreadcrumbPage>
            </BreadcrumbItem>
          </>
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

const rowClassName = 'flex h-18 w-full items-center gap-3 px-4 text-start text-sm';

const Names = ({ name, note }: Pick<Place, 'name' | 'note'>) => (
  <span className="min-w-0 flex-1">
    <span className="block font-medium leading-5">{name}</span>
    <span className="block text-muted-foreground text-xs leading-4">{note}</span>
  </span>
);

const PartRow = ({ left = 0, ...names }: Place) => (
  <div className={rowClassName}>
    <Names {...names} />
    {left === 0 ? (
      <Badge variant="error">None left</Badge>
    ) : (
      <span className="text-muted-foreground tabular-nums">{left} in stock</span>
    )}
  </div>
);

const PlaceRow = ({ onOpen, ...names }: Place & { onOpen: () => void }) => (
  <button
    className={`${rowClassName} cursor-pointer outline-none hover:bg-accent focus-visible:bg-accent`}
    onClick={onOpen}
    type="button"
  >
    <Names {...names} />
    <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 opacity-80" />
  </button>
);

export function Breadcrumb12() {
  const [path, setPath] = useState<Path>(['Dublin', 'Stock', 'Rail kits']);
  const title = useRef<HTMLParagraphElement>(null);
  const { name, inside = [] } = placeAt(path);

  // The pressed step or row is gone on the next page, so the focus moves to the title.
  const goTo = (next: Path) => {
    setPath(next);
    title.current?.focus({ preventScroll: true });
  };

  return (
    <div className="@container w-full max-w-82 rounded-2xl border bg-muted/72 p-4">
      <Trail onGo={goTo} path={path} />
      <p
        className="mt-5 font-bold font-heading text-xl leading-7 outline-none"
        ref={title}
        tabIndex={-1}
      >
        {name}
      </p>
      <ul className="mt-3 overflow-hidden rounded-xl border bg-background shadow-xs/5">
        {inside.map((row) => (
          <li className="border-t first:border-t-0" key={row.name}>
            {row.inside ? (
              <PlaceRow {...row} onOpen={() => goTo([...path, row.name])} />
            ) : (
              <PartRow {...row} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
