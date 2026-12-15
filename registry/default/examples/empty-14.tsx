'use client';

import { CheckIcon, ChevronRightIcon, FileTextIcon, PackageIcon, TruckIcon } from 'lucide-react';
import { useState } from 'react';
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/registry/default/ui/empty';
import { Frame, FrameFooter, FramePanel } from '@/registry/default/ui/frame';

const guides = [
  { id: 'supplier', name: 'Add a supplier', minutes: 4, icon: TruckIcon },
  { id: 'order', name: 'Write an order', minutes: 3, icon: FileTextIcon },
  { id: 'receive', name: 'Receive the boxes', minutes: 2, icon: PackageIcon },
];

type GuideRowProps = {
  guide: (typeof guides)[number];
  isRead: boolean;
  onRead: () => void;
};

const GuideRow = ({ guide: { name, minutes, icon }, isRead, onRead }: GuideRowProps) => {
  const Icon = isRead ? CheckIcon : icon;
  const tile = isRead
    ? 'bg-success/8 text-success-foreground dark:bg-success/16'
    : 'border bg-background shadow-xs/5';

  return (
    <li className="border-t first:border-t-0">
      <button
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-4.5 text-left outline-none ring-ring ring-inset hover:bg-accent/50 focus-visible:ring-2"
        onClick={onRead}
        type="button"
      >
        <span
          aria-hidden="true"
          className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${tile}`}
        >
          <Icon className="size-4.5" />
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block font-medium text-sm leading-5 ${isRead ? 'text-muted-foreground' : 'text-foreground'}`}
          >
            {name}
          </span>
          <span className="block text-muted-foreground text-xs leading-4">
            {isRead ? 'Read today' : `${minutes} minutes`}
          </span>
        </span>
        {!isRead && (
          <ChevronRightIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        )}
      </button>
    </li>
  );
};

export function Empty14() {
  const [read, setRead] = useState(['supplier']);
  const minutesLeft = guides
    .filter(({ id }) => !read.includes(id))
    .reduce((sum, { minutes }) => sum + minutes, 0);
  const markRead = (id: string) => setRead([...new Set([...read, id])]);

  return (
    <Frame className="w-full max-w-82">
      <Empty className="flex-none items-start p-4 text-left md:p-4">
        <EmptyHeader className="items-start text-left">
          <EmptyTitle className="font-semibold text-base">No orders yet</EmptyTitle>
          <EmptyDescription>Three short guides take you to your first one.</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <FramePanel className="overflow-hidden p-0">
        <ul>
          {guides.map((guide) => (
            <GuideRow
              guide={guide}
              isRead={read.includes(guide.id)}
              key={guide.id}
              onRead={() => markRead(guide.id)}
            />
          ))}
        </ul>
      </FramePanel>
      <FrameFooter
        aria-live="polite"
        className="flex justify-between gap-4 px-4 py-3 text-muted-foreground text-sm"
      >
        <p>
          {read.length} of {guides.length} read
        </p>
        <p>{minutesLeft > 0 ? `${minutesLeft} minutes left` : 'Ready to order'}</p>
      </FrameFooter>
    </Frame>
  );
}
