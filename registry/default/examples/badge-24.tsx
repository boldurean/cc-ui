'use client';

import { ClockIcon } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

const priorities = {
  urgent: { label: 'Urgent', tone: 'error' },
  normal: { label: 'Normal', tone: 'secondary' },
  low: { label: 'Low', tone: 'secondary' },
} as const;

type Ticket = { id: string; title: string; priority: keyof typeof priorities; due: string };

const first: Ticket = {
  id: '5127',
  title: 'Switch does not boot',
  priority: 'urgent',
  due: 'Due today',
};

const later: Ticket[] = [
  { id: '5132', title: 'Laptop for a new starter', priority: 'normal', due: 'Due tomorrow' },
  { id: '5130', title: 'Label printer runs slow', priority: 'low', due: 'Due Friday' },
];

const TicketTitle = ({ id, title }: Ticket) => (
  <div className="flex items-baseline justify-between gap-3">
    <p className="font-medium text-sm leading-5">{title}</p>
    <p className="text-muted-foreground text-xs tabular-nums">
      <span className="sr-only">Ticket </span>
      {id}
    </p>
  </div>
);

const PriorityBadge = ({ priority }: Ticket) => (
  <Badge variant={priorities[priority].tone}>{priorities[priority].label}</Badge>
);

export function Badge24() {
  const [taken, setTaken] = useState(false);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between px-4 py-0">
        <FrameTitle>Take next</FrameTitle>
        <p aria-live="polite" className="text-muted-foreground text-sm">
          {taken ? '1 is yours, 2 left' : '3 tickets'}
        </p>
      </FrameHeader>
      <FramePanel className="px-4 py-3.5">
        <TicketTitle {...first} />
        <p className="text-muted-foreground text-xs leading-4">SW-480, Hall 1, rack C2</p>
        <div className="mt-2.5 flex items-center gap-2 text-sm sm:text-xs">
          <PriorityBadge {...first} />
          <span className="flex items-center gap-1">
            <ClockIcon aria-hidden="true" className="size-3 text-muted-foreground" />
            {first.due}
          </span>
        </div>
        <Button
          className="mt-3.5 w-full"
          onClick={() => setTaken(!taken)}
          variant={taken ? 'outline' : 'default'}
        >
          {taken ? 'Give it back' : 'Take the ticket'}
        </Button>
      </FramePanel>
      {later.map((ticket) => (
        <FramePanel className="px-4 py-3.5" key={ticket.id}>
          <TicketTitle {...ticket} />
          <div className="mt-2.5 flex items-center gap-2 text-sm sm:text-xs">
            <PriorityBadge {...ticket} />
            <span className="text-muted-foreground">{ticket.due}</span>
          </div>
        </FramePanel>
      ))}
    </Frame>
  );
}
