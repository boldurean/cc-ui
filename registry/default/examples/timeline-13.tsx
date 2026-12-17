'use client';

import { EllipsisVerticalIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/registry/default/ui/button';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

type Step = { title: string; time: string };

const latest: Step[] = [
  { title: 'Signed by Northlink', time: 'Today at 09:30' },
  { title: 'Version 3 sent', time: 'Yesterday' },
];

const older: Step[] = [
  { title: 'Price agreed', time: '11 December' },
  { title: 'Version 2 sent', time: '9 December' },
  { title: 'Northlink asked for 3 years', time: '8 December' },
  { title: 'Version 1 sent', time: '4 December' },
];

const first: Step = { title: 'First draft', time: '2 December' };

const StepItem = ({ title, time }: Step) => (
  <TimelineItem>
    <TimelineMarker />
    <TimelineContent>
      <TimelineHeader>
        <TimelineTitle>{title}</TimelineTitle>
        <TimelineTime>{time}</TimelineTime>
      </TimelineHeader>
    </TimelineContent>
  </TimelineItem>
);

export function Timeline13() {
  const [open, setOpen] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Support contract</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {latest.map((step) => (
            <StepItem key={step.title} {...step} />
          ))}
          {open ? (
            older.map((step) => <StepItem key={step.title} {...step} />)
          ) : (
            <TimelineItem>
              <div aria-hidden="true" className="flex h-5 w-5 items-center justify-center">
                <EllipsisVerticalIcon className="size-4 text-muted-foreground" />
              </div>
              <TimelineContent className="items-start">
                <Button
                  className="-my-1 -ms-2"
                  onClick={() => setOpen(true)}
                  size="sm"
                  variant="ghost"
                >
                  Show {older.length} more
                </Button>
              </TimelineContent>
            </TimelineItem>
          )}
          <StepItem {...first} />
        </Timeline>
      </CardPanel>
    </Card>
  );
}
