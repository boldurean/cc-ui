'use client';

import { type SubmitEvent, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Button } from '@/registry/default/ui/button';
import { Card, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Textarea } from '@/registry/default/ui/textarea';
import {
  Timeline,
  TimelineContent,
  TimelineHeader,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@/registry/default/ui/timeline';

const colors = {
  cobalt: 'bg-cobalt-500/12 text-cobalt-700 dark:bg-cobalt-400/16 dark:text-cobalt-300',
  iris: 'bg-iris-500/12 text-iris-700 dark:bg-iris-400/16 dark:text-iris-300',
  jade: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

const Face = ({ initials, color }: { initials: string; color: keyof typeof colors }) => (
  <Avatar>
    <AvatarFallback className={colors[color]}>{initials}</AvatarFallback>
  </Avatar>
);

type Entry = {
  id: string;
  who: string;
  face: Parameters<typeof Face>[0];
  time: string;
  text: string;
};

const you = { color: 'cobalt', initials: 'VB' } as const;

const firstEntries: Entry[] = [
  {
    face: { color: 'iris', initials: 'ML' },
    id: 'michael',
    text: 'The door of rack A4 does not close. It stands open by a hand.',
    time: 'Yesterday at 15:10',
    who: 'Michael Lever',
  },
  {
    face: { color: 'jade', initials: 'TC' },
    id: 'tim',
    text: 'A cable was in the way. I moved it, the door closes again.',
    time: 'Today at 09:25',
    who: 'Tim Collins',
  },
];

export function Timeline21() {
  const [entries, setEntries] = useState(firstEntries);

  const add = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get('note')).trim();
    if (text === '') return;
    setEntries((all) => [
      ...all,
      { face: you, id: crypto.randomUUID(), text, time: 'Just now', who: 'Vasilii Boldurean' },
    ]);
    form.reset();
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Notes on rack A4</CardTitle>
      </CardHeader>
      <CardPanel>
        <Timeline>
          {entries.map(({ id, who, face, time, text }) => (
            <TimelineItem key={id}>
              <TimelineMarker>
                <Face {...face} />
              </TimelineMarker>
              <TimelineContent className="gap-0.5">
                <TimelineHeader>
                  <TimelineTitle>{who}</TimelineTitle>
                  <TimelineTime>{time}</TimelineTime>
                </TimelineHeader>
                <p className="wrap-anywhere text-muted-foreground">{text}</p>
              </TimelineContent>
            </TimelineItem>
          ))}
          <TimelineItem>
            <TimelineMarker>
              <Face {...you} />
            </TimelineMarker>
            <TimelineContent>
              <form className="flex flex-col items-end gap-2" onSubmit={add}>
                <Textarea
                  aria-label="Your note"
                  name="note"
                  placeholder="What did you see or do?"
                />
                <Button size="sm" type="submit" variant="outline">
                  Add note
                </Button>
              </form>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </CardPanel>
    </Card>
  );
}
