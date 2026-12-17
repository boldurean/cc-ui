import {
  Timeline,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const steps = [
  { title: 'Plan', time: 'Week 48' },
  { title: 'Order', time: 'Week 50' },
  { title: 'Build', time: 'Until week 2' },
  { title: 'Move in', time: 'Week 4' },
];

export function Timeline4() {
  return (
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
  );
}
