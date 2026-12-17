import { Badge } from '@/registry/default/ui/badge';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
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

const steps = [
  { title: 'Plan agreed', time: 'Week 48' },
  { title: 'Racks ordered', time: 'Week 50' },
  {
    title: 'Power and cooling',
    time: 'Until week 2',
    note: 'The electrician comes on 5 January',
  },
  { title: 'Move 24 servers', time: 'Week 4' },
  { title: 'Empty Hall 1', time: 'Not decided' },
];

const current = 3;

export function Timeline18() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Move to Hall 2</CardTitle>
        <CardAction>
          <Badge variant="secondary">
            {current - 1} of {steps.length} done
          </Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Timeline value={current}>
          {steps.map(({ title, time, note }, index) => (
            <TimelineItem key={title} step={index + 1}>
              <TimelineMarker />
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
      </CardPanel>
    </Card>
  );
}
