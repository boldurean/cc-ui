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
  TimelineItem,
  TimelineMarker,
  TimelineNote,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const jobs = [
  { time: '08:00', title: 'Pick up the disk in the warehouse' },
  { time: '09:00', title: 'Swap disk 4 in server 2', note: 'Rack A4, about 20 minutes' },
  { time: '10:00', title: 'Build 2 new servers into rack A5', note: 'Anton Klymko helps' },
  { time: '11:30', title: 'Drive to Cork' },
];

export function Timeline9() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Thursday 17 December</CardTitle>
        <CardDescription>Swap a disk, build a rack</CardDescription>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {jobs.map(({ time, title, note }) => (
            <TimelineItem key={title} state="next">
              <TimelineTime>{time}</TimelineTime>
              <TimelineMarker stateText="" />
              <TimelineContent className="pb-5">
                <TimelineTitle className="text-foreground!">{title}</TimelineTitle>
                {note !== undefined && <TimelineNote>{note}</TimelineNote>}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
    </Card>
  );
}
