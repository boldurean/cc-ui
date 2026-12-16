'use client';

import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@/registry/default/ui/meter';

const parts = [
  { name: 'Rail kit, 1U', days: 2 },
  { name: 'Power cable set', days: 5 },
  { name: 'SSD, 960 GB', days: 9 },
  { name: 'Fiber cable, 3 m', days: 11 },
  { name: 'Patch cable, 3 m', days: 24 },
];

const daysAhead = 30;
const urgentDays = 3;

const tones = {
  urgent: { bar: 'bg-destructive', text: 'font-medium text-destructive-foreground' },
  fine: { bar: 'bg-muted-foreground/64', text: '' },
};

const toneOf = (days: number) => (days <= urgentDays ? tones.urgent : tones.fine);

// The bar alone says too little, so a short stock also says what to do.
const inWords = (text: string, days: number) => (days <= urgentDays ? `${text}, order now` : text);

const PartCover = ({ name, days }: (typeof parts)[number]) => (
  <Meter
    className="gap-1.5"
    format={{ style: 'unit', unit: 'day', unitDisplay: 'long' }}
    getAriaValueText={(text) => inWords(text, days)}
    locale="en"
    max={daysAhead}
    value={days}
  >
    <div className="flex items-center justify-between gap-4">
      <MeterLabel>{name}</MeterLabel>
      <MeterValue className={toneOf(days).text}>{(text) => inWords(text, days)}</MeterValue>
    </div>
    <MeterTrack className="h-1.5 rounded-full">
      <MeterIndicator className={`rounded-full ${toneOf(days).bar}`} />
    </MeterTrack>
  </Meter>
);

export function Meter9() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-4 px-4 py-0">
        <FrameTitle>How long stock lasts</FrameTitle>
        <p className="text-muted-foreground text-sm">Next {daysAhead} days</p>
      </FrameHeader>
      <FramePanel className="px-4 pt-3.5 pb-4.5">
        <ul className="flex flex-col gap-3">
          {parts.map((part) => (
            <li key={part.name}>
              <PartCover {...part} />
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
