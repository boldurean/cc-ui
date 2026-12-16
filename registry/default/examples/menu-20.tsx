'use client';

import { ChevronDownIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Menu,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/registry/default/ui/menu';

// The open tickets each person has besides this one.
const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    others: 3,
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    others: 2,
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
} as const;

type Person = keyof typeof people;
type PersonRowProps = (typeof people)[Person] & { mine: boolean };
type AssignProps = { person: Person | null; onAssign: (person: Person | null) => void };

const PersonRow = ({ name, initials, others, color, mine }: PersonRowProps) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={`font-semibold text-[.5rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    <span className="flex-1">{name}</span>
    <span className="text-muted-foreground text-xs tabular-nums">{others + (mine ? 1 : 0)}</span>
  </span>
);

const AssignMenu = ({ person, onAssign }: AssignProps) => {
  const name = person === null ? 'Nobody' : people[person].name;

  return (
    <Menu>
      <MenuTrigger
        render={
          <Button
            aria-label={`Assigned to: ${name}`}
            className="w-40 *:data-[slot=button-label]:w-full sm:w-38"
            variant="outline"
          />
        }
      >
        <span className="flex-1 text-left">{name}</span>
        <ChevronDownIcon aria-hidden="true" />
      </MenuTrigger>
      <MenuPopup align="end" className="w-59">
        <MenuGroup>
          <MenuGroupLabel className="flex justify-between gap-4">
            Service desk <span>Open tickets</span>
          </MenuGroupLabel>
          <MenuRadioGroup onValueChange={onAssign} value={person}>
            {Object.entries(people).map(([id, one]) => (
              <MenuRadioItem className="pe-2" closeOnClick key={id} value={id}>
                <PersonRow {...one} mine={id === person} />
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuItem className="ps-7" disabled={person === null} onClick={() => onAssign(null)}>
          Unassign
        </MenuItem>
      </MenuPopup>
    </Menu>
  );
};

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t py-2 ps-4 pe-4 has-[button]:min-h-13 has-[button]:pe-2.5">
    <dt className="text-muted-foreground">{name}</dt>
    <dd>{children}</dd>
  </div>
);

export function Menu20() {
  const [person, setPerson] = useState<Person | null>('michael');

  return (
    <Frame className="@container w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Ticket 4812</FrameTitle>
        <p className="text-muted-foreground text-sm">
          <span className="@max-2xs:hidden">Opened today, </span>9:05
        </p>
      </FrameHeader>
      <FramePanel className="overflow-hidden p-0">
        <div className="flex flex-col gap-1 px-4 py-3.5">
          <p className="font-semibold text-base leading-6">Switch port down in Hall 2</p>
          <p className="text-muted-foreground text-sm">
            Port 12 has had no link since 8:40, and two desks on floor 2 cannot reach the network.
          </p>
        </div>
        <dl className="text-sm">
          <Fact name="Place">Hall 2, rack D1</Fact>
          <Fact name="Assigned to">
            <AssignMenu onAssign={setPerson} person={person} />
          </Fact>
        </dl>
      </FramePanel>
    </Frame>
  );
}
