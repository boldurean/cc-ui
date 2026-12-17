import { Button } from '@/registry/default/ui/button';
import {
  Card,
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
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const steps = [
  { title: 'You asked for it', time: 'Just now' },
  { title: 'Fergal Coffey approves', time: 'Until tomorrow' },
  { title: 'Set up by the service desk', time: '1 day' },
  { title: 'Ready to pick up in Dublin', time: 'About Monday' },
];

export function Timeline20() {
  return (
    <Card className="@container w-full max-w-md">
      <CardHeader>
        <CardTitle>New laptop for Michael Lever</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline value={1}>
          {steps.map(({ title, time }, index) => (
            <TimelineItem key={title} step={index + 1}>
              <TimelineMarker />
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
      <CardFooter className="@max-xs:flex-wrap @max-xs:*:data-[slot=button]:flex-1">
        <CardDescription className="@max-xs:basis-full!">Usually 4 working days</CardDescription>
        <Button variant="outline">Take it back</Button>
      </CardFooter>
    </Card>
  );
}
