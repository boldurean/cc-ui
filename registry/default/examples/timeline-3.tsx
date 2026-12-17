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

const events = [
  { initials: 'ML', title: 'Michael Lever took the ticket', time: '08:05' },
  { initials: 'TC', title: 'Tim Collins added 2 photos', time: '09:12' },
  { initials: 'FC', title: 'Fergal Coffey ordered a disk', time: '09:40' },
];

export function Timeline3() {
  return (
    <Timeline className="max-w-md">
      {events.map(({ initials, title, time }) => (
        <TimelineItem key={title}>
          <TimelineMarker>
            <Avatar>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
          </TimelineMarker>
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
}
