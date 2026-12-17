import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  Timeline,
  TimelineContent,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const events = [
  { title: 'Disk 4 failed', time: 'Today at 07:52', state: 'failed' },
  { title: 'Update installed', time: '9 December', state: 'done' },
  { title: 'Checked by Tim Collins', time: '1 December', state: 'done' },
] as const;

export function Timeline15() {
  return (
    <Card className="w-full max-w-72">
      <CardHeader>
        <CardTitle>Server SR-440</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {events.map(({ title, time, state }) => (
            <TimelineItem key={title} state={state}>
              <TimelineMarker stateText="" />
              <TimelineContent className="gap-0 pb-4">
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
