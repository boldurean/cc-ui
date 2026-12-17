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
  { title: 'Packed', time: 'Yesterday' },
  { title: 'On its way', time: 'Today at 08:40' },
  { title: 'Arrives', time: 'Thursday' },
];

export function Timeline14() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Order PO-48213</CardTitle>
        <CardDescription>2 rack servers from Hartmann</CardDescription>
      </CardHeader>
      <CardPanel>
        <Timeline orientation="horizontal" value={3}>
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
      </CardPanel>
    </Card>
  );
}
