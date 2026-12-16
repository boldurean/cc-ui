'use client';

import { Avatar, AvatarFallback } from '@/registry/default/ui/avatar';
import { Card, CardAction, CardHeader, CardPanel, CardTitle } from '@/registry/default/ui/card';
import { Meter, MeterIndicator, MeterTrack, MeterValue } from '@/registry/default/ui/meter';
import { Separator } from '@/registry/default/ui/separator';

const tones = {
  fine: { bar: 'bg-muted-foreground/64', text: 'text-muted-foreground' },
  tight: { bar: 'bg-warning', text: 'font-medium text-warning-foreground' },
};

type LevelProps = {
  name: string;
  value: number;
  max: number;
  words: string;
  note: string;
  tone: keyof typeof tones;
};

const Level = ({ name, value, max, words, note, tone }: LevelProps) => (
  <Meter
    aria-label={name}
    className="p-5"
    getAriaValueText={() => `${words}, ${note}`}
    max={max}
    value={value}
  >
    <div className="flex justify-between gap-4 text-sm leading-5">
      <MeterValue>{() => words}</MeterValue>
      <span aria-hidden="true" className={tones[tone].text}>
        {note}
      </span>
    </div>
    <MeterTrack className="h-1.5 rounded-full">
      <MeterIndicator className={`rounded-full ${tones[tone].bar}`} />
    </MeterTrack>
  </Meter>
);

const NextCheck = () => (
  <div className="flex items-center justify-between gap-4 p-5">
    <div>
      <p className="text-sm leading-5">Next check</p>
      <p className="text-muted-foreground text-xs leading-4">Thu 14 Jan</p>
    </div>
    <p className="flex items-center gap-2 text-sm">
      <Avatar aria-hidden="true" className="[--avatar-size:--spacing(6)]">
        <AvatarFallback className="bg-jade-500/12 text-[.625rem] text-jade-700 dark:bg-jade-400/16 dark:text-jade-300">
          TC
        </AvatarFallback>
      </Avatar>
      Tim Collins
    </p>
  </div>
);

export function Separator5() {
  return (
    <Card className="w-full max-w-82">
      <CardHeader>
        <CardTitle>Rack B3</CardTitle>
        <CardAction className="text-muted-foreground text-sm">Leeds, Hall 1</CardAction>
      </CardHeader>
      <CardPanel className="p-0">
        <Separator />
        <Level max={42} name="Space" note="4U free" tone="fine" value={38} words="38 of 42U used" />
        <Separator />
        <Level
          max={6}
          name="Power"
          note="Nearly full"
          tone="tight"
          value={5.6}
          words="5.6 of 6 kW"
        />
        <Separator />
        <NextCheck />
      </CardPanel>
    </Card>
  );
}
