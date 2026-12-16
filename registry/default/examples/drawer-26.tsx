'use client';

import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Drawer,
  DrawerClose,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerPopup,
  DrawerTitle,
  DrawerTrigger,
} from '@/registry/default/ui/drawer';

const people = {
  ML: {
    name: 'Michael Lever',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  AQ: {
    name: 'Anthony Quane',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  TC: {
    name: 'Tim Collins',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  FC: {
    name: 'Fergal Coffey',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
  AK: {
    name: 'Anton Klymko',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
} as const;

type Ticket = {
  id: string;
  title: string;
  text: string;
  by: keyof typeof people;
  site: string;
  urgent?: boolean;
};

const tickets: Ticket[] = [
  {
    id: 'INC-2040',
    title: 'Badge for the parts room',
    text: 'The door has a new lock. The old badges do not open it.',
    by: 'FC',
    site: 'Leeds',
  },
  {
    id: 'INC-2041',
    title: 'Switch down in Hall 2',
    text: 'The lights on ports 1 to 24 are out. The other 24 ports still work.',
    by: 'ML',
    site: 'Dublin',
    urgent: true,
  },
  {
    id: 'INC-2042',
    title: 'Laptop for a new starter',
    text: 'The first day is Monday 4 January. A docking station goes with it.',
    by: 'AQ',
    site: 'Cork',
  },
  {
    id: 'INC-2043',
    title: 'No label on rack B4',
    text: 'The label on the back fell off. A printed one is enough.',
    by: 'TC',
    site: 'Dublin',
  },
  {
    id: 'INC-2044',
    title: 'Loud fan in room 2',
    text: 'It got loud yesterday. The room still keeps its 21 °C.',
    by: 'AK',
    site: 'Leeds',
    urgent: true,
  },
  {
    id: 'INC-2045',
    title: 'Label printer stands still',
    text: 'There is paper in it, but no label comes out.',
    by: 'FC',
    site: 'Dublin',
  },
  {
    id: 'INC-2046',
    title: 'No network on floor 2',
    text: 'Six desks have been offline since 8:00. The wireless network works.',
    by: 'TC',
    site: 'Cork',
    urgent: true,
  },
  {
    id: 'INC-2047',
    title: 'Screen stays dark',
    text: 'It is the second screen at desk 14. The cable is new.',
    by: 'ML',
    site: 'Leeds',
  },
  {
    id: 'INC-2048',
    title: 'More room for backups',
    text: 'The backup disk is 85% full. That is enough until January.',
    by: 'AQ',
    site: 'Dublin',
  },
];

type TicketHeaderProps = {
  id?: string;
  place: number;
  count: number;
  onMove: (step: number) => void;
};

const TicketHeader = ({ id, place, count, onMove }: TicketHeaderProps) => (
  <DrawerHeader className="flex-row items-center justify-between">
    <div aria-live="polite" className="flex flex-col gap-2">
      <DrawerTitle>{id ?? 'No open tickets'}</DrawerTitle>
      <DrawerDescription className="tabular-nums">
        {count === 0 ? 'You closed the last one' : `${place + 1} of ${count} open tickets`}
      </DrawerDescription>
    </div>
    {count > 0 && (
      <div className="flex gap-2">
        <Button
          aria-label="Previous ticket"
          disabled={place === 0}
          focusableWhenDisabled
          onClick={() => onMove(-1)}
          size="icon"
          variant="outline"
        >
          <ChevronLeftIcon aria-hidden="true" className="rtl:rotate-180" />
        </Button>
        <Button
          aria-label="Next ticket"
          disabled={place === count - 1}
          focusableWhenDisabled
          onClick={() => onMove(1)}
          size="icon"
          variant="outline"
        >
          <ChevronRightIcon aria-hidden="true" className="rtl:rotate-180" />
        </Button>
      </div>
    )}
  </DrawerHeader>
);

const Fact = ({ name, children }: { name: string; children: ReactNode }) => (
  <div className="flex h-9 items-center justify-between gap-4 border-t">
    <dt className="text-muted-foreground">{name}</dt>
    <dd>{children}</dd>
  </div>
);

const TicketDetails = ({
  ticket: { title, text, by, site, urgent = false },
}: {
  ticket: Ticket;
}) => (
  <DrawerPanel className="flex flex-col gap-4 text-sm">
    <div className="flex flex-col gap-1">
      <p className="font-semibold text-base leading-6">{title}</p>
      {/* Room for every text, so the arrows stay under the thumb. */}
      <p className="min-h-10 text-muted-foreground max-[22.5rem]:min-h-15">{text}</p>
    </div>
    <dl>
      <Fact name="Asked by">
        <span className="flex items-center gap-1.5">
          <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
            <AvatarFallback className={`text-[.5625rem] ${people[by].color}`}>{by}</AvatarFallback>
          </Avatar>
          {people[by].name}
        </span>
      </Fact>
      <Fact name="Site">{site}</Fact>
      <Fact name="Urgency">
        <Badge variant={urgent ? 'warning' : 'secondary'}>{urgent ? 'High' : 'Normal'}</Badge>
      </Fact>
    </dl>
  </DrawerPanel>
);

export function Drawer26() {
  const [open, setOpen] = useState(tickets);
  const [place, setPlace] = useState(1);
  const ticket = open.at(place);

  const closeTicket = () => {
    setOpen(open.toSpliced(place, 1));
    // After the last one in the list comes the one before it.
    setPlace(Math.max(0, Math.min(place, open.length - 2)));
  };

  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        Open tickets
        <Badge className="-me-1" variant="secondary">
          {open.length}
        </Badge>
      </DrawerTrigger>
      <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
        <TicketHeader
          count={open.length}
          id={ticket?.id}
          onMove={(step) => setPlace(place + step)}
          place={place}
        />
        {ticket && <TicketDetails ticket={ticket} />}
        {/* On a very small phone the two buttons stand on top of each other. */}
        <DrawerFooter className="flex-row flex-wrap-reverse *:flex-1" variant="bare">
          <DrawerClose render={<Button size="lg" variant="outline" />}>
            Back to the list
          </DrawerClose>
          {ticket && (
            <Button onClick={closeTicket} size="lg">
              Close ticket
            </Button>
          )}
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
