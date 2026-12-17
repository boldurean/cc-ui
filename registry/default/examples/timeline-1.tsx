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
  { title: 'Ordered by Fergal Coffey', time: '5 December' },
  { title: 'Packed at Hartmann', time: 'Yesterday at 16:05' },
  { title: 'On its way to Dublin', time: 'Today at 08:40' },
  { title: 'Arrives in Hall 1', time: 'Thursday' },
];

export function Timeline1() {
  return (
    <Timeline className="max-w-md" value={3}>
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
  );
}
