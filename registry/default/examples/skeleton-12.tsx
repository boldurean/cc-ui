'use client';

import { ArrowDownIcon, ArrowUpIcon, DownloadIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Frame,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from '@/registry/default/ui/frame';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
import { Skeleton } from '@/registry/default/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/registry/default/ui/table';

const people = {
  michael: {
    name: 'Michael Lever',
    initials: 'ML',
    color: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  },
  tim: {
    name: 'Tim Collins',
    initials: 'TC',
    color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
  },
  anton: {
    name: 'Anton Klymko',
    initials: 'AK',
    color: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  },
  anthony: {
    name: 'Anthony Quane',
    initials: 'AQ',
    color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  },
  fergal: {
    name: 'Fergal Coffey',
    initials: 'FC',
    color: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
  },
};

// The day in December when an answer is due.
type Ticket = {
  id: string;
  title: string;
  site: string;
  owner: keyof typeof people;
  due: number;
};

const open: Ticket[] = [
  { id: '4825', title: 'Core switch shows an error', site: 'Dublin', owner: 'tim', due: 15 },
  { id: '4822', title: 'Docking station has no picture', site: 'Leeds', owner: 'michael', due: 16 },
  { id: '4826', title: 'Backup took longer than usual', site: 'Dublin', owner: 'anton', due: 16 },
  { id: '4824', title: 'Printer on floor 2 is offline', site: 'Cork', owner: 'anthony', due: 17 },
  { id: '4820', title: 'Cable tray in Hall 1 is full', site: 'Dublin', owner: 'tim', due: 18 },
];

const waiting: Ticket[] = [
  { id: '4821', title: 'New laptop for the front desk', site: 'Cork', owner: 'michael', due: 15 },
  { id: '4818', title: 'Two more ports in Hall 2', site: 'Dublin', owner: 'tim', due: 16 },
  {
    id: '4823',
    title: 'Second screen for meeting room 4',
    site: 'Leeds',
    owner: 'anthony',
    due: 17,
  },
  { id: '4812', title: 'Fan in Hall 2 is loud', site: 'Dublin', owner: 'anton', due: 18 },
  { id: '4809', title: 'Key card for the battery room', site: 'Dublin', owner: 'fergal', due: 21 },
];

const closed: Ticket[] = [
  { id: '4806', title: 'Laptop does not charge', site: 'Cork', owner: 'michael', due: 10 },
  { id: '4811', title: 'Wi-Fi drops in the canteen', site: 'Leeds', owner: 'anthony', due: 11 },
  { id: '4808', title: 'Rails for two new servers', site: 'Dublin', owner: 'anton', due: 14 },
  { id: '4803', title: 'Price for 12 docking stations', site: 'Cork', owner: 'fergal', due: 14 },
  { id: '4815', title: 'Disk 3 in rack B3 is broken', site: 'Dublin', owner: 'tim', due: 15 },
];

const views = {
  open: { name: 'Open', count: 27, tickets: open, note: 'The first 5 of 27 open tickets' },
  waiting: { name: 'Waiting', count: 5, tickets: waiting, note: '5 tickets wait for an answer' },
  closed: { name: 'Closed', count: null, tickets: closed, note: 'The last 5 closed tickets' },
};

type View = keyof typeof views;
type Step = 'held' | 'asking' | 'here';

const bars = [
  { id: 'first', title: 'w-43', site: 'w-8', owner: 'w-21', due: 'w-9' },
  { id: 'second', title: 'w-35', site: 'w-11', owner: 'w-16', due: 'w-11' },
  { id: 'third', title: 'w-51', site: 'w-10', owner: 'w-23', due: 'w-11' },
  { id: 'fourth', title: 'w-31', site: 'w-11', owner: 'w-20', due: 'w-11' },
  { id: 'fifth', title: 'w-42', site: 'w-11', owner: 'w-20', due: 'w-11' },
];

const answerTime = 1400;
const today = 15;

const sortByDue = (tickets: Ticket[], down: boolean) =>
  tickets.toSorted((a, b) => (a.due - b.due) * (down ? -1 : 1));

const TicketRow = ({ title, site, owner, due }: Ticket) => (
  <TableRow className="h-14">
    <TableCell className="whitespace-normal font-medium leading-4.5">{title}</TableCell>
    <TableCell className="@max-lg:hidden text-muted-foreground">{site}</TableCell>
    <TableCell className="@max-md:hidden">
      <div className="flex items-center gap-2">
        <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
          <AvatarFallback className={`text-[.625rem] ${people[owner].color}`}>
            {people[owner].initials}
          </AvatarFallback>
        </Avatar>
        {people[owner].name}
      </div>
    </TableCell>
    <TableCell className="text-right">{due === today ? 'Today' : `${due} Dec`}</TableCell>
  </TableRow>
);

const TicketSkeleton = ({ title, site, owner, due }: (typeof bars)[number]) => (
  <TableRow className="h-14">
    <TableCell>
      <Skeleton className={`h-2.5 max-w-full rounded-full ${title}`} />
    </TableCell>
    <TableCell className="@max-lg:hidden">
      <Skeleton className={`h-2.5 rounded-full ${site}`} />
    </TableCell>
    <TableCell className="@max-md:hidden">
      <div className="flex items-center gap-2">
        <Skeleton className="size-6 rounded-full" />
        <Skeleton className={`h-2.5 rounded-full ${owner}`} />
      </div>
    </TableCell>
    <TableCell>
      <Skeleton className={`ms-auto h-2.5 rounded-full ${due}`} />
    </TableCell>
  </TableRow>
);

const ViewPicker = ({ view, onPick }: { view: View; onPick: (view: View) => void }) => (
  <SegmentedControl
    aria-label="Tickets"
    className="@max-xs:w-full"
    render={<RadioGroupPrimitive onValueChange={(value) => onPick(value as View)} value={view} />}
  >
    {Object.entries(views).map(([id, { name, count }]) => (
      <SegmentedControlItem
        className="@max-xs:flex-1"
        key={id}
        render={<RadioPrimitive.Root value={id} />}
      >
        {name}
        {count !== null && (
          <Badge className="@max-md:hidden" variant="secondary">
            {count}
          </Badge>
        )}
      </SegmentedControlItem>
    ))}
  </SegmentedControl>
);

// The widths stand on the head, so the columns stay where they are when the words come.
const TicketHead = ({ down, onSort }: { down: boolean; onSort: () => void }) => (
  <TableHeader>
    <TableRow>
      <TableHead>Ticket</TableHead>
      <TableHead className="@max-lg:hidden w-27">Site</TableHead>
      <TableHead className="@max-md:hidden w-44">Owner</TableHead>
      <TableHead aria-sort={down ? 'descending' : 'ascending'} className="w-24 text-right">
        <Button className="-mx-2.5" onClick={onSort} size="sm" variant="ghost">
          Due
          {down ? <ArrowDownIcon aria-hidden="true" /> : <ArrowUpIcon aria-hidden="true" />}
        </Button>
      </TableHead>
    </TableRow>
  </TableHeader>
);

export function Skeleton12() {
  const [view, setView] = useState<View>('waiting');
  const [down, setDown] = useState(false);
  // The bars stay until the first press, so there is time to look at them.
  const [step, setStep] = useState<Step>('held');
  const loaded = step === 'here';
  const { tickets, note } = views[view];

  useEffect(() => {
    if (step !== 'asking') return undefined;
    const answer = window.setTimeout(() => setStep('here'), answerTime);
    return () => window.clearTimeout(answer);
  }, [step]);

  const pick = (next: View) => {
    setView(next);
    setStep('asking');
  };

  return (
    <div className="flex w-full max-w-2xl flex-col items-center gap-4">
      <Frame className="@container w-full">
        <FrameHeader className="h-12 flex-row items-center justify-between gap-2 @max-xs:h-auto @max-xs:flex-col @max-xs:items-stretch @max-xs:ps-1 @max-xs:pt-3 ps-4 pe-1 @max-xs:pb-1 py-0">
          <FrameTitle className="@max-xs:px-3">Tickets</FrameTitle>
          <ViewPicker onPick={pick} view={view} />
        </FrameHeader>
        <FramePanel className="overflow-hidden p-0">
          <Table aria-label="Tickets" className="table-fixed">
            <TicketHead down={down} onSort={() => setDown(!down)} />
            <TableBody aria-busy={!loaded}>
              {loaded
                ? sortByDue(tickets, down).map((ticket) => (
                    <TicketRow key={ticket.id} {...ticket} />
                  ))
                : bars.map((row) => <TicketSkeleton key={row.id} {...row} />)}
            </TableBody>
          </Table>
        </FramePanel>
        <FrameFooter className="flex items-center justify-between gap-4 ps-4 pe-1 pt-2 pb-1">
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {note}
          </p>
          <Button variant="outline">
            <DownloadIcon aria-hidden="true" />
            Export
          </Button>
        </FrameFooter>
      </Frame>
      <Button
        onClick={() => setStep(step === 'held' ? 'here' : 'asking')}
        size="sm"
        variant="outline"
      >
        {step === 'held' ? 'Show it loaded' : 'Load it again'}
      </Button>
      <output className="sr-only">{loaded ? 'The tickets are here' : 'Getting the tickets'}</output>
    </div>
  );
}
