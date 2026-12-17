import { MapPinIcon, PlusIcon, RefreshCwIcon } from 'lucide-react';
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
  { icon: RefreshCwIcon, title: 'Restarted after an update', time: '9 December' },
  { icon: MapPinIcon, title: 'Moved to rack A4', time: '2 July 2025' },
  { icon: PlusIcon, title: 'Added to Dublin', time: '30 June 2025' },
];

export function Timeline2() {
  return (
    <Timeline className="max-w-md">
      {events.map(({ icon: Icon, title, time }) => (
        <TimelineItem key={title}>
          <TimelineMarker>
            <Icon />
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
