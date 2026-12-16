'use client';

import { Fragment, useState } from 'react';
import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@/registry/default/ui/toggle-group';

const anthony = {
  name: 'Anthony Quane',
  initials: 'AQ',
  color: 'bg-azure-500/12 text-azure-700 dark:bg-azure-400/16 dark:text-azure-300',
};

const tim = {
  name: 'Tim Collins',
  initials: 'TC',
  color: 'bg-jade-500/12 text-jade-700 dark:bg-jade-400/16 dark:text-jade-300',
};

// The ticket came in at 14:10, and each level gives the desk its own time to answer.
const levels = {
  low: { name: 'Low', tone: 'secondary', answer: 'Tomorrow, 14:10', told: null, look: '' },
  normal: { name: 'Normal', tone: 'info', answer: '18:10, in 4 hours', told: null, look: '' },
  high: {
    name: 'High',
    tone: 'error',
    answer: '15:10, in 1 hour',
    told: tim,
    look: 'text-destructive-foreground',
  },
} as const;

type Level = keyof typeof levels;

const Person = ({ name, initials, color }: typeof anthony) => (
  <span className="flex items-center gap-2">
    <Avatar aria-hidden="true" className="[--avatar-size:--spacing(5)]">
      <AvatarFallback className={`text-[.5rem] ${color}`}>{initials}</AvatarFallback>
    </Avatar>
    {name}
  </span>
);

type UrgencyProps = { level: Level; onChange: (level: Level) => void };

const Urgency = ({ level, onChange }: UrgencyProps) => (
  <ToggleGroup
    aria-label="Urgency"
    className="w-full"
    // A ticket is never without a level, so a second press on the same one changes nothing.
    onValueChange={([next], details) => (next ? onChange(next as Level) : details.cancel())}
    value={[level]}
    variant="outline"
  >
    {Object.entries(levels).map(([id, { name }], place) => (
      <Fragment key={id}>
        {place > 0 && <ToggleGroupSeparator />}
        <ToggleGroupItem className="flex-1" value={id}>
          {name}
        </ToggleGroupItem>
      </Fragment>
    ))}
  </ToggleGroup>
);

export function ToggleGroup16() {
  const [level, setLevel] = useState<Level>('high');
  const { name, tone, answer, told, look } = levels[level];

  const facts = [
    { label: 'Answer by', value: <span className={`font-medium ${look}`}>{answer}</span> },
    { label: 'Owner', value: <Person {...anthony} /> },
    { label: 'Also told', value: told ? <Person {...told} /> : 'Nobody yet' },
  ];

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-2 px-4 py-0">
        <FrameTitle>Ticket</FrameTitle>
        <p className="text-muted-foreground text-sm">Opened at 14:10</p>
      </FrameHeader>
      <FramePanel className="p-0">
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold leading-5">Fan alarm, rack C3</p>
              <p className="text-muted-foreground text-xs leading-4">Bristol, Hall 1</p>
            </div>
            <Badge variant={tone}>{name}</Badge>
          </div>
          <Urgency level={level} onChange={setLevel} />
        </div>
        <dl aria-live="polite" className="text-sm">
          {facts.map(({ label, value }) => (
            <div
              className="flex min-h-13 items-center justify-between gap-4 border-t px-4"
              key={label}
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-end">{value}</dd>
            </div>
          ))}
        </dl>
      </FramePanel>
    </Frame>
  );
}
