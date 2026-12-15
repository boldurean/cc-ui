'use client';

import { BellIcon, CheckIcon, PackageIcon, RefreshCwIcon, TruckIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Sheet,
  SheetFooter,
  SheetHeader,
  SheetPanel,
  SheetPopup,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet';

const icons = {
  truck: TruckIcon,
  box: PackageIcon,
  check: CheckIcon,
  again: RefreshCwIcon,
} as const;

const people = {
  ML: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  FC: 'bg-ember-400/12 text-ember-700 dark:bg-ember-300/16 dark:text-ember-300',
} as const;

type News = {
  id: string;
  title: string;
  note: string;
  time: string;
  from: { icon: keyof typeof icons } | { person: keyof typeof people };
};

const days: { name: string; news: News[] }[] = [
  {
    name: 'Today',
    news: [
      {
        id: 'docks',
        title: 'Michael wants 12 docking stations',
        note: 'Floor 2 moves in on Thursday',
        time: '14:05',
        from: { person: 'ML' },
      },
      {
        id: 'truck',
        title: 'PO-48213 is 40 minutes away',
        note: 'Tim brings it to gate 2',
        time: '13:20',
        from: { icon: 'truck' },
      },
      {
        id: 'rail-kit',
        title: 'Rail kit, 1U ran out',
        note: 'None left at all four sites',
        time: '9:30',
        from: { icon: 'box' },
      },
      {
        id: 'budget',
        title: 'Fergal raised your budget',
        note: '€25,000 for December',
        time: '8:15',
        from: { person: 'FC' },
      },
    ],
  },
  {
    name: 'Earlier',
    news: [
      {
        id: 'disk',
        title: 'Broken disk swapped',
        note: 'Rack B2, nobody noticed a thing',
        time: '14 Dec',
        from: { icon: 'check' },
      },
      {
        id: 'license',
        title: 'Backup license renewed',
        note: 'Good until December 2027',
        time: '11 Dec',
        from: { icon: 'again' },
      },
      {
        id: 'confirmed',
        title: 'PO-48190 is confirmed',
        note: 'In Dublin on 22 December',
        time: '11 Dec',
        from: { icon: 'check' },
      },
    ],
  },
];

const IconMark = ({ icon }: { icon: keyof typeof icons }) => {
  const Icon = icons[icon];

  return (
    <AvatarFallback className="bg-muted text-muted-foreground">
      <Icon className="size-4" />
    </AvatarFallback>
  );
};

const NewsMark = ({ from }: Pick<News, 'from'>) => (
  <Avatar aria-hidden="true">
    {'icon' in from ? (
      <IconMark icon={from.icon} />
    ) : (
      <AvatarFallback className={people[from.person]}>{from.person}</AvatarFallback>
    )}
  </Avatar>
);

type NewsRowProps = { news: News; unread: boolean; onRead: () => void };

const NewsRow = ({ news: { title, note, time, from }, unread, onRead }: NewsRowProps) => (
  <li>
    <button
      className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left outline-none ring-ring hover:bg-accent focus-visible:ring-2"
      onClick={onRead}
      type="button"
    >
      <NewsMark from={from} />
      <span className="min-w-0 flex-1">
        <span className={`block leading-5 ${unread ? 'font-semibold' : 'font-medium'}`}>
          {title}
        </span>
        <span className="block text-muted-foreground text-xs leading-4">{note}</span>
      </span>
      <span className="flex shrink-0 flex-col items-end gap-1.5 self-start text-muted-foreground text-xs leading-5 tabular-nums">
        {time}
        {unread && (
          <span className="size-2 rounded-full bg-primary">
            <span className="sr-only">Not read</span>
          </span>
        )}
      </span>
    </button>
  </li>
);

type NewsListProps = { unread: string[]; onRead: (id: string) => void };

// The rows reach 12 px past the text, so their hover ground has room and the words still line up.
const NewsList = ({ unread, onRead }: NewsListProps) => (
  <>
    {days.map(({ name, news }) => (
      <section aria-label={name} key={name}>
        <p className="pb-1 text-muted-foreground text-xs leading-4">{name}</p>
        <ul className="-mx-3">
          {news.map((item) => (
            <NewsRow
              key={item.id}
              news={item}
              onRead={() => onRead(item.id)}
              unread={unread.includes(item.id)}
            />
          ))}
        </ul>
      </section>
    ))}
  </>
);

export function Sheet9() {
  const [unread, setUnread] = useState(['docks', 'truck']);
  const count = unread.length;

  return (
    <Sheet>
      <SheetTrigger render={<Button icon={<BellIcon aria-hidden="true" />} variant="outline" />}>
        What is new
        {count > 0 && (
          <Badge className="-me-1">
            {count}
            <span className="sr-only"> not read</span>
          </Badge>
        )}
      </SheetTrigger>
      <SheetPopup>
        <SheetHeader>
          <SheetTitle>What is new</SheetTitle>
        </SheetHeader>
        <SheetPanel className="flex flex-col gap-5 text-sm">
          <NewsList
            onRead={(id) => setUnread(unread.filter((other) => other !== id))}
            unread={unread}
          />
        </SheetPanel>
        <SheetFooter className="flex-row items-center justify-between sm:justify-between">
          <p aria-live="polite" className="text-muted-foreground text-sm">
            {count === 0 ? 'You have read it all' : `${count} you have not read`}
          </p>
          {/* It keeps the focus when it turns off, so people don't lose their place. */}
          <Button
            disabled={count === 0}
            focusableWhenDisabled
            onClick={() => setUnread([])}
            variant="outline"
          >
            Mark all as read
          </Button>
        </SheetFooter>
      </SheetPopup>
    </Sheet>
  );
}
