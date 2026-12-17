import { CableIcon, CheckIcon, PackageIcon, PowerIcon, ServerIcon } from 'lucide-react';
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
      { icon: CheckIcon, title: 'All 12 servers answer', time: '12:10' },
      { icon: PowerIcon, title: 'Power switched on', time: '09:30' },
    ],
  },
  {
    name: 'Yesterday',
    events: [
      { icon: CableIcon, title: 'Cables plugged in and labeled', time: '16:40' },
      {
        icon: ServerIcon,
        title: '12 servers put in',
        time: '11:00',
        note: 'Anton Klymko and Tim Collins',
      },
    ],
  },
  {
    name: 'Monday',
    events: [{ icon: PackageIcon, title: 'Rack and servers arrived', time: '09:12' }],
  },
];

export function Timeline8() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Rack A7, from box to running</CardTitle>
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
