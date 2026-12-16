'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion';
import { Badge } from '@/registry/default/ui/badge';
import { Button } from '@/registry/default/ui/button';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';

type Alert = { text: string; time: string };
type Level = { name: string; tone: 'error' | 'secondary'; alerts: Alert[] };

const stopped: Alert = { text: 'Fan 4 stopped', time: '14:10' };

const levels: Level[] = [
  { name: 'Critical', tone: 'error', alerts: [stopped] },
  {
    name: 'Warning',
    tone: 'secondary',
    alerts: [
      { text: 'Rack A4 is at 26 °C', time: '14:12' },
      { text: 'Disk 2 is 90% full', time: '11:30' },
      { text: 'Port 12 lost its link', time: '9:48' },
    ],
  },
  {
    name: 'Info',
    tone: 'secondary',
    alerts: [
      { text: 'Door closed', time: '13:20' },
      { text: 'Door opened', time: '12:55' },
      { text: 'Filter check passed', time: '12:10' },
      { text: 'Firewall updated', time: '10:30' },
      { text: 'SR-220 restarted', time: '9:15' },
      { text: 'Lights turned on', time: '8:00' },
      { text: 'Backup finished', time: '6:10' },
      { text: 'Power test passed', time: '0:30' },
    ],
  },
];

const alertCount = levels.reduce((sum, { alerts }) => sum + alerts.length, 0);

const fans = [1, 2, 3, 4, 5, 6];
const stoppedFan = 4;
const blades = 'M0 0q6.4-5 0-10M0 0q1.2 8 8.66 5M0 0q-7.6-3-8.66 5';

const Fan = ({ still }: { still: boolean }) => {
  if (still)
    return (
      <g className="stroke-destructive" strokeLinecap="round">
        <circle className="fill-destructive/8" r="14" strokeWidth="1.5" />
        <path d="M-4.5-4.5l9 9M4.5-4.5l-9 9" strokeWidth="2" />
      </g>
    );

  return (
    <g>
      <circle className="fill-muted stroke-foreground/36" r="14" />
      <path className="stroke-foreground/48" d={blades} strokeLinecap="round" strokeWidth="1.5" />
      <circle className="fill-foreground/48" r="2.5" />
    </g>
  );
};

// The words below the drawing say the same, so it stays silent.
const Fans = () => (
  <div className="flex justify-center rounded-lg bg-muted/72 px-4 py-8">
    <svg aria-hidden="true" className="h-auto w-full max-w-56" fill="none" viewBox="0 0 224 48">
      <rect
        className="fill-background stroke-foreground/24"
        height="47"
        rx="5.5"
        width="223"
        x=".5"
        y=".5"
      />
      {fans.map((fan) => (
        <g key={fan} transform={`translate(${36 * fan - 14} 24)`}>
          <Fan still={fan === stoppedFan} />
        </g>
      ))}
    </svg>
  </div>
);

const StoppedFan = ({ opened, onOpen }: { opened: boolean; onOpen: () => void }) => (
  <div className="flex flex-col gap-3.5">
    <Fans />
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between gap-4">
        <p className="font-medium text-foreground">{stopped.text}</p>
        <p className="tabular-nums">{stopped.time}</p>
      </div>
      <p>SR-110 in rack A4. The other five fans run faster and keep it cool.</p>
    </div>
    <Button onClick={onOpen} variant="outline">
      {opened ? 'View ticket 4127' : 'Open ticket'}
    </Button>
    <span aria-live="polite" className="sr-only">
      {opened ? 'Ticket 4127 is open' : ''}
    </span>
  </div>
);

const AlertList = ({ alerts }: { alerts: Alert[] }) => (
  <ul className="flex flex-col gap-2">
    {alerts.map(({ text, time }) => (
      <li className="flex justify-between gap-4" key={text}>
        <span className="text-foreground">{text}</span>
        <span className="tabular-nums">{time}</span>
      </li>
    ))}
  </ul>
);

export function Accordion15() {
  const [opened, setOpened] = useState(false);

  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>Hall 1</FrameTitle>
        <p className="text-muted-foreground text-sm tabular-nums">{alertCount} alerts</p>
      </FrameHeader>
      <Accordion className="flex flex-col gap-1" defaultValue={['Critical']}>
        {levels.map(({ name, tone, alerts }) => (
          <AccordionItem className="border-b-0" key={name} value={name}>
            <FramePanel className="p-0">
              <AccordionTrigger className="items-center gap-2 rounded-xl px-4 py-3.5 *:data-[slot=accordion-indicator]:translate-y-0">
                <span className="flex-1">{name}</span>
                <Badge className="tabular-nums" variant={tone}>
                  {alerts.length}
                  <span className="sr-only">{alerts.length === 1 ? ' alert' : ' alerts'}</span>
                </Badge>
              </AccordionTrigger>
              <AccordionPanel className="px-4">
                {name === 'Critical' ? (
                  <StoppedFan onOpen={() => setOpened(true)} opened={opened} />
                ) : (
                  <AlertList alerts={alerts} />
                )}
              </AccordionPanel>
            </FramePanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Frame>
  );
}
