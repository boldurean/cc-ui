'use client';

import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterLabel, MeterTrack } from '@/registry/default/ui/meter';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const events = [
  { time: '01:05', text: 'Backup of 24 servers started' },
  { time: '02:14', device: 'SR-440', text: 'was slow, its disk is almost full' },
  { time: '03:30', text: 'All 24 servers are saved' },
  { time: '04:10', text: 'Copies arrived in Leeds' },
  { time: '05:00', text: 'Copies checked, no faults' },
  { time: '06:15', text: 'Report sent to Vasilii Boldurean' },
];

const tones = {
  fine: { bar: 'bg-muted-foreground/72', value: '' },
  high: { bar: 'bg-warning', value: 'font-medium' },
} as const;

const levels = [
  { name: 'CPU', value: 62, text: '62%', tone: 'fine' },
  { name: 'Disk', value: 91, text: '91%', tone: 'high' },
  { name: 'Fan', value: 40, text: 'OK', tone: 'fine' },
] as const;

const ServerCard = () => (
  <div className="flex flex-col gap-3">
    <div>
      <p className="font-semibold text-base leading-5">GPU server, 4U</p>
      <p className="text-muted-foreground">Rack D2, Hall 1</p>
    </div>
    <div className="flex flex-col gap-2">
      {levels.map(({ name, value, text, tone }) => (
        <Meter
          className="flex-row items-center"
          getAriaValueText={() => text}
          key={name}
          value={value}
        >
          <MeterLabel className="w-8 shrink-0 font-normal text-muted-foreground">{name}</MeterLabel>
          <MeterTrack className="h-1.5 min-w-0 flex-1 rounded-full">
            <MeterIndicator className={`rounded-full ${tones[tone].bar}`} />
          </MeterTrack>
          <span
            aria-hidden="true"
            className={`w-9 shrink-0 text-end tabular-nums ${tones[tone].value}`}
          >
            {text}
          </span>
        </Meter>
      ))}
    </div>
    <p className="border-t pt-3">Disk is full in about 6 days</p>
  </div>
);

const DeviceLink = ({ device }: { device: string }) => (
  <PreviewCard>
    <PreviewCardTrigger className={linkClassName} href={`#${device.toLowerCase()}`}>
      {device}
    </PreviewCardTrigger>
    <PreviewCardPopup align="start" className="w-68" sideOffset={8}>
      <ServerCard />
    </PreviewCardPopup>
  </PreviewCard>
);

export function PreviewCard16() {
  return (
    <Frame className="w-full max-w-md">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Last night’s backup</FrameTitle>
        <p className="text-muted-foreground text-sm">{events.length} events</p>
      </FrameHeader>
      <FramePanel className="p-0 text-sm">
        <ul aria-label="Events of the backup">
          {events.map(({ time, device, text }) => (
            <li className="flex gap-4 px-4 py-3" key={time}>
              <time className="w-10 shrink-0 text-muted-foreground tabular-nums">{time}</time>
              <p>
                {device !== undefined && <DeviceLink device={device} />} {text}
              </p>
            </li>
          ))}
        </ul>
      </FramePanel>
    </Frame>
  );
}
