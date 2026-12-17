import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import {
  Card,
  CardAction,
  CardDescription,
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
import { WifiIcon, WifiOffIcon } from 'lucide-react';
import type { ReactNode } from 'react';

const Anthony = () => (
  <Avatar>
    <AvatarFallback className="bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300">
      AQ
    </AvatarFallback>
  </Avatar>
);

const Tim = () => (
  <Avatar>
    <AvatarFallback className="bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
      TC
    </AvatarFallback>
  </Avatar>
);

type Event = {
  title: string;
  time: string;
  note?: string;
  state?: 'failed' | 'current' | 'next';
  marker: ReactNode;
};

const events: Event[] = [
  {
    marker: <WifiOffIcon />,
    note: 'The switch on floor 2 stopped answering',
    state: 'failed',
    time: '13:18',
    title: 'The network went down',
  },
  {
    marker: <Anthony />,
    note: 'It helped for six minutes',
    time: '13:40',
    title: 'Anthony Quane restarted the switch',
  },
  {
    marker: <WifiOffIcon />,
    note: 'So the switch is broken and needs to be replaced',
    state: 'failed',
    time: '13:46',
    title: 'The network went down again',
  },
  {
    marker: <Tim />,
    note: 'In Cork at 15:30',
    state: 'current',
    time: 'Since 14:05',
    title: 'Tim Collins brings a new switch',
  },
  {
    marker: <WifiIcon />,
    state: 'next',
    time: 'About 16:00',
    title: 'The network is back',
  },
];

export function Timeline16() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>No network in the Cork office</CardTitle>
        <CardDescription>18 people on floor 2 can’t work</CardDescription>
        <CardAction>
          <Badge variant="warning">Help is on the way</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {events.map(({ title, time, note, state, marker }) => (
            <TimelineItem key={title} state={state}>
              <TimelineMarker stateText={state === 'failed' ? '' : undefined}>
                {marker}
              </TimelineMarker>
              <TimelineContent>
                <TimelineHeader>
                  <TimelineTitle>{title}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
                {note !== undefined && (
                  <TimelineNote className="text-muted-foreground!">{note}</TimelineNote>
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </CardPanel>
    </Card>
  );
}
