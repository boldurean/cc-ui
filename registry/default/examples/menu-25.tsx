'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const people = {
  vasilii: {
    initials: 'VB',
    color: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  },
  fergal: {
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  tim: {
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
};

const parts = {
  rack: { id: 'RA-420', name: 'Rack, 42U', price: 1250 },
  server: { id: 'SR-220', name: 'Rack server, 2U', price: 5800 },
  rail: { id: 'RK-220', name: 'Rail kit, 2U', price: 5 },
  core: { id: 'SW-480', name: 'Core switch, 48 ports', price: 2900 },
};

type Line = { part: keyof typeof parts; pieces: number; change?: string };
type Offer = { number: number; by: keyof typeof people; saved: string; lines: Line[] };

const versions = {
  v4: {
    number: 4,
    by: 'vasilii',
    saved: 'Today, 9:40',
    lines: [
      { part: 'rack', pieces: 1 },
      { part: 'server', pieces: 2 },
      { part: 'rail', pieces: 2 },
      { part: 'core', pieces: 1, change: 'New in version 4' },
    ],
  },
  v3: {
    number: 3,
    by: 'fergal',
    saved: 'Yesterday, 16:05',
    lines: [
      { part: 'rack', pieces: 1 },
      { part: 'server', pieces: 2, change: '1 more in version 3' },
      { part: 'rail', pieces: 2, change: '1 more in version 3' },
    ],
  },
  v2: {
    number: 2,
    by: 'fergal',
    saved: 'Friday, 11 December',
    lines: [
      { part: 'rack', pieces: 1 },
      { part: 'server', pieces: 1 },
      { part: 'rail', pieces: 1, change: 'New in version 2' },
    ],
  },
  v1: {
    number: 1,
    by: 'tim',
    saved: 'Thursday, 10 December',
    lines: [
      { part: 'rack', pieces: 1 },
      { part: 'server', pieces: 1 },
    ],
  },
} satisfies Record<string, Offer>;

type Version = keyof typeof versions;

const euros = (amount: number) => `€${amount.toLocaleString('en')}`;
const totalOf = ({ lines }: Offer) =>
  lines.reduce((sum, { part, pieces }) => sum + parts[part].price * pieces, 0);

const VersionRow = ({ offer }: { offer: Offer }) => (
  <span className="flex items-center gap-2.5">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
      <AvatarFallback className={`font-semibold text-[.5625rem] ${people[offer.by].color}`}>
        {people[offer.by].initials}
      </AvatarFallback>
    </Avatar>
    <span className="min-w-0 flex-1">
      <span className="block font-medium text-sm leading-5">Version {offer.number}</span>
      <span className="block text-muted-foreground text-xs leading-4">{offer.saved}</span>
    </span>
    <span className="text-muted-foreground text-xs tabular-nums">{euros(totalOf(offer))}</span>
  </span>
);

type VersionMenuProps = { version: Version; onPick: (version: Version) => void };

const VersionMenu = ({ version, onPick }: VersionMenuProps) => (
  <Menu>
    <MenuTrigger render={<Button size="sm" variant="outline" />}>
      <span>
        <span className="@max-2xs:sr-only">Version </span>
        {versions[version].number}
      </span>
      <ChevronDownIcon aria-hidden="true" />
    </MenuTrigger>
    <MenuPopup align="end" className="w-71">
      <MenuRadioGroup onValueChange={onPick} value={version}>
        {Object.entries(versions).map(([id, offer]) => (
          <MenuRadioItem className="py-1.5 pe-2" closeOnClick key={id} value={id}>
            <VersionRow offer={offer} />
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuItem className="ps-7">Compare two versions…</MenuItem>
    </MenuPopup>
  </Menu>
);

const LineRow = ({ part, pieces, change }: Line) => {
  const { id, name, price } = parts[part];
  const tint = change === undefined ? '' : 'bg-primary/4 dark:bg-primary/16';

  return (
    <li
      className={`flex h-14.5 items-center gap-3 border-t px-4 text-sm first:border-t-0 @max-2xs:gap-2 ${tint}`}
    >
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-5 @max-2xs:leading-4.5">{name}</p>
        <p className="text-muted-foreground text-xs leading-4">{change ?? id}</p>
      </div>
      <p className="w-7 text-right text-muted-foreground tabular-nums">
        {pieces}
        <span className="sr-only"> {pieces === 1 ? 'piece' : 'pieces'}</span>
      </p>
      <p className="w-16 text-right tabular-nums">{euros(price * pieces)}</p>
    </li>
  );
};

export function Menu25() {
  const [version, setVersion] = useState<Version>('v4');
  const offer: Offer = versions[version];

  return (
    <Frame className="@container w-full max-w-2xl">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 py-0 ps-4 pe-2">
        <FrameTitle>Offer for Cork</FrameTitle>
        <div className="flex gap-2">
          <VersionMenu onPick={setVersion} version={version} />
          <Button size="sm">Send</Button>
        </div>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        {/* The height of four rows, so the total stays where it is in a shorter version. */}
        <ul aria-label="Parts in the offer" className="min-h-58">
          {offer.lines.map((line) => (
            <LineRow key={line.part} {...line} />
          ))}
        </ul>
        <p
          aria-live="polite"
          className="flex h-14 items-center justify-between gap-4 border-t px-4 text-sm"
        >
          <span className="font-medium">Total</span>
          <span className="font-semibold tabular-nums">{euros(totalOf(offer))}</span>
        </p>
      </FramePanel>
    </Frame>
  );
}
