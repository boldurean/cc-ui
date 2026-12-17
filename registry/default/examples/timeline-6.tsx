import { MapPinIcon, PlusIcon, RefreshCwIcon, XIcon } from 'lucide-react';
import {
  Card,
  CardDescription,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineNote,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const events = [
  {
    icon: XIcon,
    title: 'Disk 4 failed',
    time: 'Today at 07:52',
    note: 'The other nine carry on',
    state: 'failed',
  },
  { icon: RefreshCwIcon, title: 'Restarted after an update', time: '9 December' },
  { icon: MapPinIcon, title: 'Moved to rack A4', time: '2 July 2025' },
  { icon: PlusIcon, title: 'Added to Dublin', time: '30 June 2025' },
] as const;

export function Timeline6() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Server 2</CardTitle>
        <CardDescription>Rack A4, unit 12</CardDescription>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {events.map(({ icon: Icon, title, time, ...more }) => (
            <TimelineItem key={title} state={'state' in more ? more.state : undefined}>
              <TimelineMarker stateText="">
                <Icon />
              </TimelineMarker>
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
                {'note' in more && <TimelineNote>{more.note}</TimelineNote>}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
    </Card>
  );
}
