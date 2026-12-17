import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

type Step = { id: string; title: string; time: string };
type OrderStepsProps = { steps: readonly Step[]; current: number };

export const OrderSteps = ({ steps, current }: OrderStepsProps) => (
  <Timeline value={current}>
    {steps.map(({ id, title, time }, index) => (
      <TimelineItem key={id} step={index + 1}>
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
