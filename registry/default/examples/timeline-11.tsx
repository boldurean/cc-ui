'use client';

import { useState } from 'react';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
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

export function Timeline11() {
  const [again, setAgain] = useState(false);

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Backup of last night</CardTitle>
        <CardAction>
          <Badge variant={again ? 'info' : 'error'}>{again ? 'Running' : 'Stopped'}</Badge>
        </CardAction>
      </CardHeader>
      <CardPanel>
        <Timeline>
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Started</TimelineTitle>
                <TimelineTime>01:00</TimelineTime>
              </TimelineHeader>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineMarker />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Dublin is saved</TimelineTitle>
                <TimelineTime>01:24</TimelineTime>
              </TimelineHeader>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem state={again ? 'current' : 'failed'}>
            <TimelineMarker />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>{again ? 'Saving Leeds' : 'Leeds did not answer'}</TimelineTitle>
                <TimelineTime>{again ? 'Now' : '01:25'}</TimelineTime>
              </TimelineHeader>
              <TimelineNote aria-live="polite">
                {again ? 'About 20 minutes' : '3 tries, the line was down until 01:40'}
              </TimelineNote>
              {!again && (
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => setAgain(true)} size="sm" variant="outline">
                    Try Leeds again
                  </Button>
                  <Button size="sm" variant="ghost">
                    Read the log
                  </Button>
                </div>
              )}
            </TimelineContent>
          </TimelineItem>
          <TimelineItem state="next">
            <TimelineMarker />
            <TimelineContent>
              <TimelineHeader>
                <TimelineTitle>Bristol and Cork</TimelineTitle>
                <TimelineTime>Not started</TimelineTime>
              </TimelineHeader>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </CardPanel>
    </Card>
  );
}
