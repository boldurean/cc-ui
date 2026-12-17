import { LockIcon, ServerIcon, TruckIcon, UserPlusIcon } from 'lucide-react';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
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

const days = [
  {
    name: 'Today',
    events: [
      {
        icon: TruckIcon,
        title: '8 boxes arrived',
        time: '09:12',
        note: 'Order PO-48209 from Hartmann',
      },
      { icon: UserPlusIcon, title: 'Anton Klymko signed in at the gate', time: '08:30' },
    ],
  },
  {
    name: 'Yesterday',
    events: [
      { icon: LockIcon, title: 'The hall was locked', time: '19:00' },
      { icon: ServerIcon, title: 'Rack A7 is ready', time: '17:20' },
    ],
  },
];

export function Timeline8() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Hall 1</CardTitle>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        {days.map(({ name, events }) => (
          <section className="flex flex-col gap-3" key={name}>
            <h3 className="font-semibold text-muted-foreground text-sm">{name}</h3>
            <Timeline>
              {events.map(({ icon: Icon, title, time, note }) => (
                <TimelineItem key={title}>
                  <TimelineMarker>
                    <Icon />
                  </TimelineMarker>
                  <TimelineContent>
                    <TimelineHeader>
                      <TimelineTitle>{title}</TimelineTitle>
                      <TimelineTime>{time}</TimelineTime>
                    </TimelineHeader>
                    {note !== undefined && <TimelineNote>{note}</TimelineNote>}
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </section>
        ))}
      </CardPanel>
    </Card>
  );
}
