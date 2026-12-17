'use client';

import { ServerIcon } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@/registry/default/ui/card';
import { RadioGroupPrimitive, RadioPrimitive } from '@/registry/default/ui/radio-group';
import { SegmentedControl, SegmentedControlItem } from '@/registry/default/ui/segmented-control';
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

const colors = {
  azure: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

const Face = ({ initials, color }: { initials: string; color: keyof typeof colors }) => (
  <Avatar>
    <AvatarFallback className={colors[color]}>{initials}</AvatarFallback>
  </Avatar>
);

type Event = {
  title: string;
  time: string;
  note?: string;
  person?: { initials: string; color: keyof typeof colors };
};

const anthony = { color: 'azure', initials: 'AQ' } as const;
const tim = { color: 'jade', initials: 'TC' } as const;

const events: Event[] = [
  { time: '13:18', title: 'The switch stopped answering' },
  { person: anthony, time: '13:20', title: 'Anthony Quane opened the ticket' },
  { time: '13:21', title: 'A mail went to the service desk' },
  { person: anthony, time: '13:40', title: 'Anthony Quane restarted the switch' },
  { time: '13:46', title: 'The switch stopped answering again' },
  { note: 'There at 15:30', person: tim, time: '14:05', title: 'Tim Collins drives to Cork' },
];

export function Timeline16() {
  const [show, setShow] = useState('people');
  const shown = events.filter(({ person }) => show === 'all' || person !== undefined);
  const hidden = events.length - shown.length;

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>T-2038, switch in Cork</CardTitle>
        <CardAction>
          <SegmentedControl
            aria-label="Show events of"
            className="-my-1.5"
            render={
              <RadioGroupPrimitive onValueChange={(value) => setShow(String(value))} value={show} />
            }
          >
            <SegmentedControlItem render={<RadioPrimitive.Root value="all" />}>
              All
            </SegmentedControlItem>
            <SegmentedControlItem render={<RadioPrimitive.Root value="people" />}>
              People
            </SegmentedControlItem>
          </SegmentedControl>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {shown.map(({ title, time, note, person }) => (
            <TimelineItem key={title}>
              <TimelineMarker>{person ? <Face {...person} /> : <ServerIcon />}</TimelineMarker>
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
      <CardFooter className="min-h-12">
        <CardDescription aria-live="polite">
          {hidden === 0 ? 'Everything is shown' : `${hidden} automatic events are hidden`}
        </CardDescription>
      </CardFooter>
    </Card>
  );
}
