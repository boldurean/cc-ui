import { Button } from '@/registry/default/ui/button';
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
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const steps = [
  { title: 'Ordered', time: '5 December' },
  { title: 'Packed at Hartmann', time: 'Yesterday at 16:05' },
  { title: 'On its way to Dublin', time: 'Today at 08:40' },
  { title: 'Arrives in Hall 1', time: 'Thursday, 9:00 to 11:00' },
];

export function Timeline19() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl leading-6">Arrives on Thursday</CardTitle>
        <CardDescription className="text-base sm:text-sm">
          Order PO-48213, 2 rack servers
        </CardDescription>
      </CardHeader>
      <CardPanel className="flex flex-col gap-5">
        <Timeline value={3}>
          {steps.map(({ title, time }, index) => (
            <TimelineItem key={title} step={index + 1}>
              <TimelineMarker />
              <TimelineContent className="gap-0">
                <TimelineTitle>{title}</TimelineTitle>
                <TimelineTime>{time}</TimelineTime>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
        <Button size="xl" variant="outline">
          Choose another day
        </Button>
      </CardPanel>
    </Card>
  );
}
