'use client';

import { BellIcon, PackageIcon, ServerIcon, TruckIcon } from 'lucide-react';
import { useState } from 'react';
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

const icons = { truck: TruckIcon, box: PackageIcon, server: ServerIcon } as const;

const people = {
  AK: 'bg-citron-400/12 text-citron-700 dark:bg-citron-300/16 dark:text-citron-300',
  TC: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
} as const;

type Notice = {
  id: string;
  title: string;
  note: string;
  from: { icon: keyof typeof icons } | { person: keyof typeof people };
};

const today: Notice[] = [
  {
    id: 'order',
    title: 'PO-48207 comes a day later',
    note: 'Hartmann, 10 minutes ago',
    from: { icon: 'truck' },
  },
  {
    id: 'ticket',
    title: 'Anton Klymko closed INC-2038',
    note: 'Leeds, 9:20',
    from: { person: 'AK' },
  },
  {
    id: 'stock',
    title: 'RK-300 is out of stock',
    note: 'Rail kit, 1U, Bristol, 8:05',
    from: { icon: 'box' },
  },
];

const yesterday: Notice[] = [
  {
    id: 'visit',
    title: 'Tim Collins moved a visit',
    note: 'Cork, 16:40',
    from: { person: 'TC' },
  },
  { id: 'backup', title: 'Backup is done', note: 'Dublin, 2:00', from: { icon: 'server' } },
];

const IconMark = ({ icon }: { icon: keyof typeof icons }) => {
  const Icon = icons[icon];

  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
      <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
    </span>
  );
};

const PersonMark = ({ person }: { person: keyof typeof people }) => (
  <Avatar aria-hidden="true">
    <AvatarFallback className={people[person]}>{person}</AvatarFallback>
  </Avatar>
);

const NoticeRow = ({ notice, unread }: { notice: Notice; unread: boolean }) => {
  const { title, note, from } = notice;

  return (
    <li className="flex items-center gap-3 border-t py-2 first:border-t-0">
      {'icon' in from ? <IconMark icon={from.icon} /> : <PersonMark person={from.person} />}
      <div className="min-w-0 flex-1">
        <p className="font-medium text-sm leading-5">{title}</p>
        <p className="text-muted-foreground text-xs leading-4">{note}</p>
      </div>
      {unread && (
        <span className="size-2 shrink-0 rounded-full bg-primary">
          <span className="sr-only">Not read</span>
        </span>
      )}
    </li>
  );
};

type NoticeListProps = { name: string; notices: Notice[]; unread?: boolean };

const NoticeList = ({ name, notices, unread = false }: NoticeListProps) => (
  <ul aria-label={name}>
    {notices.map((notice) => (
      <NoticeRow key={notice.id} notice={notice} unread={unread} />
    ))}
  </ul>
);

export function Drawer28() {
  const [unread, setUnread] = useState(true);

  return (
    <Drawer>
      <DrawerTrigger render={<Button variant="outline" />}>
        <BellIcon aria-hidden="true" />
        Notices
        {unread && (
          <Badge className="-me-1">
            {today.length}
            <span className="sr-only"> not read</span>
          </Badge>
        )}
      </DrawerTrigger>
      <DrawerPopup className="sm:mx-auto sm:max-w-90" showBar variant="inset">
        <DrawerHeader className="flex-row items-start justify-between">
          <div className="flex flex-col gap-2">
            <DrawerTitle>Notices</DrawerTitle>
            <DrawerDescription aria-live="polite">
              {unread ? `${today.length} new today` : 'Nothing new today'}
            </DrawerDescription>
          </div>
          {/* It keeps the focus when it turns off, so people don't lose their place. */}
          <Button
            className="-my-1.5 -me-2.5"
            disabled={!unread}
            focusableWhenDisabled
            onClick={() => setUnread(false)}
            size="sm"
            variant="ghost"
          >
            Mark all read
          </Button>
        </DrawerHeader>
        <DrawerPanel>
          <NoticeList name="Today" notices={today} unread={unread} />
          <p aria-hidden="true" className="pt-3 pb-1 text-muted-foreground text-xs leading-4">
            Yesterday
          </p>
          <NoticeList name="Yesterday" notices={yesterday} />
        </DrawerPanel>
        <DrawerFooter className="flex-row *:flex-1" variant="bare">
          <DrawerClose render={<Button size="lg" variant="outline" />}>Close</DrawerClose>
        </DrawerFooter>
      </DrawerPopup>
    </Drawer>
  );
}
