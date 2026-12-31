import { MapPinIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

type Event = { marker: ReactNode; title: string; time: string };

const Person = ({ initials }: { initials: string }) => (
  <Avatar>
    <AvatarFallback>{initials}</AvatarFallback>
  </Avatar>
);

const server: Event[] = [
  { marker: <RefreshCwIcon />, title: 'Restarted after an update', time: '9 December' },
  { marker: <MapPinIcon />, title: 'Moved to rack A4', time: '2 July 2025' },
  { marker: <PlusIcon />, title: 'Added to Dublin', time: '30 June 2025' },
];

const ticket: Event[] = [
  { marker: <Person initials="ML" />, title: 'Michael Lever took the ticket', time: '08:05' },
  { marker: <Person initials="TC" />, title: 'Tim Collins added 2 photos', time: '09:12' },
  { marker: <Person initials="FC" />, title: 'Fergal Coffey ordered a disk', time: '09:40' },
];

const Events = ({ events }: { events: Event[] }) => (
  <Timeline>
    {events.map(({ marker, title, time }) => (
      <TimelineItem key={title}>
        <TimelineMarker>{marker}</TimelineMarker>
        <TimelineContent>
          <TimelineHeader>
            <TimelineTitle>{title}</TimelineTitle>
            <TimelineTime>{time}</TimelineTime>
          </TimelineHeader>
        </TimelineContent>
      </TimelineItem>
    ))}
  </Timeline>
);

export function TimelineMarkers() {
  return (
    <div className="flex w-full max-w-md flex-col gap-10">
      <Events events={server} />
      <Events events={ticket} />
    </div>
  );
}
