'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import {
  Menu,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from '@/registry/default/ui/menu';

const anthony = {
  name: 'Anthony Quane',
  initials: 'AQ',
  role: 'Service desk',
  tone: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};

const anton = {
  name: 'Anton Klymko',
  initials: 'AK',
  role: 'Field engineer',
  tone: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
};

const others = [
  anton,
  {
    name: 'Tim Collins',
    initials: 'TC',
    role: 'Field engineer',
    tone: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  {
    name: 'Michael Lever',
    initials: 'ML',
    role: 'Service desk',
    tone: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
];

const facts = [
  { term: 'Place', value: 'Cork, Hall 1, rack B3' },
  { term: 'Work', value: '2 of 5 steps done' },
  { term: 'From', value: 'Wednesday, 08:00' },
];

type Person = typeof anton;

const PersonCard = ({ faded = false, person }: { faded?: boolean; person: Person }) => (
  <div className="flex min-w-0 flex-1 flex-col items-center gap-2.5 text-center">
    <Avatar
      aria-hidden="true"
      className={`font-semibold transition-opacity [--avatar-size:--spacing(16)] motion-reduce:transition-none ${faded ? 'opacity-40' : ''}`}
    >
      <AvatarFallback className={person.tone}>{person.initials}</AvatarFallback>
    </Avatar>
    <div>
      <p className="font-semibold text-sm leading-5">{person.name}</p>
      <p className="text-muted-foreground text-xs leading-4">{person.role}</p>
    </div>
  </div>
);

const Arrow = () => (
  <div className="flex h-16 w-18 shrink-0 items-center justify-end overflow-hidden @max-sm:w-7 @max-xs:w-5">
    <svg
      aria-hidden="true"
      className="h-4 w-18 shrink-0 fill-none stroke-primary"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 72 16"
    >
      <path d="M4 8h50" strokeDasharray="0.1 7" />
      <path d="m62 3 5 5-5 5" />
    </svg>
    <span className="sr-only">hands the job to</span>
  </div>
);

const Facts = () => (
  <dl className="text-sm">
    {facts.map(({ term, value }) => (
      <div className="flex h-10 items-center justify-between gap-4 border-t px-4" key={term}>
        <dt className="text-muted-foreground">{term}</dt>
        <dd className="tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
);

const PersonMenu = ({ onPick, picked }: { onPick: (person: Person) => void; picked: Person }) => (
  <Menu>
    <MenuTrigger
      render={<Button className="@max-xs:basis-full @max-sm:flex-1" variant="outline" />}
    >
      Pick another person
    </MenuTrigger>
    <MenuPopup align="end" className="w-70">
      <MenuRadioGroup
        onValueChange={(name) => onPick(others.find((person) => person.name === name) ?? picked)}
        value={picked.name}
      >
        {others.map(({ initials, name, role, tone }) => (
          <MenuRadioItem className="pe-2" closeOnClick key={initials} value={name}>
            <span className="flex items-center gap-2 py-0.5">
              <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
                <AvatarFallback className={`text-[.625rem] ${tone}`}>{initials}</AvatarFallback>
              </Avatar>
              <span className="flex-1">{name}</span>
              <span className="text-muted-foreground text-xs">{role}</span>
            </span>
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </MenuPopup>
  </Menu>
);

export function Avatar26() {
  const [next, setNext] = useState(anton);
  const [handed, setHanded] = useState(false);

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center gap-2 px-4 py-0">
        <FrameTitle>Build a rack</FrameTitle>
        <p className="text-muted-foreground text-sm">Ticket 5129</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex justify-center px-2 py-6 @max-xs:px-1 *:max-w-34">
          <PersonCard faded={handed} person={anthony} />
          <Arrow />
          <PersonCard person={next} />
        </div>
        <Facts />
      </FramePanel>
      <FrameFooter className="flex flex-wrap items-center justify-end gap-2 px-1 pt-2 pb-1 @max-xs:min-h-23">
        <p
          aria-live="polite"
          className={handed ? 'min-w-0 flex-1 ps-3 text-muted-foreground text-sm' : 'sr-only'}
        >
          {handed ? `${next.name} starts on Wednesday` : null}
        </p>
        {handed ? null : <PersonMenu onPick={setNext} picked={next} />}
        <Button
          className={handed ? undefined : '@max-xs:basis-full @max-sm:flex-1'}
          onClick={() => setHanded(!handed)}
          variant={handed ? 'outline' : 'default'}
        >
          {handed ? 'Undo' : 'Hand over'}
        </Button>
      </FrameFooter>
    </Frame>
  );
}
