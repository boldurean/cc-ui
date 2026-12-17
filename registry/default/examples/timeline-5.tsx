import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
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

const steps = [
  { title: 'Ordered by Fergal Coffey', time: '5 December' },
  { title: 'Packed at Hartmann', time: 'Yesterday at 16:05' },
  { title: 'On its way to Dublin', time: 'Today at 08:40', note: '2 stops before yours' },
  { title: 'Arrives in Hall 1', time: 'Thursday' },
];

export function Timeline5() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Order PO-48213</CardTitle>
        <CardAction>
          <Badge variant="info">On its way</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Timeline value={3}>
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
      <CardFooter>
        <CardDescription>2 rack servers, 1U</CardDescription>
        <Button variant="outline">Follow the truck</Button>
      </CardFooter>
    </Card>
  );
}
