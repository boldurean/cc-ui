'use client';

import { Badge } from '@/registry/default/ui/badge';
import { Frame, FrameHeader, FramePanel, FrameTitle } from '@/registry/default/ui/frame';
import { Meter, MeterIndicator, MeterTrack } from '@/registry/default/ui/meter';
import {
  PreviewCard,
  PreviewCardPopup,
  PreviewCardTrigger,
} from '@/registry/default/ui/preview-card';

const linkClassName =
  'rounded-sm text-primary underline decoration-primary/40 underline-offset-4 outline-none hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background data-popup-open:decoration-primary';

const warranty = { from: '1 March 2024', to: '28 February 2027', days: 1094, left: 75 };

const facts = [
  { name: 'Stands in', value: 'Rack C3, Hall 1, Dublin' },
  { name: 'Supplier', value: 'Hartmann' },
];

const WarrantyMeter = () => (
  <div className="flex flex-col gap-1.5">
    <Meter
      aria-label="Warranty"
      getAriaValueText={() => `${warranty.left} days left, until ${warranty.to}`}
      max={warranty.days}
      value={warranty.days - warranty.left}
    >
      <MeterTrack className="h-1.5 rounded-full">
        <MeterIndicator className="rounded-full bg-muted-foreground/72" />
      </MeterTrack>
    </Meter>
    <p className="flex justify-between gap-3 text-muted-foreground text-xs tabular-nums">
      <span>{warranty.from}</span>
      <span>{warranty.to}</span>
    </p>
  </div>
);

const DeviceCard = () => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="font-semibold text-base leading-5">Rack server, 2U</p>
        <p className="text-muted-foreground">Repair is free</p>
      </div>
      <Badge variant="success">{warranty.left} days left</Badge>
    </div>
    <WarrantyMeter />
    <dl className="flex flex-col gap-2 border-t pt-3">
      {facts.map(({ name, value }) => (
        <div className="flex justify-between gap-3" key={name}>
          <dt className="text-muted-foreground">{name}</dt>
          <dd className="text-end">{value}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export function PreviewCard12() {
  return (
    <Frame className="w-full max-w-82">
      <FrameHeader className="h-12 flex-row items-center justify-between gap-3 px-4 py-0">
        <FrameTitle>Repair request</FrameTitle>
        <Badge variant="secondary">Draft</Badge>
      </FrameHeader>
      <FramePanel className="p-0 text-sm">
        <dl>
          <div className="flex flex-col gap-0.5 px-4 py-3">
            <dt className="text-muted-foreground text-xs">What is wrong</dt>
            <dd>One power supply is dead</dd>
          </div>
          <div className="flex flex-col gap-0.5 border-t px-4 py-3">
            <dt className="text-muted-foreground text-xs">Device</dt>
            <dd>
              <PreviewCard>
                <PreviewCardTrigger className={linkClassName} href="#sr-220-4f2a91">
                  SR-220, serial 4F2A91
                </PreviewCardTrigger>
                <PreviewCardPopup align="start" className="w-68" sideOffset={8}>
                  <DeviceCard />
                </PreviewCardPopup>
              </PreviewCard>
            </dd>
          </div>
        </dl>
      </FramePanel>
    </Frame>
  );
}
